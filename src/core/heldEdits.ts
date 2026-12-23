/**
 * heldEdits.ts: what a person changes while their page does not have the room yet, or may only read it.
 *
 * A slate can be edited as soon as it is drawn. The room is there a moment later, on a slow connection much later, and it
 * often holds a whole slate (someone's undo, or access given back) that the page is drawn from again. Collab.send keeps
 * those changes (heldForRoom), and here they go back on top of what the room brings, and into the room, once.
 *
 * The other side of the same: a note whose page closed before it had the room is in the store, and the room never heard of
 * it. Whoever opens the slate next must not lose it to a whole slate in the room that was written without it (nameGone,
 * keepUnknown).
 *
 * These are methods of a page's Collab, put on it as the room is joined (collabRoom.joinRoom).
 */
import type { SlatePackage } from "./SlatePackage";
import { byStamp, restoredAt } from "./collabRoom";
import { REPLACED, TRADED, VIEW_ONLY, withoutNote, Z_ORDER_PACKAGES, type RoomEntry } from "./collabShared";

/** Of these, a later one about the same notes says all that an earlier one did. */
const LAST_COUNTS = new Set(["onNodesMove", "onNodeTextChanged", "onNodeResized", "onNodeRotated"]);

/** The options of the note an onNodeAdded adds. */
const added = (data: any): any => [data.nodeOptions].flat()[0] ?? {};
/** The lines of a slate's notes that start or end at `id`. */
const linesOf = (nodes: any[], id: string): any[] => nodes.flatMap((note) => note.relationships?.associations ?? []).filter((line) => line.parentId === id || line.childId === id);

/** A list of notes that are gone names at most this many, each by an id of ordinary length; one that would not is no list. */
const GONE_MAX = 2000;
const ordinary = (id: unknown): id is string => typeof id === "string" && id.length > 0 && id.length <= 128;
const isList = (list: unknown): list is unknown[] => Array.isArray(list) && list.length <= GONE_MAX;
/** What a whole slate in the room says is gone (nameGone). Whether that is all there is to say: `removedInFull`. */
const goneOf = (data: any): string[] => (isList(data?.removed) ? data.removed.filter(ordinary) : []);
const inFull = (data: any): boolean => data?.removedInFull === true && isList(data.removed);

export const heldMethods = {
  /**
   * The role in hand has settled after a renewal. Turned write: the packages held while it was read go to the
   * room in the order they were made, each under the key it was given when held, and a key the room already
   * has is not written again (a second settle, or a flush racing a reconnect, writes nothing twice). The
   * host's save already has them, and a note the room adds that a screen already has is not drawn twice.
   * `dropIfRead`: the answer to a join (accessChanged) came back without write, so what was held is let go.
   * A renewal before the room's first answer writes nothing: what the room holds is not known, nor judged, yet (layHeld).
   */
  settleHeld(this: any, dropIfRead = false): void {
    if (this.canWriteRoom() && this.collabMap) {
      if (this.holding) return;
      const held = this.foldHeld();
      this.letGoOfHeld();
      for (const { key, pkg } of held) {
        if (this.collabMap.has(key)) continue;
        this.writeToRoom(pkg, key);
      }
      return;
    }
    if (dropIfRead || !this.collabMap) this.letGoOfHeld();
  },

  /** What came with the room's first answer is drawn, with what was held on top: the room is told of that now. */
  roomIsHere(this: any): void {
    this.holding = false;
    this.settleHeld(); // (to read only: it waits for the right to write)
  },

  /** Nothing waits for the room any more. */
  letGoOfHeld(this: any): void {
    this.heldForRoom = [];
    this.had = undefined;
  },

  /**
   * What is held, less what later held changes made of no use: the earlier of two values of the same thing, whatever was
   * done to a note deleted since, and all of it once an undo or redo before the room was there put back the whole slate
   * (that one stays between this page and its host, as the page was before it had the room). So a page that waits long for
   * its room holds about as much as it changed, not every step on the way.
   *
   * What this person had seen is kept of them all (`had`): of each note whose words they changed, or which they deleted, every
   * words it had in their history, and their own; and a deleted note as it was.
   */
  foldHeld(this: any): RoomEntry[] {
    for (const one of this.heldForRoom as (RoomEntry & { was?: any[] })[]) {
      const { was, pkg: { type } } = one, data: any = one.pkg.data ?? {};
      delete one.was;
      if (!was || !["onNodeTextChanged", "onNodeAdded", "onNodeDeleted"].includes(type)) continue;
      const id = data.id ?? added(data).id;
      const map: Map<string, { words: Set<string>; note?: any; lines?: any[] }> = (this.had ??= new Map());
      const had = map.get(id) ?? { words: new Set() };
      map.set(id, had);
      had.words.add((type === "onNodeAdded" ? added(data) : data).text);
      for (const record of was) {
        const nodes: any[] = record.nodes ?? [], note = nodes.find(({ options }) => options.id === id);
        if (note) {
          had.words.add(note.options.text ?? "");
          if (type === "onNodeDeleted") Object.assign(had, { note, lines: linesOf(nodes, data.id) });
        }
      }
    }
    const last = new Map<string, RoomEntry>();
    const add = (name: string, one: RoomEntry) => {
      last.delete(name);
      last.set(name, one);
    };
    for (const one of this.heldForRoom as RoomEntry[]) {
      const { type } = one.pkg, data: any = one.pkg.data ?? {};
      if (type === REPLACED) last.clear();
      else if (type === "onNodeDeleted") {
        for (const [name, { key, pkg }] of last) {
          const rest = withoutNote(pkg, data.id);
          if (rest) last.set(name, { key, pkg: rest });
          else last.delete(name);
        }
        add(one.key, one);
      } else if (Z_ORDER_PACKAGES.has(type)) add("order", one);
      // (where this page looks is no change of the slate, and nobody follows a page that is not there yet)
      else if (!VIEW_ONLY.has(type) || /Me|Huddle/.test(type)) {
        const list = [data, data.nodes].find(Array.isArray);
        const about = list ? list.map((item: any) => item?.id) : data.id;
        add(LAST_COUNTS.has(type) ? JSON.stringify([type, about, Object.keys(list?.[0] ?? data).sort()]) : one.key, one);
      }
    }
    return (this.heldForRoom = [...last.values()]);
  },

  /**
   * The room's changes have just been drawn over what this person changed before the page had the room: theirs goes back on
   * top, for this page, its host and (settleHeld) everyone else. But not over a teammate:
   *
   * - a note someone deleted stays deleted;
   * - words someone else put on a note stay, also where this person deleted that note, unless this person had seen them. Told
   *   by the words, never by comparing two machines' clocks: they are what the note once said in this person's history
   *   (foldHeld), or the host knows this person had them before (events.onWordsSeen: after work offline the store is ahead of
   *   the room, whose words are then the old ones). With nothing to tell by, the room's words stay.
   *
   * Nothing is handed to the host again for what it already has, and no words of the room's are: a store that is ahead of the
   * room keeps its own until the next save, as for any page. It is told once when a teammate's deletion won.
   */
  async layHeld(this: any, rebuilt = false): Promise<void> {
    const nodes = this.slate?.nodes;
    if (!this.foldHeld().length || !nodes?.one) return;
    const gone = new Set<string>(), words = new Map<string, string | undefined>();
    const since = restoredAt(this.slate.options); // (what is from before it was not drawn: see applyRemoteChanges)
    const said: RoomEntry[] = [];
    // (here and below: an empty entry is passed over, as where the entries are drawn)
    this.collabMap.forEach((pkg: any, key: string) => {
      const { type, data, timestamp } = pkg ?? {};
      if ((timestamp ?? 0) < since) return;
      if (type === "onNodeDeleted") gone.add(data?.id);
      else if (type === REPLACED) for (const id of goneOf(data)) gone.add(id);
      else if (type === "onNodeAdded" || type === "onNodeTextChanged") said.push({ key, pkg });
    });
    // (a note that went and came back has its words with it: the later of the two counts)
    for (const { pkg: { type, data, clientID } } of said.sort(byStamp) as any[])
      for (const { id, text } of [type === "onNodeAdded" ? data?.nodeOptions : data].flat().filter(Boolean))
        if (typeof text === "string") words.set(id, clientID === this.clientID ? undefined : text);
    // A teammate's words on the note that this person never saw, if any. (Rebuilt: the page has the room's words, else its own.)
    const unseen = (id: string): string | undefined => {
      const now = words.has(id) || !rebuilt ? words.get(id) : nodes.one(id)?.options.text;
      const seen = now === undefined || this.had?.get(id)?.words.has(now) || this.slate.options.events?.onWordsSeen?.(id, now);
      return seen ? undefined : now;
    };
    const back: SlatePackage[] = [], stays = new Set<string>();
    let theirs = false;
    this.heldForRoom = (this.heldForRoom as RoomEntry[]).flatMap(({ key, pkg }) => {
      const { type } = pkg, data = pkg.data as any;
      if (type === "onNodeDeleted") {
        const text = unseen(data.id);
        if (text === undefined || (gone.has(data.id) && !nodes.one(data.id))) return [{ key, pkg }];
        stays.add(data.id);
        const { note, lines } = this.had?.get(data.id) ?? {};
        if (note && !nodes.one(data.id)) {
          const { textLines, ...options } = note.options;
          back.push({ type: "onNodeAdded", data: { id: data.id, nodeOptions: [{ ...options, text }] } });
          for (const line of lines) back.push({ type: "addRelationship", data: { ...line } });
        }
        return [];
      }
      let left: SlatePackage | null = pkg;
      for (const id of gone) if (left && !nodes.one(id)) left = withoutNote(left, id);
      if (left !== pkg) theirs = true;
      // (a note this person added, seen by a teammate in the store and written on since)
      const text = left && type === "onNodeAdded" ? unseen(added(data).id) : undefined;
      if (text !== undefined) {
        const { textLines, ...options } = added(data);
        left = { ...pkg, data: { ...data, nodeOptions: { ...options, text } } };
        back.push({ type: "onNodeTextChanged", data: { id: options.id, text } });
      }
      const said = left && type === "onNodeTextChanged" && data.text !== undefined ? unseen(data.id) : undefined;
      if (said !== undefined) {
        const { text, textLines, ...style } = data;
        back.push({ type, data: { id: data.id, text: said } });
        left = Object.keys(style).length > 1 ? { ...pkg, data: style } : null;
      }
      return left ? [{ key, pkg: left }] : [];
    }).filter(({ pkg: { type, data } }: any) => type !== "removeRelationship" || !(stays.has(data.parentId) || stays.has(data.childId))); // (its lines went with it)
    await this.drawHere([...back, ...(this.heldForRoom as RoomEntry[]).map((one) => one.pkg)]);
    if (theirs) this.slate?.emitSlateChange?.(REPLACED, { action: "superseded" });
  },

  /**
   * A whole slate about to go to the room, with the notes that are gone in `removed`: those the host says it takes away, every
   * note this page had in its history, this person took away before (onTakenAway) or the room says was deleted, and those the
   * whole slate before it named, that this one does not hold. It takes the place of the room's deletions, so nothing else would
   * tell a note someone took away from one its writer never had.
   *
   * `removedInFull` says the list is whole. It is not when the one before was not (an older page wrote it, or a host that names
   * one step only), it would be too long, an earlier version was put back and the host does not say what that takes away, or this
   * page has not heard the room yet. Whoever reads that does not guess (keepUnknown), and neither do the ones after it.
   */
  nameGone(this: any, data: any): any {
    if (typeof data?.snapshot !== "string") return data;
    const { undoStack = [], redoStack = [] } = this.slate.undoRedo ?? {}, says = Array.isArray(data.removed);
    const gone = new Set<unknown>([...(says ? data.removed : []), ...(this.slate.options.events?.onTakenAway?.() ?? [])]);
    let whole = !this.holding && (says || data.action !== "restored");
    for (const { nodes } of [...undoStack, ...redoStack]) for (const note of nodes ?? []) gone.add(note.options.id);
    this.collabMap.forEach((pkg: any) => {
      const { type, data: about, clientID } = pkg ?? {};
      if (type === "onNodeDeleted") gone.add(about?.id);
      // (added here in the step that takes it away: no record of the history has it)
      else if (type === "onNodeAdded" && clientID === this.clientID) for (const note of [about?.nodeOptions].flat()) gone.add(note?.id);
      else if (type === REPLACED) {
        for (const id of goneOf(about)) gone.add(id);
        whole &&= inFull(about);
      }
    });
    for (const note of JSON.parse(data.snapshot).nodes ?? []) gone.delete(note.options.id);
    gone.delete(undefined);
    const removed = [...gone];
    return isList(removed) && removed.every(ordinary) ? { ...data, removed, removedInFull: whole } : data;
  },

  /**
   * The slate has just been drawn from a whole slate in the room, as this page joins it. A note the server handed over a moment
   * ago, which that whole slate neither holds nor names as gone, and nobody deleted since, is one its writer never had: its page
   * closed before it had the room. It goes back with its lines, here and (settleHeld) to everyone else, under a name of its
   * own, so two pages that do this at once put it there once.
   *
   * Only as the host says what the server handed over (events.onStoredNotes): a copy kept on a device may be days old, and hold
   * what was deleted since. Without that, or without a whole list, it is as it was: the note goes.
   * So it does for who may only read: held until they may write, it could come back long after someone deleted it.
   */
  keepUnknown(this: any, before: any, data: any): void {
    const stored = this.holding && before && this.canWriteRoom() && inFull(data) && this.slate.options.events?.onStoredNotes?.();
    if (!stored) return;
    // (whether a card in play is a note is its trade's to say)
    const gone = new Set<unknown>([...goneOf(data), ...(data.held ?? []), ...this.trades.keys(), ...this.ownTrades.keys()]), { nodes } = this.slate;
    this.collabMap.forEach((pkg: any) => {
      const { type, data: about } = pkg ?? {};
      if (type === "onNodeDeleted") gone.add(about?.id);
      else if (type === TRADED) gone.add(about?.trade);
      else if (type === REPLACED) for (const id of goneOf(about)) gone.add(id);
      // (the room has it after all: as it says)
      else if (type === "onNodeAdded") for (const note of [about?.nodeOptions].flat()) gone.add(note?.id);
    });
    const from = new Set<string>(stored), back = new Set<string>(), keep: RoomEntry[] = [];
    for (const { options: { textLines, ...options } } of before.nodes) if (from.has(options.id) && !gone.has(options.id) && !nodes.one(options.id)) {
      back.add(options.id);
      keep.push({ key: "kept:" + options.id, pkg: { type: "onNodeAdded", data: { id: options.id, nodeOptions: [options] } } });
    }
    const there = (id: string) => back.has(id) || nodes.one(id);
    for (const { relationships } of before.nodes) for (const line of relationships?.associations ?? [])
      if ((back.has(line.parentId) || back.has(line.childId)) && there(line.parentId) && there(line.childId))
        keep.push({ key: `kept:${line.id ?? line.parentId + ">" + line.childId}`, pkg: { type: "addRelationship", data: { ...line } } });
    this.heldForRoom.unshift(...keep); // (layHeld draws them, before what this person changed since)
  },

  /** Draw these on this page. The host is not told of them as someone else's: they are its person's own, or it has them. */
  async drawHere(this: any, packages: SlatePackage[]): Promise<void> {
    for (const pkg of packages) {
      await this.slate?.whenBuilt?.();
      if (!this.slate) return;
      this.slate.beginRemoteApply?.();
      try {
        this.slate.invoker?.[pkg.type]?.(pkg);
      } catch (error) {
        console.warn("COLLAB_DEBUG: not drawn again:", pkg.type, error);
      } finally {
        this.slate.endRemoteApply?.();
      }
    }
    await this.slate?.whenBuilt?.();
  },
};
