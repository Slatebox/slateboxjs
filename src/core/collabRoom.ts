/**
 * The room's half of Collab (Collab.ts): joining a room (yjs and y-websocket, the host's details, presence), writing
 * this screen's changes to it, applying what others write, and renewing the relay's token. Collab gets these methods
 * from collabRoomLink.ts: at once in the main entry and the unit tests, and on the first init() in slateboxjs/canvas,
 * where they are a chunk of their own (collabRoomLinkLazy.ts). Each runs as a Collab method (this is the Collab), and
 * none runs before a room is joined.
 */
import { debugLog } from "./debugLog";
import type { CollabUser, RefreshWebsocketParams, RelayRefreshReason } from "./Collab";
import type { SlatePackage } from "./SlatePackage";
import { v2NodeToV1 } from "./compat";
import { refreshedParams, relayCredentials, RELAY_AUTH_CLOSE_CODES } from "./RoomToken";
import {
  compareStamps,
  relayTextGuard,
  REPLACED,
  TRADED,
  VIEW_ONLY,
  withoutNote,
  Z_ORDER_PACKAGES,
  type Restored,
  type RoomEntry,
  type Stamp,
} from "./collabShared";

/** Put the room's methods on the class, as its own methods are (not enumerable). Once is enough. */
export function installRoom(target: { prototype: object }, methods: Record<string, unknown>): void {
  for (const [name, value] of Object.entries(methods)) {
    if (name in target.prototype) continue;
    Object.defineProperty(target.prototype, name, { value, writable: true, configurable: true, enumerable: false });
  }
}

export type RoomMethods = typeof roomMethods;

function stampOf(key: string, pkg: SlatePackage): Stamp {
  return {
    t: typeof pkg.timestamp === "number" ? pkg.timestamp : 0,
    c: typeof pkg.clientID === "number" ? pkg.clientID : 0,
    k: key,
  };
}

/** The line an add or remove of a line names, by its id (older packages without one name none). */
function lineChangeId(pkg: SlatePackage): string | null {
  if (pkg.type !== "addRelationship" && pkg.type !== "removeRelationship") return null;
  const id = (pkg.data as any)?.id;
  return typeof id === "string" && id ? id : null;
}

/** A change of a note's words (one of their formatting alone carries no text). */
const isLabel = (pkg: SlatePackage) => pkg.type === "onNodeTextChanged" && typeof pkg.data?.text === "string";

const byStamp = (a: RoomEntry, b: RoomEntry) =>
  compareStamps(stampOf(a.key, a.pkg), stampOf(b.key, b.pkg));

/**
 * How long after this client handed its host a change a replacement from someone else still makes
 * it save again once rebuilt: the host's save of that change (debounced, then a round trip) may
 * land after the replacer's save.
 */
const RESAVE_WINDOW_MS = 5000;

/** Which fields this engine knows, by number: every replacement it sends says so (solidKeep.ts KEPT_OPTIONS). */
export const KNOWN_FIELDS = 1;

/** Ask for a new token this long before the one in hand runs out. */
const RENEW_BEFORE_MS = 2 * 60 * 1000;

/** A token with less than this left is renewed before a reconnect instead of sent. */
const RECONNECT_MARGIN_MS = 60 * 1000;

/** After this many refusals in a row (no sync in between) the screen stops trying. */
const MAX_AUTH_RETRIES = 3;

/** Wait this long before asking again when a renewal failed (the host or the network). */
const RENEW_RETRY_MS = 30 * 1000;

/**
 * The room's map as a read-only person's screen holds it: reads go through, writes do
 * nothing while `writable()` says no. Every write to the room passes through the map,
 * so a read role never produces a Yjs update for the relay to refuse.
 */
function guardRoomMap(map: any, writable: () => boolean): any {
  return new Proxy(map, {
    get(target, prop) {
      if (["set", "delete", "clear"].includes(prop as string) && !writable()) {
        return () => undefined;
      }
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}

/** For a step that may find its work done already (a socket closed, a cursor gone): then there is nothing to do. */
function quietly(step: () => void): void {
  try {
    step();
  } catch {
    /* noop */
  }
}

/** Whether a package's data says anything beside which note it is about. */
const saysMore = (data: object) => Object.keys(data).some((field) => field !== "id");

/** The one room entry that holds the latest z-order. */
const NODE_ORDER_KEY = "node-order";

/** When the host put an earlier version back that this slate still is (its mark, by the restore), or 0. */
export const restoredAt = (o: any): number => {
  const mark = o?.collabBaseline;
  return mark && mark.id === o.id && /^restored_/.test(mark.k) ? mark.t : 0;
};

export const roomMethods = {
  /** The room itself (init's second half, once the room's code is here): yjs, the host's details, the provider and presence. */
  async joinRoom(this: any): Promise<void> {
    this.relayGaveUp = false;
    this.renewedInPlace = false;
    this.authFailures = 0;
    // What this person changes until the room is in hand (heldEdits.ts): asked for beside yjs, here before the room says anything.
    const held = import("./heldEdits");
    held.catch(() => {});
    try {
      // Lazy dynamic imports keep yjs optional at install time while letting
      // the CONSUMER's bundler resolve the specifiers (a Function()-wrapped
      // import is invisible to bundlers and can never resolve in a browser).
      // Hosts may also inject the modules directly via options.
      // Started together, so joining waits for one round trip and not for three. The last is what an undo from the room must
      // not take away (solidKeep.ts), and what it changed itself (ownSteps.ts): in hand before the room is.
      const [Y, { WebsocketProvider }, keeper, own] = (await Promise.all([
        this.options.Y || import(/* @vite-ignore */ "yjs" as any),
        this.options.WebsocketProvider ? this.options : import(/* @vite-ignore */ "y-websocket" as any),
        import("./solidKeep").catch(console.warn),
        import("./ownSteps").catch(console.warn),
      ])) as any[];
      this.keeper = keeper;
      Object.assign(this, own?.stepMethods);

      // The slate was destroyed while the modules loaded (the page navigated away): nothing to join.
      if (!this.slate?.options) return;

      // Until the first exchange with the relay is done this slate is the stored one, just opened.
      this.joining = true;
      // Create Y.Doc
      this.doc = new Y.Doc();
      this.clientID = this.doc.clientID;

      // Ask the host app for connection details BEFORE connecting.
      // The app returns `{websocketUrl, websocketParams: {bearer, timestamp},
      // color, userName, ...}` — websocketParams carries the HMAC auth the
      // production collab server requires. (v1 semantics: awaited.)
      let userBaseData: Record<string, any> | undefined;
      const initCb = this.slate.options.events?.onInitCollaboration;
      if (initCb) {
        try {
          userBaseData =
            (await initCb(this.clientID.toString())) || undefined;
        } catch (error) {
          console.warn(
            "COLLAB_DEBUG: onInitCollaboration threw; using static options",
            error
          );
        }
      }
      // Destroyed while the host was asked (a quick Back from a new slate): connect nothing.
      if (!this.slate?.options) {
        this.doc?.destroy?.();
        this.doc = null as any;
        return;
      }
      if (userBaseData) {
        this.userBaseData = userBaseData;
        const { websocketUrl: wsUrl, websocketParams: wsParams, refreshWebsocketParams: refresh, userName, color: userColor, personKey } = userBaseData;
        Object.assign(
          this.options,
          wsUrl && { wsUrl },
          wsParams && { wsParams },
          typeof refresh === "function" && { refreshWebsocketParams: refresh },
          userName && { userName },
          userColor && { userColor },
          personKey && { personKey: String(personKey) },
        );
      }

      this.useCredentials(this.options.wsParams);

      // Create shared map for collab packages. A read role writes nothing to it.
      this.collabMap = guardRoomMap(this.doc.getMap("collabPackages"), () => this.canWriteRoom());

      // Set up observer for remote changes
      this.collabMap.observe((event: any) => {
        if (event.transaction.local) return; // Skip local changes

        this.applyRemoteChanges(event.keysChanged);
      });

      // Create WebSocket provider — params carry auth as query string values,
      // matching y-websocket's API: the room token alone when there is one, else the
      // legacy bearer + timestamp. The provider reads them again on every reconnect.
      const WebSocketPolyfill = relayTextGuard((text) => this.relayRefused(text));
      this.provider = new WebsocketProvider(
        this.options.wsUrl!,
        this.options.roomName!,
        this.doc,
        {
          connect: true,
          params: { ...this.credentials.params },
          ...(WebSocketPolyfill ? { WebSocketPolyfill } : {}),
        }
      );
      // The relay closes a socket whose token is wrong, run out or not enough (4401/4403);
      // any other drop with a token about to run out is renewed before the provider retries.
      this.provider.on?.("connection-close", (event: any) => this.connectionClosed(event));
      this.scheduleRenewal();

      // Set up awareness (user presence)
      this.awareness = this.provider.awareness;
      this.awareness.setLocalStateField("user", {
        name: this.options.userName,
        color: this.options.userColor,
        ...(this.options.personKey ? { key: String(this.options.personKey) } : {}),
      });

      // Listen for awareness changes (presence + remote cursor movement)
      const notifyUsersChanged = () => {
        const users = this.getCollabUsers();
        this.options.onAwarenessChange?.(users);
        this.slate.options.events?.onCollaborationUsersChanged?.(users);
        this.renderRemoteCursors(users);
      };
      this.awareness.on("change", notifyUsersChanged);

      // Track awareness FRESHNESS per peer: any update (new cursor, heartbeat,
      // re-add) revives/extends its cursor; silence past cursorStaleMs makes
      // it a ghost the sweep can then remove (see renderRemoteCursors).
      this.awareness.on(
        "update",
        ({
          added,
          updated,
          removed,
        }: {
          added: number[];
          updated: number[];
          removed: number[];
        }) => {
          const now = Date.now();
          for (const id of [...added, ...updated]) this._cursorLastSeen.set(id, now);
          for (const id of removed) this._cursorLastSeen.delete(id);
        },
      );

      // Broadcast this client's pointer position so peers can show its cursor
      this.setupCursorTracking();

      // Same-origin peers sync over y-websocket's BroadcastChannel INSIDE the
      // provider constructor — their states can land before the listener
      // above attaches. Emit the initial roster if remote states already exist.
      if (this.getCollabUsers().length > 0) {
        notifyUsersChanged();
      }

      // Connection status
      this.provider.on("status", (event: any) => {
        this.isConnected = event.status === "connected";
        if (!this.isConnected) {
          this.keepAway?.();
          this.synced = false;
          // WS dropped: every rendered remote cursor is now unverifiable
          // state. Wipe them (ghost-cursor class, F1); reconnect re-renders
          // still-present peers via awareness change or the sweep below.
          this.clearRemoteCursors();
        }
        this.options.onStatusChange?.(event.status);
      });

      // The room is in hand once the first exchange with the relay is done: only then can this
      // client tell whether the room has been told of a trade (see tellRoomOfTrades). A room that
      // is empty (a relay that restarted) changes no key, so the exchange itself is the signal.
      this.provider.on("sync", (synced: boolean) => this.roomSynced(synced));
      if (this.provider.synced) this.roomSynced(true);

      // Reconcile cursor DOM against awareness every 4s even when no
      // 'change' event fires (missed events, provider-internal removals,
      // BroadcastChannel echoes after reload). Without this, a peer that
      // vanishes leaves its cursor painted forever.
      this._cursorSweepTimer = setInterval(() => {
        if (this.slate?.canvas && this.awareness) {
          this.renderRemoteCursors(this.getCollabUsers());
        }
      }, 4000);
      // isConnected will be set by the status event handler above when the
      // WebSocket actually connects. (onInitCollaboration already ran —
      // awaited before the provider was created.)
      debugLog("COLLAB_DEBUG: Joined the room");
    } catch (error: unknown) {
      const e = error as any;
      this.heldForRoom = [];
      this.holding = false;
      if (
        e.code === "MODULE_NOT_FOUND" ||
        e.message?.includes("Cannot find module")
      ) {
        console.warn(
          "COLLAB_DEBUG: yjs/y-websocket not installed. Collaboration disabled.",
          "Install with: npm install yjs y-websocket"
        );
      } else {
        console.error("COLLAB_DEBUG: Failed to initialize collaboration:", e);
      }
    }
  },

  /**
   * The relay answered with words instead of a Yjs message. It does so only when it
   * refuses the connection ("Unauthenticated": the room's sign-in was missing, wrong
   * or too old), and it then never syncs this socket. Say so once, stop this provider
   * from waiting on (or reconnecting to) a socket that will never sync, and report
   * the status, instead of the collaboration library throwing "Unexpected end of
   * array" for every such frame.
   */
  relayRefused(this: any, text: string): void {
    if (!/unauthenticated|forbidden|expired/i.test(text)) return;
    // With a way to ask the host for a new credential, ask (a few times) before giving up.
    if (this.refreshFn() && !this.relayGaveUp && this.authFailures < MAX_AUTH_RETRIES) {
      this.renewAndReconnect("refused");
      return;
    }
    this.giveUpOnRelay(text);
  },

  giveUpOnRelay(this: any, text: string): void {
    this.relayGaveUp = true;
    this.heldForRoom = [];
    this.holding = false;
    this.clearRenewTimer();
    if (!this._relayRefusedSaid) {
      this._relayRefusedSaid = true;
      console.warn(
        "COLLAB: the collaboration relay refused this connection (" +
          text.slice(0, 40) +
          "). Live editing with others is off until the page is opened again."
      );
    }
    quietly(() => this.provider?.disconnect());
  },

  /** Write one package to the room under this key (send(), or held packages once the role turns write). */
  writeToRoom(this: any, pkg: SlatePackage, key: string): void {
    // This person changed the note: their copy is their own now, not the record's.
    for (const id of this.fromRecord) if (withoutNote(pkg, id) !== pkg) this.fromRecord.delete(id);
    // A package about a note whose trade the room has not been told of would be screened out
    // by everyone (see screenTraded): the room is told first, so this package comes after.
    for (const id of this.staleTradesIn(pkg)) this.tellRoomOfTrade(id);

    // `away`: written while this page did not have the room, so its stamp may be earlier than what the room then held.
    const away = !this.synced && { away: 1 };

    // A full-state replacement (undo/redo) supersedes every package this
    // client has seen: they leave the room in the same step that puts the
    // replacement in. Whatever is in the room beside a replacement was
    // therefore written without sight of it or after it, and is applied on
    // top of it (see rebuildFrom).
    if (pkg.type === REPLACED) {
      // The notes whose trade this person has on its way (an undo of a trade holds it before its
      // replacement goes out): until that trade is saved and the room told, the replacement says
      // nothing about whether they are notes (see rebuildFrom).
      // `solid` says which fields this page knows, so what its slate says of them stands (solidKeep.ts).
      const held = [...this.ownTrades.keys()];
      // `restored` says which version put back it is built on (see beforeRestore).
      this.knownBaseline();
      const data = { ...(pkg.data as any), solid: KNOWN_FIELDS, ...(held.length && { held }), ...(this.restored && { restored: this.restored }), ...this.awayStep?.() };
      // Fields a copy from the room left out, which this page never had: its own copy lacks them too, and says so, or
      // everyone would drop theirs. A revert takes the style original away for all.
      if (data.action === "style-revert") this.lacking = [];
      else if (this.lacking?.length && typeof data.snapshot === "string") {
        const options = JSON.parse(data.snapshot).options ?? {};
        const missing = this.lacking.filter((name: string) => !(name in options));
        if (missing.length) data.leftOut = [...new Set([...(data.leftOut ?? []), ...missing])];
      }
      const entry = { ...pkg, data, clientID: this.clientID, timestamp: this.tick(), ...away };
      this.keeper?.takenAway(this, data);
      this.inOneStep(() => {
        this.pruneBeforeSlateReplacement();
        this.collabMap.set(key, entry);
      });
      this.adoptBaseline(stampOf(key, entry));
      // The replacement was drawn from this person's own history, which may predate a trade the
      // room has been told of: this screen does what every other screen does on receiving it
      // (see rebuildFrom), once the host has drawn it.
      this.run(async () => {
        const before = this.beforeRemote();
        await this.dropRoomCards(new Set(held));
        this.afterRemote(before);
      });
      return;
    }

    // A line-property change (lineType, sourceAnchor/targetAnchor, lineColor…)
    // supersedes any earlier change to the SAME property on the SAME
    // association. The collab doc accumulates and is replayed on reload, and
    // the replay order is not guaranteed to be recency order — so leaving the
    // old package in means e.g. toggling Absolute→Relative can be re-applied
    // as Absolute and the toggle "reverts". Prune the superseded ones first.
    if (pkg.type === "onLinePropertiesChanged") {
      this.pruneSupersededLineProperty(pkg.data);
    }

    const entry = { ...pkg, clientID: this.clientID, timestamp: this.tick(), ...away };
    const lineId = lineChangeId(pkg);
    if (lineId) this.lineStamps.set(lineId, stampOf(key, entry));
    if (isLabel(pkg)) {
      this.storeNodeText(key, entry);
    } else if (Z_ORDER_PACKAGES.has(pkg.type)) {
      this.storeNodeOrder(entry);
    } else {
      this.collabMap.set(key, entry);
    }

    // The collab doc accumulates every package and is replayed on reload/
    // sync. Without this, a deleted node's earlier onNodeAdded would be
    // re-applied on reload and the node would come back. When a node is
    // deleted, prune its add/change packages so the replay can't recreate it.
    if (pkg.type === "onNodeDeleted") {
      const deletedId = (pkg.data as any)?.id;
      if (deletedId != null) this.pruneNodePackages(deletedId);
    }
  },

  /**
   * Packages arrived from the room: one edit from a person on the slate, or the
   * whole room when this client joins.
   *
   * They are applied in the order they were written, one after the other, each
   * waiting until the notes before it are drawn. Yjs hands them over grouped by
   * the client that wrote them, not by time, and a note is built a moment after
   * it is added: applied as they came, in one go, a rename reached a note that
   * was not drawn yet and was lost, and a replacement written by one client
   * could land on top of later work by another.
   */
  applyRemoteChanges(this: any, keys: Iterable<string>, joining = this.joining): void {
    // The slate is still loading: what it is built on, and so what belongs on top of it, is only known once it has.
    // The room's names for the changes are kept meanwhile, each once, so a load that takes long keeps no more than the room
    // itself does. What was in the room as this page joined goes first (a restore's mark is only for those).
    if (this.early || this.slate?.opening || this.slate?.isLoading?.()) {
      if (!this.early) {
        const early = (this.early = [new Set<string>(), new Set<string>()]);
        this.run(async () => {
          await this.slate?.opening;
          await this.slate?.whenBuilt?.();
          this.early = null;
          // (null: disconnected meanwhile)
          if (this.collabMap) early.forEach((some, i) => this.applyRemoteChanges(some, !i));
          if (this.joined) this.run(() => this.roomIsHere());
        });
      }
      for (const key of keys) {
        this.early[+!joining].add(key);
        this.sawTime(this.collabMap.get(key)?.timestamp);
      }
      return;
    }
    const changes: RoomEntry[] = [];
    let replaced = false;
    this.knownBaseline();
    for (const key of keys) {
      const pkg: SlatePackage | undefined = this.collabMap.get(key);
      if (!pkg) continue;
      this.sawTime(pkg.timestamp);
      if (!this.beforeRestore(pkg, joining)) {
        this.keeper?.hear(this, pkg);
        if (pkg.type === REPLACED) replaced = true;
      }
      if (this.goesOnTop(key, pkg, joining)) changes.push({ key, pkg });
    }

    if (replaced) {
      // The room holds a whole-slate replacement this client has not seen. If it
      // is newer than what this slate is built on, the slate is rebuilt from it
      // and from everything else in the room; the packages of this batch are
      // among those, so they are not applied a second time here.
      const newest = this.newestReplacement();
      const later = newest && this.toBaseline(newest.stamp);
      // The one this slate is built on may say more than the slate has (solidKeep.ts takeKept).
      if (later > 0 || (later === 0 && (newest.pkg.data.kept || /"space3d"/.test(newest.pkg.data.snapshot)))) this.run(() => this.rebuildFrom(newest, joining));
      if (later > 0) return;
      // Otherwise it lost to the one this slate already holds (two people undid
      // at the same moment, or this client's document was stored after it).
      this.dropOlderReplacements(newest);
    }

    if (changes.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    const documentChanged = changes.some(({ pkg }) => !VIEW_ONLY.has(pkg.type));
    this.run(() => {
      const before = documentChanged ? this.beforeRemote() : null;
      const pending = this.applySorted(changes);
      const done = () => {
        this.scheduleTradeFix();
        if (documentChanged) this.afterRemote(before);
        // Notes moved, came or went: a view cull indexes them again (core/viewCull.ts).
        (this.slate as any)?.viewCull?.refresh();
      };
      const done = (): Promise<void> | void => (documentChanged && this.heldForRoom.length ? this.layHeld().then(drawn) : drawn());
      return pending ? pending.then(done) : done();
    });
  },

  /**
   * Whether this package is from before the version put back that this slate is built on, so it is not drawn over it. People's
   * clocks differ, so a stamp is not held against the time of the restore where the room's own order can tell instead:
   *
   * - A whole-slate replacement says which version put back its slate is built on. One built on an earlier one, or on none,
   *   would take the restored slate away, whenever it was sent: a page may have been open since before. (One from an engine
   *   that does not say so goes by its stamp.) What such a page's step changed itself is still drawn (ownSteps.ts).
   * - Any other change is from before when its stamp is within what the room held then (`seen`): every page that had the
   *   room writes later ones from then on, whatever its clock. One written `away` from the room may be from either side: it is
   *   taken when it arrives, as the host's store takes that page's save, and not when joining, when the store has it.
   * - Where the host does not know how far the room went, only what the room holds as this page joins goes by the time of the
   *   restore. What arrives after that is new: the document this page opened is later than the restore.
   */
  beforeRestore(this: any, { type, data, timestamp, away }: any, joining: boolean): boolean {
    const { all, seen } = (this.restored ?? {}) as Restored;
    if (!all) return false;
    if (type === REPLACED) return data?.solid ? !(data.restored?.all >= all) : timestamp < all;
    return seen === undefined ? joining && timestamp < all : timestamp <= seen && (joining || !away);
  },

  /**
   * Whether the package is drawn on the slate as it stands. A record that the room was told of a trade changes nothing on the
   * canvas, and a whole slate is what the slate is built from, not on top of it.
   */
  goesOnTop(this: any, key: string, pkg: SlatePackage, joining: boolean): boolean {
    if (pkg.type === REPLACED || this.beforeRestore(pkg, joining)) return this.onlyItsStep?.(key, pkg, joining);
    return pkg.type !== TRADED;
  },

  // Old clients gave every label edit a separate key. Even an untouched
  // pre-upgrade room must replay its latest stored label on a late join.
  latestLabels(this: any, labelIds: Set<string>): Map<string, string> {
    const latest = new Map<string, { key: string; timestamp: number }>();
    if (labelIds.size) this.collabMap.forEach((pkg: SlatePackage, key: string) => {
      if (!isLabel(pkg) || !labelIds.has(pkg.data.id)) return;
      const previous = latest.get(pkg.data.id);
      const timestamp = pkg.timestamp ?? 0;
      if (!previous || timestamp > previous.timestamp || (timestamp === previous.timestamp && key > previous.key)) {
        latest.set(pkg.data.id, { key, timestamp });
      }
    });
    return new Map([...latest].map(([id, entry]) => [id, entry.key]));
  },

  /** Apply packages in the order they were written (see applyInOrder). */
  applySorted(this: any, entries: RoomEntry[]): Promise<void> | void {
    const labels = entries.filter(({ pkg }) => isLabel(pkg)).map(({ pkg }) => pkg.data.id);
    return this.applyInOrder(entries.sort(byStamp), this.latestLabels(new Set(labels)));
  },

  /**
   * Apply packages in the given order. Returns nothing when all of them could be
   * applied at once, or a promise when one had to wait for notes to be drawn or
   * for a document load to finish.
   */
  applyInOrder(
    this: any,
    entries: RoomEntry[],
    latestLabel: Map<string, string>,
    from: number = 0,
    waitedAt: number = -1
  ): Promise<void> | void {
    for (let i = from; i < entries.length; i++) {
      if (!this.collabMap || !this.slate) return; // disconnected meanwhile
      const building =
        waitedAt === i ? null : ((this.slate as any).whenBuilt?.() as Promise<void> | null | undefined);
      if (building) return building.then(() => this.applyInOrder(entries, latestLabel, i, i));
      const { key } = entries[i];
      let { pkg } = entries[i];
      // Nothing the room says about a note whose trade it has not been told of is applied.
      const screened = this.screenTraded(pkg);
      if (!screened) continue;
      if (this.staleLineChange(key, screened)) continue;
      pkg = screened;
      if (isLabel(pkg) && latestLabel.get(pkg.data.id) !== key) {
        // Not the node's current label: only the formatting it carried applies.
        const { text, ...style } = pkg.data;
        if (!saysMore(style)) continue;
        pkg = { ...pkg, data: style };
      }
      let pending: Promise<unknown> | void = undefined;
      try {
        // (of a whole slate, only its own step comes here: see beforeRestore)
        pending = pkg.type === REPLACED ? this.drawStep(pkg) : this.applyRoomPackage(pkg);
      } catch (error) {
        // One package that cannot be applied must not take the rest of the room with it.
        console.warn("COLLAB_DEBUG: could not apply", pkg.type, error);
      }
      if (typeof (pending as any)?.then === "function") {
        const next = () => this.applyInOrder(entries, latestLabel, i + 1);
        return (pending as any).then(next, next);
      }
    }
  },

  /**
   * Rebuild the slate from a whole-slate replacement in the room, then apply
   * everything else the room holds, in the order it was written. Those packages
   * were written by people who had not seen the replacement yet, or after it, so
   * they belong on top of it: this client may have applied some of them before,
   * and the replacement has just removed what they did.
   */
  async rebuildFrom(this: any, replacement: RoomEntry & { stamp: Stamp }, joining = false): Promise<void> {
    // What its page did not know of is kept in it.
    const { solid, held: theirs, leftOut, restored } = replacement.pkg.data as any;
    const keeper = this.keeper ?? ((!this.toBaseline(replacement.stamp) || !(solid >= KNOWN_FIELDS)) && (await import("./solidKeep").catch(console.warn)));
    await this.slate?.whenBuilt?.();
    if (!this.collabMap || !this.slate) return;
    // A newer one may have arrived while this one waited its turn.
    const later = this.toBaseline(replacement.stamp);
    if (later < 0) return;
    if (!later) return keeper?.takeKept(this, replacement, joining);
    // This client's own undo is being superseded by someone else's later one.
    const lostOwn = this.clientID && this.baseline?.c === this.clientID;
    // This client's host was handed a change a moment ago: its save of it was made without this
    // replacement and may land after the replacer's own save of it.
    const savedWithout = Date.now() - this.hostChangeAt < RESAVE_WINDOW_MS;
    const before = this.beforeRemote();
    // A traded note whose trade the replacement's writer still had on its way stays as this screen
    // has it: whether it is a note is that trade's to say, once saved (its half follows in the room).
    // So does a note whose trade this person has on its way: the replacement was drawn without it
    // (staging-2 F4: someone's undo reached the trader before its answer, the rebuild drew the note
    // back, and the trader then told the room its note -> card trade left a note).
    const held: unknown[] = Array.isArray(theirs) ? theirs : [];
    const kept = new Map<string, Record<string, any> | null>();
    for (const id of [...held, ...this.ownTrades.keys()]) {
      if (typeof id !== "string") continue;
      const here = this.slate.nodes?.one?.(id);
      kept.set(id, here ? v2NodeToV1(here.options) : null);
    }
    const saveSolid = keeper && keeper.keepSolid(this, replacement, joining);
    this.takeRestored(restored);
    this.adoptBaseline(replacement.stamp);
    // The slate is rebuilt from the replacement, and the room's packages are applied on top, in order.
    this.lineStamps.clear();
    const apply = async (pkg: any) => {
      try {
        await this.handleRemotePackage(pkg);
      } catch (error) {
        console.warn("COLLAB_DEBUG: could not apply", pkg.type, error);
      }
    };
    await apply(replacement.pkg);
    if (!this.collabMap || !this.slate) return;
    this.lacking = Array.isArray(leftOut) ? leftOut.filter((name) => typeof name === "string" && (this.slate.options as any)[name] === undefined) : [];
    // Loading the replacement put its own (older) marker back into the options.
    this.adoptBaseline(replacement.stamp);
    this.dropOlderReplacements(replacement);
    for (const [id, was] of kept) {
      const here = this.slate.nodes?.one?.(id);
      if (was && !here) await apply({ type: "onNodeAdded", data: { id, nodeOptions: [{ ...was, id }] } });
      else if (!was && here) await apply({ type: "onNodeDeleted", data: { id, isComment: false } });
    }
    // The replacement was drawn from a history that may predate a trade the room has been told of.
    await this.dropRoomCards(new Set(kept.keys()));

    const rest: RoomEntry[] = [];
    this.collabMap.forEach((pkg: SlatePackage, key: string) => {
      if (pkg && this.goesOnTop(key, pkg, joining)) rest.push({ key, pkg });
    });
    await this.applySorted(rest);
    // The replacement may hold a note as it was before a trade the room was not told of.
    await this.enforceStaleTrades();
    if (this.heldForRoom.length) await this.layHeld(true);
    this.afterRemote(before);
    this.scheduleTradeFix();
    // The host stored this client's own undo a moment ago, and that save may
    // land after the other person's. Hand it the slate again, as it now is, so
    // the stored document ends on what everyone sees.
    if ((lostOwn || savedWithout || saveSolid) && this.slate) {
      (this.slate as any).emitSlateChange?.(REPLACED, { action: "superseded" });
    }
  },

  /** The room has been synced with (or lost). */
  roomSynced(this: any, synced: boolean): void {
    if (!synced) this.keepAway?.();
    this.synced = synced;
    if (!synced) return;
    this.awayFrom = null;
    this.joining = false;
    this.authFailures = 0;
    this.scheduleTradeFix();
  },

  /**
   * An add or remove of a line from the room that is older than the latest one this
   * screen has made or applied for that line: someone else's move of the line's end
   * that lost to a later one. True means skip it; otherwise it becomes the latest.
   */
  staleLineChange(this: any, key: string, pkg: SlatePackage): boolean {
    const id = lineChangeId(pkg);
    if (!id) return false;
    const stamp = stampOf(key, pkg);
    const known = this.lineStamps.get(id);
    const stale = !!known && compareStamps(stamp, known) < 0;
    if (!stale) this.lineStamps.set(id, stamp);
    return stale;
  },

  /** The latest whole-slate replacement the room holds, of those this slate may take (see beforeRestore). */
  newestReplacement(this: any): (RoomEntry & { stamp: Stamp }) | null {
    let newest: (RoomEntry & { stamp: Stamp }) | null = null;
    this.collabMap?.forEach((pkg: SlatePackage, key: string) => {
      if (pkg?.type !== REPLACED || this.beforeRestore(pkg, false)) return;
      const stamp = stampOf(key, pkg);
      if (!newest || compareStamps(stamp, newest.stamp) > 0) newest = { key, pkg, stamp };
    });
    return newest;
  },

  /** Where a replacement stands to the one this slate is built on: later (over 0), the same (0) or earlier. */
  toBaseline(this: any, stamp: Stamp): number {
    return compareStamps(stamp, this.knownBaseline() ?? { t: -1, c: 0 });
  },

  /** Take replacements that lost to a later one out of the room. */
  dropOlderReplacements(this: any, keep: { key: string } | null): void {
    this.inOneStep(() =>
      this.dropPackages((pkg: SlatePackage, key: string) => pkg?.type === REPLACED && key !== keep?.key && this.toBaseline(stampOf(key, pkg)) < 0)
    );
  },

  /** Write to the room so that everyone else sees all of it at once. */
  inOneStep(this: any, write: () => void): void {
    if (this.doc) this.doc.transact(write);
    else write();
  },

  /** Take the packages `which` names out of the room. */
  dropPackages(this: any, which: (pkg: any, key: string) => unknown): void {
    quietly(() => {
      const keys: string[] = [];
      this.collabMap.forEach((pkg: any, key: string) => {
        if (which(pkg, key)) keys.push(key);
      });
      for (const key of keys) this.collabMap.delete(key);
    });
  },

  // The room is replayed on every reload, in no fixed order, on top of the
  // stored slate. "Bring note x to front" replayed after notes were added would
  // lift x above them, and the next autosave would keep that. So the room keeps
  // one z-order entry, the whole list order of the latest change; applying it
  // (NodesManager.applyOrder) leaves notes added since in their places.
  storeNodeOrder(this: any, entry: SlatePackage): void {
    this.inOneStep(() => {
      this.dropPackages((old: SlatePackage) => Z_ORDER_PACKAGES.has(old.type));
      this.collabMap.set(NODE_ORDER_KEY, entry);
    });
  },

  // Y.Map chooses one convergent label per node, including simultaneous
  // edits. Random keys retain every old label and replay them in varying order.
  storeNodeText(this: any, key: string, entry: SlatePackage): void {
    const { id, text, ...style } = entry.data;
    const labelKey = "node-text:" + id;
    const write = () => {
      // Preserve formatting from older clients' combined text-and-style
      // packets when migrating their accumulated label changes.
      this.collabMap.forEach((old: SlatePackage, oldKey: string) => {
        if (oldKey === labelKey || old?.type !== "onNodeTextChanged" ||
            old.data?.id !== id || old.data.text === undefined) return;
        const { text: previousText, ...remaining } = old.data;
        if (saysMore(remaining)) {
          this.collabMap.set(oldKey, { ...old, data: remaining });
        } else {
          this.collabMap.delete(oldKey);
        }
      });
      if (Object.keys(style).length) this.collabMap.set(key, { ...entry, data: { id, ...style } });
      this.collabMap.set(labelKey, { ...entry, data: { id, text } });
    };
    this.inOneStep(write);
  },

  /**
   * Remove a node's accumulated packages (onNodeAdded + onNodeXXXChanged) from
   * the shared collab doc so a reload/sync replay can't recreate a deleted node.
   * Keeps onNodeDeleted tombstones (harmless no-ops on replay). Node packages
   * carry data.id; move/batch packages use array data and are left alone.
   */
  pruneNodePackages(this: any, nodeId: string): void {
    this.dropPackages((val: any) => val?.data?.id === nodeId && val.type !== "onNodeDeleted");
  },

  /** Remove the mutation replay log before installing a full-state baseline. */
  pruneBeforeSlateReplacement(this: any): void {
    // What the room was told of trades stays: the replacement is drawn from a slate that had them.
    this.dropPackages((val: any) => val?.type !== TRADED);
  },

  /**
   * Remove earlier onLinePropertiesChanged packages that target the SAME
   * property on the SAME association, so a reload/sync replay applies only the
   * latest value. Matches on (node id, associationId, prop). Guards the "the
   * Absolute/Relative (and Bezier/Orthogonal) toggle reverts after reload" bug:
   * the doc kept both the old and new value and replay order — not recency —
   * decided the winner.
   */
  pruneSupersededLineProperty(this: any, data: any): void {
    if (!data || Array.isArray(data) || data.prop == null) return;
    this.dropPackages((val: any) =>
      val?.type === "onLinePropertiesChanged" && ["id", "associationId", "prop"].every((key) => val.data?.[key] === data[key]));
  },

  /**
   * Track this client's pointer over the canvas and broadcast its WORLD
   * position (via the SVG CTM, so it's pan/zoom-independent) to peers. Remote
   * clients render it through renderCursor(). Throttled to ~25fps.
   */
  setupCursorTracking(this: any): void {
    const node = this.slate.canvas?.node;
    if (!node || typeof node.addEventListener !== "function") return;
    if (this._cursorMoveHandler) return; // already tracking
    let last = 0;
    this._cursorMoveHandler = (e: any) => {
      const now = performance.now();
      if (now - last < 40) return;
      last = now;
      quietly(() => {
        // canvas.point() maps client coords → SVG user (world) coords
        const p = this.slate.canvas.point(e.clientX, e.clientY);
        this.updateCursor(p.x, p.y);
      });
    };
    node.addEventListener("pointermove", this._cursorMoveHandler);
    this._cursorTrackingNode = node;
  },

  /** Remove every rendered remote cursor (drops/reconnects, disconnect). */
  clearRemoteCursors(this: any): void {
    for (const [, element] of this.cursorElements) quietly(() => element.remove());
    this.cursorElements.clear();
  },

  /**
   * Render (or update) remote collaborators' cursors and remove cursors for
   * clients that have left. Called on every awareness change.
   */
  renderRemoteCursors(this: any, users: CollabUser[]): void {
    if (!this.slate.canvas) return;
    const staleMs = this.options.cursorStaleMs ?? 45_000;
    const now = Date.now();
    const fresh = users.filter((u) => {
      if (!u.cursor) return false;
      const seen = this._cursorLastSeen.get(u.clientID);
      if (seen === undefined) {
        // first sighting: seed grace so the sweep cannot kill a live cursor
        // that simply arrived between ticks
        this._cursorLastSeen.set(u.clientID, now);
        return true;
      }
      // Ghost rule: no awareness freshness signal for this peer within
      // staleMs -> treat as not present (element removed below; revives on
      // the next real update).
      return now - seen <= staleMs;
    });
    const present = new Set(fresh.map((u) => u.clientID));
    for (const [id, el] of this.cursorElements) {
      if (!present.has(id)) {
        quietly(() => el.remove());
        this.cursorElements.delete(id);
        this._cursorLastSeen.delete(id);
      }
    }
    for (const u of fresh) {
      this.renderCursor(u);
    }
  },

  refreshFn(this: any): RefreshWebsocketParams | null {
    const fn =
      this.options?.refreshWebsocketParams ??
      (this.slate?.options?.events as any)?.onRefreshCollaboration;
    return typeof fn === "function" ? fn : null;
  },

  /** Take these credentials as the ones in hand. True when the role changed. */
  useCredentials(this: any, wsParams: Record<string, any> | null | undefined): boolean {
    this.options.wsParams = wsParams || undefined;
    this.credentials = relayCredentials(wsParams);
    const before = this.role;
    const { role } = this.credentials;
    this.role = role;
    debugLog("COLLAB_DEBUG: relay credentials in hand, role", role);
    return before !== role;
  },

  /** Milliseconds until the token in hand runs out (Infinity when it does not). */
  msLeft(this: any): number {
    const exp = this.credentials.exp;
    return exp == null ? Infinity : exp * 1000 - Date.now();
  },

  /**
   * Ask for a new token a little before this one runs out, so any reconnect has a good one.
   * The relay closes a socket (4401) when the token it opened with runs out; the reconnect
   * then carries the token renewed here.
   */
  scheduleRenewal(this: any, delayMs?: number): void {
    this.clearRenewTimer();
    if (this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
    const left = this.msLeft();
    if (!Number.isFinite(left)) return;
    const wait = delayMs ?? Math.max(5000, left - RENEW_BEFORE_MS);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null;
      void this.renewInPlace();
    }, Math.min(wait, 24 * 60 * 60 * 1000));
  },

  /** Ask the host for new credentials. Null when it gave none (no access); throws on failure. */
  async askHost(this: any, reason: RelayRefreshReason): Promise<Record<string, any> | null> {
    const fn = this.refreshFn();
    if (!fn) return null;
    return refreshedParams(await fn(reason));
  },

  /** The timer's renewal (or accessChanged): new params for the next reconnect, the socket left as it is unless the role changed. */
  async renewInPlace(this: any, reason?: RelayRefreshReason): Promise<void> {
    if (this.renewing || !this.provider) return;
    const provider = this.provider;
    // Only the newest ask's answer counts: an older one (a timer's renewal asked before a join) may land later.
    const ask = ++this.renewAsk;
    let fresh: Record<string, any> | null;
    try {
      fresh = await this.askHost(reason ?? (this.msLeft() > 0 ? "expiring" : "expired"));
    } catch (error) {
      if (ask !== this.renewAsk) return;
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", error);
      if (this.provider === provider) this.scheduleRenewal(RENEW_RETRY_MS);
      return;
    }
    if (this.provider !== provider) return; // disconnected meanwhile
    if (ask !== this.renewAsk) return; // a newer ask has answered, or will
    if (!fresh) {
      // The host says this person may no longer be here: leave the room.
      this.giveUpOnRelay("access ended");
      return;
    }
    const roleChanged = this.useCredentials(fresh);
    provider.params = { ...this.credentials.params };
    // The relay fixed this socket's role when it opened: a new role needs a new socket.
    if (roleChanged) this.reconnect(provider);
    else this.renewedInPlace = true;
    this.settleHeld(reason === "access-changed");
    this.scheduleRenewal();
  },

  /** The socket closed: renew first when the relay refused it or the token is about to run out. */
  connectionClosed(this: any, event: any): void {
    if (this.relayGaveUp || this.renewing) return;
    const code = typeof event?.code === "number" ? event.code : 0;
    const renewed = this.renewedInPlace;
    this.renewedInPlace = false;
    if (
      code === 4401 &&
      renewed &&
      this.credentials.kind === "token" &&
      this.msLeft() > RECONNECT_MARGIN_MS
    ) {
      // The relay ended the session the older token bought; the provider retries with the
      // newer one already in its params.
      return;
    }
    if (RELAY_AUTH_CLOSE_CODES.has(code)) {
      if (!this.refreshFn() || this.authFailures >= MAX_AUTH_RETRIES) {
        this.giveUpOnRelay("closed " + code);
        return;
      }
      this.renewAndReconnect(code === 4403 ? "refused" : "expired");
      return;
    }
    if (this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < RECONNECT_MARGIN_MS) {
      this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
    }
  },

  /** Close and open the provider's socket again with the params in hand. */
  reconnect(this: any, provider: any): void {
    this.renewedInPlace = false;
    quietly(() => provider.disconnect());
    provider.params = { ...this.credentials.params };
    provider.connect();
  },

  /**
   * Stop the provider's own retry (it would send the same refused token), ask the host for
   * a new token, and connect with it.
   */
  renewAndReconnect(this: any, reason: RelayRefreshReason): void {
    if (this.renewing || !this.provider) return;
    const provider = this.provider;
    this.renewAsk++; // an in-place renewal still out is older than this one
    this.authFailures++;
    this.clearRenewTimer();
    this.renewing = (async () => {
      // After the provider has finished handling the close (it schedules its retry, which
      // finds shouldConnect off and does nothing).
      await Promise.resolve();
      if (this.provider !== provider) return;
      quietly(() => provider.disconnect());
      let fresh: Record<string, any> | null = null;
      let failed = false;
      try {
        fresh = await this.askHost(reason);
      } catch (error) {
        failed = true;
        console.warn("COLLAB: could not renew the collaboration token", error);
      }
      if (this.provider !== provider) return; // disconnected meanwhile
      this.renewing = null;
      if (!fresh) {
        if (failed) {
          // The host could not answer (offline?): that is no refusal; try again in a while.
          this.authFailures--;
          this.renewTimer = setTimeout(() => {
            this.renewTimer = null;
            this.renewAndReconnect(reason);
          }, RENEW_RETRY_MS);
          return;
        }
        this.giveUpOnRelay("access ended");
        return;
      }
      this.useCredentials(fresh);
      provider.params = { ...this.credentials.params };
      provider.connect();
      this.settleHeld();
      this.scheduleRenewal();
    })().finally(() => {
      if (this.provider === provider) this.renewing = null;
    });
  },
};
