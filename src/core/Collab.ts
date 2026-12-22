/**
 * Collab.ts - Collaboration core using Yjs + y-websocket
 *
 * Provides CRDT-based real-time collaboration, matching v1's
 * collab system architecture.
 *
 * Note: yjs and y-websocket are optional peer dependencies.
 * If not installed, collaboration features are no-ops.
 */

export interface CollabOptions {
  /** WebSocket URL for y-websocket server */
  wsUrl?: string;
  /**
   * The relay credentials from the host: a v2 room token `{ token, exp }` (sent as the
   * `token` query param; its role decides whether this screen may write), or the legacy
   * `{ bearer, timestamp }` pair, sent only when no token is given.
   */
  wsParams?: Record<string, any>;
  /**
   * Ask the host for fresh relay credentials for the same slate (the host re-runs its
   * access check). Resolves to `{ websocketParams }` or the params themselves, or null
   * when this person no longer has access. A host may instead return
   * `refreshWebsocketParams` from onInitCollaboration.
   */
  refreshWebsocketParams?: RefreshWebsocketParams;
  /** Optionally inject the yjs module (skips the dynamic import) */
  Y?: any;
  /** Optionally inject the y-websocket WebsocketProvider class */
  WebsocketProvider?: any;
  /** Room/document name (usually the slate ID) */
  roomName?: string;
  /** Client display name */
  userName?: string;
  /** Client color for cursor */
  userColor?: string;
  /**
   * Who this client is, the same on each of the person's tabs and screens, so
   * peers count a person once. Opaque to the engine; the host app makes it.
   */
  personKey?: string;
  /** Called when a remote package is received */
  onReceive?: (pkg: any) => void;
  /** Called when connection status changes */
  onStatusChange?: (status: "connected" | "disconnected" | "connecting") => void;
  /**
   * A remote cursor whose awareness state has received NO update for this
   * long is treated as a ghost (provider v3 has no heartbeat; a vanished
   * peer's state otherwise persists forever). Default 45s; idle real users
   * re-materialize instantly on their next pointer move.
   */
  cursorStaleMs?: number;
  /** Called when awareness (user presence) changes */
  onAwarenessChange?: (users: CollabUser[]) => void;
}

/**
 * Why the engine asks the host for new relay credentials. "access-changed": the host said this person's
 * access changed while the slate was open (accessChanged), such as a visitor who joined a board to edit it.
 */
export type RelayRefreshReason = "expiring" | "expired" | "refused" | "access-changed";

/**
 * The host's refresh for relay credentials: given why, resolve to
 * `{ websocketParams: { token, exp } }` (or `{ token, exp }`), or null for no access.
 */
export type RefreshWebsocketParams = (
  reason: RelayRefreshReason,
) => unknown | Promise<unknown>;

export interface CollabUser {
  clientID: number;
  userName: string;
  color: string;
  /** The person behind this client, the same on each of their tabs (given by the host app). */
  key?: string;
  cursor?: { x: number; y: number };
  /** Which view of the slate they have open, as their page says (updateUserData). */
  view?: "2d" | "3d";
  /** The height they are dragging now in 3D, before it is saved. Never stored. */
  drag?: { ids: string[]; thickness?: number; depth?: number; base?: number };
}

export type CollabPackage = SlatePackage; // Backward-compat alias

/**
 * A note and a card trading places, as the server stored it: at workshop revision `r`, note `id`
 * became a card (`as: "card"`: the note left the drawing) or a card became that note
 * (`as: "note"`; `note` is the note as saved, v1 node JSON). The server writes the trade with the
 * board and the drawing, in one write, and keeps the newest trade of each note.
 */
export interface NoteTrade {
  r: number;
  as: "card" | "note";
  note?: { options?: Record<string, any> };
  /** The note, when the record is kept under another key (a note id the store cannot use as one). */
  id?: string;
  /** A card that became a note: the note's lines to other notes, drawn with it. */
  lines?: Record<string, any>[];
}

/** The trades a stored slate records, with the workshop revision the document was stored at. */
export interface NoteTrades {
  through: number;
  trades: Record<string, NoteTrade>;
}

const tradeKey = (id: string) => "trade:" + id;

import { debugLog } from "./debugLog";
import type { RoomMethods } from "./collabRoom";
import { roomNow, roomReady } from "./collabRoomLink";
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { v2NodeToV1 } from "./compat";
import { relayCredentials, type RelayCredentials, type RelayRole } from "./RoomToken";
import {
  compareStamps,
  REPLACED,
  RESTORED,
  TRADED,
  VIEW_ONLY,
  withoutNote,
  Z_ORDER_PACKAGES,
  type Restored,
  type RoomEntry,
  type Stamp,
} from "./collabShared";

export { relayTextGuard } from "./collabShared";

/** At most this many packages made under a read role are held for the room (see Collab.send). */
const MAX_HELD_FOR_ROOM = 500;

/** A room key for a package: its type, the time and a random tail. */
function roomKey(pkg: SlatePackage): string {
  return `${pkg.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}

export class Collab {
  private slate: Slate;
  private options: CollabOptions;
  private doc: any = null; // Y.Doc
  private provider: any = null; // WebsocketProvider
  private collabMap: any = null; // Y.Map
  private awareness: any = null;
  private isConnected: boolean = false;
  private clientID: number = 0;
  private cursorElements: Map<number, any> = new Map();
  private _cursorMoveHandler: ((e: any) => void) | null = null;
  private _cursorTrackingNode: any = null;
  private _cursorSweepTimer: ReturnType<typeof setInterval> | null = null;
  private _cursorLastSeen: Map<number, number> = new Map();
  /**
   * The latest time on any package this client has written or seen. Each package
   * it writes is stamped later than this, so the room has one order that every
   * client can rebuild, whatever their own clocks say and whichever client's
   * packages Yjs happens to deliver first.
   */
  private clock = 0;
  /** The whole-slate replacement this slate was last built on, if any. */
  private baseline: Stamp | null = null;
  /** The version put back that this slate is built on, if any. */
  private restored?: Restored;
  /** Packages from the room still being applied, one after the other. */
  private applying: Promise<void> | null = null;
  /** Whether this client has the room: its first exchange with the relay is done. */
  private synced = false;
  /** This slate is the stored one, just opened: the first exchange with the relay is still to come. */
  private joining = false;
  /** The newest trade the host has told of, per note (see settleTrades). */
  private trades = new Map<string, NoteTrade>();
  /**
   * What each traded note is while the room has not been told of its trade: its v1 options, or
   * null for no note. From the stored slate for trades it already held when loaded, else from the
   * trade itself.
   */
  private tradeTruth = new Map<string, Record<string, any> | null>();
  /** The workshop revision every trade this screen draws is settled through (see settleTrades). */
  private tradesThrough = 0;
  /** The lines a card's trade to a note joined it with, by note id (see NoteTrade.lines). */
  private tradeLines = new Map<string, Record<string, any>[]>();
  private tradeFixTimer: ReturnType<typeof setTimeout> | null = null;
  /** Notes with a trade of this person's own on its way to the server: left as this screen has them. */
  private ownTrades = new Map<string, number>();
  /**
   * Traded notes this screen drew from the server's record (the publication's trade, or the stored
   * slate it loaded), not from the room: the room's half of that trade, when it arrives, is drawn
   * over them (it holds what the trader did to the note before its answer came back).
   */
  private fromRecord = new Set<string>();
  /**
   * The latest add or remove of each line (by its id) that this screen has made or
   * applied. A line keeps its id when one of its ends moves, and a move is its remove
   * and its add again: when two people move the same line's end at once, the later
   * move (in the room's order) wins on every screen, and an earlier one arriving after
   * it is not applied (see staleLineChange).
   */
  private lineStamps = new Map<string, Stamp>();
  /** When this client last handed its host a change to the document (see noteHostChange). */
  private hostChangeAt = 0;
  /** Connection/user payload returned by the host's onInitCollaboration */
  public userBaseData?: Record<string, any>;
  /** The relay credentials in hand (see RoomToken). */
  private credentials: RelayCredentials = relayCredentials(undefined);
  /** The role the relay grants this screen: a read role writes nothing to the room. */
  private role: RelayRole = "write";
  private renewTimer: ReturnType<typeof setTimeout> | null = null;
  /** A renewal (and the reconnect after it) is on its way. */
  private renewing: Promise<void> | null = null;
  /** Counts asks for new credentials: an in-place renewal keeps its answer only if no newer ask went out. */
  private renewAsk = 0;
  /** Refusals since this screen last synced with the room. */
  private authFailures = 0;
  /** The relay will not have this screen (no access, or refused again and again). */
  private relayGaveUp = false;
  /**
   * A planned renewal put a newer token in the provider's params while the open socket
   * still runs on the older one. The relay ends that socket with 4401 when the older
   * token runs out; the provider's own retry then sends the newer token, so that close
   * is no refusal.
   */
  private renewedInPlace = false;
  /**
   * Packages made before this page had the room, or while the role was read, with the room key each will carry (see send and
   * settleHeld). `was`: this person's history up to it, and so the slate as they had it (foldHeld takes what it needs).
   */
  private heldForRoom: { key: string; pkg: SlatePackage; was?: any[] }[] = [];
  /**
   * A room was asked for (init) and its first exchange with the relay is still to come: what this person changes is held,
   * drawn again on top of whatever the room brings, and written to it then (heldEdits.ts).
   */
  private holding = false;
  // The room's own methods (collabRoom.ts: joining it, writing to it, what it sends back, renewing the relay's token)
  // are put on this class by collabRoomLink.ts: at once in the main entry, when init() first runs in slateboxjs/canvas.
  // None of them runs before a room is joined.
  private declare joinRoom: RoomMethods["joinRoom"];
  private declare writeToRoom: RoomMethods["writeToRoom"];
  // (heldEdits.ts: put on this page's Collab as it joins)
  private foldHeld?: () => RoomEntry[];
  private declare renewInPlace: RoomMethods["renewInPlace"];

  constructor(slate: Slate, options: CollabOptions = {}) {
    this.slate = slate;
    this.options = {
      wsUrl: "ws://localhost:1234",
      roomName: "default-slate",
      userName: "", // empty = no label rendered (see renderCursor); hosts pass real names via onInitCollaboration
      userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
      ...options,
    };
  }

  private _relayRefusedSaid = false;

  /**
   * Initialize collaboration.
   * Requires yjs and y-websocket to be installed.
   */
  public async init(opts?: Partial<CollabOptions>): Promise<void> {
    if (opts) {
      Object.assign(this.options, opts);
    }
    this.holding = true;

    // The room's code (collabRoom.ts): part of this module in the main entry, its own chunk in slateboxjs/canvas.
    const ready = roomReady(Collab);
    if (ready) {
      try {
        await ready;
      } catch (error) {
        console.error("COLLAB_DEBUG: not started:", error);
        return this.disconnect();
      }
    }
    return this.joinRoom();
  }

  /**
   * Execute collab packages locally (from Invoker).
   */
  public invoke(packages: SlatePackage | SlatePackage[]): void {
    const pkgs = Array.isArray(packages) ? packages : [packages];

    for (const pkg of pkgs) {
      // A package wholly about a governed note changes nothing here, so it is not
      // an undo step either.
      if ((this.slate as any).screenGovernedPackage?.(pkg.type, pkg.data) === null) continue;
      this.exe(pkg);
      // Host-owned panes use invoke() to apply locally and send() to sync/save.
      // Unlike engine-originated mutations, that path never called
      // Slate.broadcast(), so it silently skipped undo history. Remote Yjs
      // packages call exe() directly and therefore do not create local history.
      this.slate.recordUndoFor?.(pkg.type);
    }
  }

  /**
   * Send collab packages to remote peers.
   *
   * v1 contract: every send() surfaced back to the host through
   * `onSlateChanged` (the yjs local-echo drove the app's save flow), so
   * emit for each package after transmitting — the host's persistence
   * depends on it even when no collab server is connected.
   */
  public send(packages: SlatePackage | SlatePackage[]): void {
    // Nothing about a governed note is sent or handed to the host's save path, even
    // when a host pane sends the package itself instead of going through
    // Slate.broadcast. (On a slate with no drag policy this returns every package as it is.)
    const pkgs = (Array.isArray(packages) ? packages : [packages]).flatMap((pkg) => {
      const data = (this.slate as any).screenGovernedPackage?.(pkg.type, pkg.data);
      if (data === null) return [];
      const sent = data === undefined || data === pkg.data ? pkg : { ...pkg, data };
      // A z-order change goes out as the list order it left (see storeNodeOrder).
      if (Z_ORDER_PACKAGES.has(sent.type) && !Array.isArray(sent.data?.order)) {
        const order = ((this.slate as any).nodes?.allNodes || []).map((node: any) => node.id ?? node.options?.id);
        return [{ ...sent, data: { ...sent.data, order } }];
      }
      return [sent];
    });

    // Not in the room yet: it is only ever told of what is held here, and its copy of the slate would take away the rest.
    // (An undo is a whole slate: it goes out at once where it can, and takes back what is held. See foldHeld.)
    // A read role writes nothing to the room either. A visitor who has just pressed Join to edit may already
    // add a note (a phone's Add sheet) before the write token lands: the package reaches the host's save
    // but not the room, so the people watching would never see it live. It is held too, with the key it will
    // carry, and written to the room once the role turns write (see settleHeld).
    for (const pkg of pkgs) {
      const held = this.heldForRoom, key = roomKey(pkg);
      if (this.collabMap && this.canWriteRoom() && (!this.holding || pkg.type === REPLACED)) this.writeToRoom(pkg, key);
      else if (this.holding || (this.collabMap && held.length < MAX_HELD_FOR_ROOM)) {
        if (!(held.push({ key, pkg, was: (this.slate as any).undoRedo?.undoStack?.slice() }) % 50)) this.foldHeld?.();
      }
    }

    for (const pkg of pkgs) {
      (this.slate as any).emitSlateChange?.(pkg.type, pkg.data);
    }
  }

  /** Run a batch now if nothing from the room is still being applied, else after it. */
  private run(task: () => Promise<void> | void): void {
    const start = () => {
      try {
        return task();
      } catch (error) {
        console.warn("COLLAB_DEBUG: not applied:", error);
      }
    };
    const work = this.applying ? this.applying.then(start) : start();
    if (!work) return;
    const guarded: Promise<void> = work
      .catch((error: unknown) => console.warn("COLLAB_DEBUG: not applied:", error))
      .then(() => {
        if (this.applying === guarded) this.applying = null;
      });
    this.applying = guarded;
  }

  /** Resolves when every package received from the room so far has been applied. */
  public whenApplied(): Promise<void> {
    return this.applying ?? Promise.resolve();
  }

  /** The slate just before packages from the room are applied, for the undo history (see afterRemote). */
  private beforeRemote(): unknown {
    try {
      return (this.slate as any)?.undoRedo?.beforeRemote?.() ?? null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Packages from the room have been applied. The person's undo history takes
   * them in, so a later undo of their own work does not also take away what
   * other people did, before or after that work (see UndoRedo.absorbRemote).
   */
  private afterRemote(before: unknown): void {
    try {
      (this.slate as any)?.undoRedo?.absorbRemote?.(before);
    } catch (error) {
      console.warn("COLLAB_DEBUG: not applied:", error);
    }
  }

  // ─── Trades the server decided ───────────────────────────────────

  /**
   * The host tells of the trades its server has stored (the newest per note) and the workshop
   * revision they are complete through. A trade not heard of before is drawn here at once (the
   * note leaves the canvas, or arrives as the server saved it), as a change from someone else;
   * and when the room has not been told of it (the page that made it went away first), this
   * client tells it a moment later, unless someone else has by then.
   */
  public settleTrades(trades: Record<string, NoteTrade> | null | undefined, through?: number): void {
    this.absorbLoadedTrades();
    this.learnTrades(trades, through, false);
  }

  /** The workshop revision this screen has every trade drawn through: what its drawing save holds. */
  public tradesSettledThrough(): number {
    this.absorbLoadedTrades();
    return this.tradesThrough;
  }

  /**
   * This person's own copy of a traded note was taken away (someone else made the same trade
   * first): the note is drawn again as the server has it, when the server's trade says it is one.
   */
  public keepTrade(id: string): void {
    if (!this.tradeTruth.has(id)) return;
    this.run(async () => {
      await this.enforceTrade(id);
    });
  }

  /**
   * The page that made a trade heard the server took it: the room is told now. Returns false when
   * the host has told of no trade of this note, so the caller sends its packages as before.
   */
  public tellRoomOfTrade(id: string): boolean {
    this.absorbLoadedTrades();
    if (!this.trades.has(id)) return false;
    if (this.staleTrade(id)) this.writeTrades([id]);
    return true;
  }

  /**
   * A trade of this person's own, of note `id`, is on its way to the server until `answered`
   * settles. Until then this screen's copy of the note is the newest there is: an older trade the
   * server tells of meanwhile is not drawn over it, and the room is not told from it.
   */
  public holdTrade(id: string, answered: Promise<unknown>): void {
    this.ownTrades.set(id, (this.ownTrades.get(id) ?? 0) + 1);
    const done = () => {
      const left = (this.ownTrades.get(id) ?? 1) - 1;
      if (left > 0) this.ownTrades.set(id, left);
      else this.ownTrades.delete(id);
      this.scheduleTradeFix();
    };
    answered.then(done, done);
  }

  /**
   * The slate handed its host a change (onSlateChanged), which the host saves. A whole-slate
   * replacement from someone else that this client rebuilds from soon after was not in that save:
   * the host is then handed the slate again, as rebuilt (see rebuildFrom).
   */
  public noteHostChange(type: string): void {
    if (!VIEW_ONLY.has(type)) this.hostChangeAt = Date.now();
  }

  /**
   * The trades the loaded document records (options.collabTrades), once it is drawn: what that
   * document holds of each traded note is what the note is until the room is told.
   */
  private absorbLoadedTrades(loadedNow = false): void {
    const options = this.slate?.options as any;
    const loaded: NoteTrades | undefined = options?.collabTrades;
    if (!loaded || typeof loaded !== "object") return;
    // Not while the document is still being loaded: its notes are not all there yet.
    if (!loadedNow && (this.slate as any).isLoading?.()) return;
    delete options.collabTrades;
    this.learnTrades(loaded.trades, loaded.through, true);
  }

  private learnTrades(trades: Record<string, NoteTrade> | null | undefined, through: number | undefined, loaded: boolean): void {
    if (typeof through === "number" && through > this.tradesThrough) this.tradesThrough = through;
    if (!trades || typeof trades !== "object") return;
    const fresh: string[] = [];
    for (const [key, trade] of Object.entries(trades)) {
      if (!trade || typeof trade.r !== "number" || (trade.as !== "card" && trade.as !== "note")) continue;
      const id = typeof trade.id === "string" && trade.id ? trade.id : key;
      const known = this.trades.get(id);
      if (known && known.r >= trade.r) continue;
      this.trades.set(id, trade);
      this.tradeLines.set(id, trade.as === "note" && Array.isArray(trade.lines) ? trade.lines.filter((line) => line && typeof line.id === "string") : []);
      if (loaded) {
        const here = this.slate?.nodes?.one?.(id);
        this.tradeTruth.set(id, here ? v2NodeToV1(here.options) : null);
        if (here) this.fromRecord.add(id);
      } else {
        const options = trade.as === "note" ? trade.note?.options : null;
        this.tradeTruth.set(id, options ? { ...options, id } : null);
        fresh.push(id);
      }
    }
    if (fresh.length) {
      this.run(() => {
        const before = this.beforeRemote();
        return Promise.all(fresh.map((id) => this.enforceTrade(id))).then(() => this.afterRemote(before));
      });
    }
    this.scheduleTradeFix();
  }

  /** The newest trade of `id` the host told of is later than the one the room was told of. */
  private staleTrade(id: string): boolean {
    const trade = this.trades.get(id);
    if (!trade || !this.collabMap) return false;
    const told = this.collabMap.get(tradeKey(id));
    const r = told?.type === TRADED && typeof told.data?.r === "number" ? told.data.r : 0;
    return r < trade.r;
  }

  private staleTradesIn(pkg: SlatePackage): string[] {
    this.absorbLoadedTrades();
    if (!this.trades.size || pkg?.type === TRADED || pkg?.type === REPLACED) return [];
    const out: string[] = [];
    for (const id of this.trades.keys()) {
      if (withoutNote(pkg, id) !== pkg && this.staleTrade(id)) out.push(id);
    }
    return out;
  }

  /** The package less what it says about notes whose trade the room has not been told of. */
  private screenTraded(pkg: SlatePackage): SlatePackage | null {
    this.absorbLoadedTrades();
    if (!this.trades.size || !pkg) return pkg;
    let out: SlatePackage | null = pkg;
    for (const id of this.trades.keys()) {
      if (!out) break;
      const next = withoutNote(out, id);
      if (next !== out && this.staleTrade(id)) out = next;
    }
    return out;
  }

  /**
   * A package from the room. The room's half of a trade (an arrival marked `traded`) is the note as
   * the trader had it when the room was told: a screen that drew the note from the server's record
   * (which holds it as the play saved it) takes the half's copy instead, so a move or an edit the
   * trader made before its answer came back is not lost there. Anything else is applied as it is.
   */
  private applyRoomPackage(pkg: SlatePackage): Promise<unknown> | void {
    const data: any = pkg.data;
    if (pkg.type === "onNodeAdded" && typeof data?.traded === "number" && typeof data.id === "string") {
      const id: string = data.id;
      const replace = this.fromRecord.has(id) && !this.ownTrades.has(id) && !!this.slate?.nodes?.one?.(id);
      this.fromRecord.delete(id);
      if (replace) {
        const removed = this.handleRemotePackage({ type: "onNodeDeleted", data: { id, isComment: false } } as SlatePackage);
        if (removed) return removed.then(() => this.handleRemotePackage(pkg));
      }
    } else if (pkg.type === "onNodeDeleted" && typeof data?.traded === "number" && typeof data.id === "string") {
      this.fromRecord.delete(data.id);
    }
    return this.handleRemotePackage(pkg);
  }

  /**
   * Take off every note the room's trade records say became a card, unless a newer trade of it is
   * known here, or its trade is on its way (`skip`, and this person's own). A whole-slate
   * replacement is drawn from someone's undo history, which can be older than the trade: the room
   * never brings back a note the server's trade record says is a card.
   */
  private async dropRoomCards(skip: Set<string>): Promise<void> {
    if (!this.collabMap || !this.slate) return;
    const cards: string[] = [];
    this.collabMap.forEach((pkg: SlatePackage) => {
      if (pkg?.type !== TRADED) return;
      const { trade: id, r } = (pkg.data ?? {}) as { trade?: unknown; r?: unknown };
      if (typeof id !== "string" || typeof r !== "number" || skip.has(id) || this.ownTrades.has(id)) return;
      const known = this.trades.get(id);
      if (known && known.r > r) return; // a newer trade is drawn its own way (see enforceStaleTrades)
      // Records written before they said which way the trade went: as the host told of it.
      const as = (pkg.data as any).as ?? (known?.r === r ? known.as : undefined);
      if (as === "card" && this.slate.nodes?.one?.(id)) cards.push(id);
    });
    for (const id of cards) {
      try {
        await this.handleRemotePackage({ type: "onNodeDeleted", data: { id, isComment: false } } as SlatePackage);
      } catch (error) {
        console.warn("COLLAB_DEBUG: not drawn:", error);
      }
    }
  }

  /** Draw note `id` as its trade says, when it is not: take it off, or put it on. */
  private enforceTrade(id: string): Promise<unknown> | void {
    if (!this.slate || !this.tradeTruth.has(id) || this.ownTrades.has(id)) return;
    const truth = this.tradeTruth.get(id);
    const here = this.slate.nodes?.one?.(id);
    try {
      if (truth === null && here) return this.handleRemotePackage({ type: "onNodeDeleted", data: { id, isComment: false } } as SlatePackage);
      if (truth && !here) {
        this.fromRecord.add(id);
        const added = this.handleRemotePackage({ type: "onNodeAdded", data: { id, nodeOptions: [{ ...truth, id }] } } as SlatePackage);
        // Then the lines it was joined with as a card, as the server saved them with the trade.
        const join = () => this.joinTradeLines(id);
        return added ? added.then(join) : join();
      }
    } catch (error) {
      console.warn("COLLAB_DEBUG: not drawn:", error);
    }
  }

  /** Draw the lines the server's record of a trade to a note joined it with (those both of whose notes are here). */
  private joinTradeLines(id: string): Promise<unknown> | void {
    const waits: Promise<unknown>[] = [];
    for (const line of this.tradeLines.get(id) ?? []) {
      try {
        const done = this.handleRemotePackage({ type: "addRelationship", data: { ...line } } as SlatePackage);
        if (done) waits.push(done);
      } catch (error) {
        console.warn("COLLAB_DEBUG: not drawn:", error);
      }
    }
    if (waits.length) return Promise.all(waits);
  }

  private async enforceStaleTrades(): Promise<void> {
    for (const id of this.trades.keys()) {
      if (this.staleTrade(id)) await this.enforceTrade(id);
    }
  }

  /**
   * Some trade the room has not been told of: tell it in a moment (a second or two, so the page
   * that made the trade, or another screen, usually does first). Only once this client has the
   * room: before that it cannot know what the room was told.
   */
  private scheduleTradeFix(): void {
    if (this.tradeFixTimer || !this.synced || !this.collabMap || !this.trades.size) return;
    if (![...this.trades.keys()].some((id) => this.staleTrade(id) && !this.ownTrades.has(id))) return;
    this.tradeFixTimer = setTimeout(() => {
      this.tradeFixTimer = null;
      if (!this.synced || !this.collabMap) return;
      this.run(async () => {
        await this.enforceStaleTrades();
        const stale = [...this.trades.keys()].filter((id) => this.staleTrade(id) && !this.ownTrades.has(id));
        if (stale.length) this.writeTrades(stale);
      });
    }, 1000 + Math.floor(Math.random() * 1000));
  }

  /**
   * Tell the room of the trades of these notes, in one step: every package about each note goes,
   * then the note as this screen draws it (its arrival, or its removal), then the record that the
   * room has been told. A client that joins after replays the note from there on.
   */
  private writeTrades(ids: string[]): void {
    if (!this.collabMap || !this.synced || !ids.length) return;
    const write = () => {
      for (const id of ids) {
        const trade = this.trades.get(id);
        if (!trade) continue;
        for (const [key, pkg] of [...this.collabMap] as [string, SlatePackage][]) {
          const rest = key === tradeKey(id) ? pkg : withoutNote(pkg, id);
          if (!rest) this.collabMap.delete(key);
          else if (rest !== pkg) this.collabMap.set(key, rest);
        }
        // A note that became a card is not there, whatever this screen draws (staging-2 F4: a
        // rebuild had drawn it back on the trader's own screen). A card that became a note is the
        // note as this screen draws it (moves made before the answer), else as the server saved it.
        const here = trade.as === "card" ? null : this.slate?.nodes?.one?.(id);
        const truth = trade.as === "card" ? null : this.tradeTruth.get(id);
        const options = here ? v2NodeToV1(here.options) : truth;
        // `traded`: this is the room's half of trade r (see applyRoomPackage).
        const half: SlatePackage = options
          ? ({ type: "onNodeAdded", data: { id, nodeOptions: { ...options, id }, traded: trade.r } } as SlatePackage)
          : ({ type: "onNodeDeleted", data: { id, isComment: false, traded: trade.r } } as SlatePackage);
        this.fromRecord.delete(id);
        this.collabMap.set(roomKey(half), { ...half, clientID: this.clientID, timestamp: this.tick() });
        // A note's lines follow it into the room, so a client that joins replays them after the note.
        if (options) {
          for (const line of this.tradeLines.get(id) ?? []) {
            const join = { type: "addRelationship", data: { ...line }, clientID: this.clientID, timestamp: this.tick() } as SlatePackage;
            this.collabMap.set(roomKey(join), join);
          }
        }
        this.collabMap.set(tradeKey(id), {
          type: TRADED, data: { trade: id, r: trade.r, as: trade.as }, clientID: this.clientID, timestamp: this.tick(),
        });
      }
    };
    try {
      if (this.doc) this.doc.transact(write);
      else write();
    } catch (error) {
      console.warn("COLLAB_DEBUG: not sent:", error);
    }
  }

  /** Stamp for a package this client is about to write: later than all it has seen. */
  private tick(): number {
    this.knownBaseline(); // the loaded document's replacement counts as seen
    this.clock = Math.max(Date.now(), this.clock + 1);
    return this.clock;
  }

  /**
   * What this page writes next is later than this. For a host too: a stored slate that says how far its room had gone
   * (roomTime below) says it here once it is loaded, since the relay may have dropped the room meanwhile.
   */
  public sawTime(timestamp: unknown): void {
    if (typeof timestamp === "number" && timestamp > this.clock) this.clock = timestamp;
  }

  /**
   * The replacement this slate is built on: the one this client last applied or
   * wrote, or the one the loaded document says it already holds, whichever is
   * later. A document stored after an undo carries that undo's stamp, so the
   * client that loads it keeps the stored document and applies only what the
   * room holds beside the replacement, instead of rebuilding the slate from the
   * room's copy.
   */
  private knownBaseline(): Stamp | null {
    const marker = (this.slate?.options as any)?.collabBaseline;
    const fromDocument: Stamp | null =
      marker && typeof marker.t === "number" && marker.id === (this.slate.options as any).id
        ? { t: marker.t, c: typeof marker.c === "number" ? marker.c : 0, k: marker.k }
        : null;
    // Whatever this client writes next is later than the replacement its document holds.
    if (fromDocument) {
      this.sawTime(fromDocument.t);
      this.takeRestored(marker);
    }
    if (!this.baseline) return fromDocument;
    if (!fromDocument) return this.baseline;
    return compareStamps(fromDocument, this.baseline) > 0 ? fromDocument : this.baseline;
  }

  /**
   * The host loaded a document into this slate (loadJSON). If the slate already
   * holds a later replacement than that document says it does (an older version
   * put back by the host), the slate keeps saying so: the next stored document
   * must not send the clients that load it back to the room's copy.
   */
  public documentLoaded(): void {
    if (this.baseline && this.knownBaseline() === this.baseline) this.adoptBaseline(this.baseline);
    // The trades the document records, and what it holds of each traded note.
    this.absorbLoadedTrades(true);
  }

  /** This slate is built on a version put back, by its document or by someone's replacement of a slate that was. */
  private takeRestored(marker?: Partial<Restored & Stamp> | null): void {
    const { seen, k, t, all = k?.startsWith?.(RESTORED) ? t : 0 } = marker ?? {};
    this.sawTime(seen);
    if (all! > (this.restored?.all ?? 0)) this.restored = { all: all!, ...(seen !== undefined && { seen }) };
  }

  /**
   * How far the room goes, in its own stamps: the latest of what this page has had from it and sent to it. The host says
   * it in every save, so that it knows, when it puts an earlier version back, what the room held before. Undefined until
   * this page has the room.
   */
  public roomTime(): number | undefined {
    if (!this.collabMap || this.joining) return undefined;
    let last = 0;
    // (what it could not send yet is not in the room)
    this.collabMap.forEach(({ timestamp, away, clientID }: any) => {
      if (timestamp > last && (this.synced || !away || clientID !== this.clientID)) last = timestamp;
    });
    return last;
  }

  private adoptBaseline(stamp: Stamp): void {
    this.knownBaseline(); // (the document's marker is about to be written over)
    this.baseline = stamp;
    this.sawTime(stamp.t);
    const options = this.slate?.options as any;
    if (options) options.collabBaseline = { id: options.id, ...stamp, ...this.restored };
  }

  /**
   * Execute a single collab package using the Invoker.
   */
  public exe(pkg: SlatePackage): Promise<unknown> | void {
    const invoker = this.slate.invoker;
    if (!invoker) {
      console.warn("COLLAB_DEBUG: no invoker");
      return;
    }
    let pending: Promise<unknown> | undefined;

    const methodName = pkg.type;

    // A package aimed at a governed note is dropped (or trimmed to the notes it
    // may touch): only the host that owns such a note changes it.
    const screened = (this.slate as any).screenGovernedPackage?.(pkg.type, pkg.data);
    if (screened === null) return;
    if (screened !== undefined && screened !== pkg.data) pkg = { ...pkg, data: screened };

    if (typeof (invoker as any)[methodName] === "function") {
      // Applying a remote package must not re-emit onSlateChanged (echo)
      this.slate.beginRemoteApply?.();
      try {
        const result = (invoker as any)[methodName](pkg);
        if (result && typeof result.then === "function") {
          // A package that takes time (a whole-slate replacement): the caller
          // waits for it before applying the next one.
          pending = (result as Promise<unknown>).catch((error: unknown) =>
            console.warn("COLLAB_DEBUG: failed:", methodName, error)
          );
        }
      } finally {
        this.slate.endRemoteApply?.();
      }
    } else {
      console.warn("COLLAB_DEBUG: Unknown type:", methodName);
    }

    // Trigger collab event
    this.slate.options.events?.onCollaboration?.(pkg);
    return pending;
  }

  /**
   * Update local cursor position and broadcast to peers.
   */
  /**
   * Merge additional data into this client's awareness "user" state
   * (v1 parity: `collab.updateUserData(data)`), e.g. custom status the
   * host app broadcasts to other collaborators.
   */
  public updateUserData(data: Record<string, any>): void {
    if (!this.awareness) return;
    const current = this.awareness.getLocalState()?.user || {};
    this.awareness.setLocalStateField("user", { ...current, ...data });
  }

  public updateCursor(x: number, y: number): void {
    if (!this.awareness) return;

    this.awareness.setLocalStateField("cursor", {
      x,
      y,
      zoom: this.slate.getZoom?.() || 1,
    });
  }

  /**
   * Render a remote cursor on the canvas, reusing its group across updates so
   * frequent cursor moves don't thrash the DOM.
   */
  public renderCursor(user: CollabUser): void {
    if (!user.cursor || !this.slate.canvas) return;

    let g = this.cursorElements.get(user.clientID);
    if (!g?.node?.parentNode) {
      g = this.slate.canvas.group();

      // Arrow pointer in the collaborator's color with a white outline.
      g.polygon("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5")
        .fill(user.color)
        .stroke({ color: "#fff", width: 1.2 })
        .attr("stroke-linejoin", "round");

      // Name label: white rounded-rect background with the name in the user's
      // color on top (matches the pre-regression presence style). Peers
      // WITHOUT a real name render the arrow only — a nameless "Anonymous"
      // tag read as a stuck ghost user (F1, Nov 16).
      const name = user.userName === "Anonymous" ? "" : user.userName;
      if (name) {
      const label = g.group();
      const txt = label
        .text(name)
        .font({ size: 12, family: "Roboto, Helvetica, Arial, sans-serif" })
        .fill(user.color);
      let [tw, th] = [60, 16];
      try {
        const bb = txt.bbox();
        if (bb?.width) [tw, th] = [bb.width, bb.height];
      } catch {
        /* bbox unavailable — use fallback size */
      }
      const padX = 8;
      const padY = 4;
      const rect = label
        .rect(tw + padX * 2, th + padY * 2)
        .radius(6)
        .fill("#fff")
        .stroke({ color: user.color, width: 1 });
      rect.back(); // behind the text
      txt.move(padX, padY);
      // Offset the label from the pointer tip
      label.transform({ translateX: 16, translateY: 6 });
      } // if (name)

      g.attr("pointer-events", "none");
      this.cursorElements.set(user.clientID, g);
    }
    // Position in world space (the group lives in the canvas viewBox), so it
    // lands at the right spot regardless of each viewer's pan/zoom.
    g.transform({ translateX: user.cursor.x, translateY: user.cursor.y });
  }

  /**
   * Get all connected collaboration users.
   */
  public getCollabUsers(): CollabUser[] {
    if (!this.awareness) return [];

    const users: CollabUser[] = [];
    // Each field of a peer's state counts only as its own kind.
    const text = (value: unknown) => (typeof value === "string" ? value : "");

    this.awareness.getStates().forEach(({ user, cursor }: any, clientID: number) => {
      if (clientID === this.clientID) return; // Skip self

      users.push({
        clientID,
        userName: text(user?.name),
        // (the page writes it into its own styles: one plain color, or gray)
        color: /^#?\w+$/.exec(text(user?.color))?.[0] ?? "#999",
        key: text(user?.key) || undefined,
        cursor: Number.isFinite(cursor?.x) && Number.isFinite(cursor?.y) ? cursor : undefined,
        view: ["2d", "3d"].includes(user?.view) ? user.view : undefined,
        drag: Array.isArray(user?.drag?.ids) ? user.drag : undefined,
      });
    });

    return users;
  }

  /**
   * Disconnect from collaboration.
   */
  public disconnect(): void {
    // Stop broadcasting local pointer + remove all rendered cursors
    this._cursorTrackingNode?.removeEventListener("pointermove", this._cursorMoveHandler);
    this._cursorMoveHandler = null;
    this._cursorTrackingNode = null;
    if (this._cursorSweepTimer) {
      clearInterval(this._cursorSweepTimer);
      this._cursorSweepTimer = null;
    }
    for (const [, element] of this.cursorElements) {
      element.remove();
    }
    this.cursorElements.clear();

    this.clearRenewTimer();
    this.renewing = null;
    if (this.provider) {
      // Let go of it first: the close it emits is this screen leaving, not a drop to renew after.
      const provider = this.provider;
      this.provider = null;
      provider.disconnect();
    }
    this.doc?.destroy();
    this.doc = null;
    this.collabMap = null;
    this.heldForRoom = [];
    this.holding = false;
    this.awareness = null;
    this.isConnected = false;
    this.synced = false;
    // whoever joins again meets what the room holds as they come in, as the first time (applyRemoteChanges)
    (this as any).joined = false;
    clearTimeout(this.tradeFixTimer ?? undefined);
    this.tradeFixTimer = null;
    this.applying = null;
    debugLog("COLLAB_DEBUG: Disconnected");
  }

  /** Check if collaboration is connected */
  public isCollabConnected(): boolean {
    return this.isConnected;
  }

  /** Destroy the collab instance, disconnecting and cleaning up all resources */
  public destroy(): void {
    this.disconnect();
    (this as any).slate = null;
    this.options = {} as CollabOptions;
  }

  /** Get client ID */
  public getClientID(): number {
    return this.clientID;
  }

  // ─── Relay credentials ───────────────────────────────────────────

  /** The role the relay grants this screen ('write' with legacy credentials). */
  public getRole(): RelayRole {
    return this.role;
  }

  /** True when the relay lets this screen only watch: no local edit is made or sent. */
  public isReadOnlyRole(): boolean {
    return this.role === "read";
  }

  private canWriteRoom(): boolean {
    return this.role === "write";
  }

  private clearRenewTimer(): void {
    clearTimeout(this.renewTimer ?? undefined);
    this.renewTimer = null;
  }

  /**
   * This person's access to the slate changed while it is open (a visitor joined a board on its edit link,
   * the owner made their link an edit link): ask the host for a token now rather than when this one runs
   * out. A new role opens a new socket, so a screen that only watched writes from then on (and one that
   * may no longer write stops); no answer means no access, and the screen leaves the room.
   */
  public async accessChanged(): Promise<void> {
    // A renewal already on its way may have been asked before the change (a visitor's join logs them in
    // after it went out): let it land, then ask again, so the answer this screen keeps is the newer one.
    const pending = this.renewing;
    if (pending) await pending.catch(() => {});
    // No room joined, so no token to renew (the room's code may not even be here yet: slateboxjs/canvas).
    if (!this.provider) return;
    return this.renewInPlace("access-changed");
  }

  // ─── Private ─────────────────────────────────────────────────────

  private handleRemotePackage(pkg: SlatePackage): Promise<unknown> | void {
    // Execute the package locally
    const pending = this.exe(pkg);

    // Notify via callback
    this.options.onReceive?.(pkg);
    return pending;
  }
}

roomNow(Collab);
