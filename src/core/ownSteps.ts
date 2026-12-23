/**
 * ownSteps.ts: what a whole-slate replacement changed itself, out of all the slate it holds.
 *
 * An undo, a redo or a style sends the room its page's whole slate, and the replacement names what that step changed
 * (`did`, SlateChanges; the values are in its snapshot). Two readers go by it:
 *
 * - The host, for whom the step is its person's own change to just those notes.
 * - A page whose slate is built on a version someone put back. A replacement from a page that was open before that never takes
 *   the version's place (collabRoom.beforeRestore), but what the step changed is that person's own change since, as their
 *   typing is, and their host stores it. So just that is drawn, and everyone who has the version sees what is stored.
 *
 * These are methods of a page's Collab, put on it as the room is joined (collabRoom.joinRoom).
 */
import type { NodeJSON, SlateJSON } from "./Serialization";
import type { SlateDelta } from "./SlateDelta";
import type { SlatePackage } from "./SlatePackage";
import { REPLACED } from "./collabShared";
import { pointerMethods } from "./pointers";

/** What changed, by name. */
export interface SlateChanges {
  /** Notes that came, or came back. */
  added: string[];
  removed: string[];
  /** Options of a note, and its lines (SlateDelta.linkKey). */
  changed: { id: string; keys: string[]; lines: string[] }[];
  /** Options of the slate. */
  options: string[];
  /** The notes stand in another order. */
  order?: 1;
}

type Fields = Record<string, any>;

/** Options one change sets together: half of a place, a size or some words means nothing beside another page's half. */
const TOGETHER = [["xPos", "yPos"], ["width", "height"], ["text", "textLines"]];

const list = (value: unknown): any[] => (Array.isArray(value) ? value : []);
const idOf = (note: any): string => note?.options?.id;
const linesOf = (note: any): Fields[] => list(note?.relationships?.associations);
/** As SlateDelta.linkKey has it. Not imported: this file is fetched alone, without the undo history. */
const lineKey = ({ id, parentId, childId }: Fields): string => String(id || `${parentId}->${childId}`);

const names = ({ set, unset }: { set: Fields; unset: string[] }): string[] => {
  const keys = [...Object.keys(set), ...unset];
  return [...new Set([...keys, ...TOGETHER.filter((pair) => pair.some((key) => keys.includes(key))).flat()])];
};

/** The names of what `delta` (SlateDelta.diffSlates of the two; null when that says nothing) changes. */
export function nameChanges(delta: SlateDelta | null, before: SlateJSON, after: SlateJSON): SlateChanges {
  const { options, added = [], removed = [], changed = [] } = delta ?? ({} as Partial<SlateDelta>);
  const [was, now] = [before, after].map(({ nodes }) => new Set(list(nodes).map(idOf)));
  const order = (one: Set<string>, other: Set<string>) => [...one].filter((id) => other.has(id)).join();
  return {
    added: added.map(idOf),
    removed,
    changed: changed.map(({ id, links, ...fields }) => ({ id, keys: names(fields), lines: [...links.set.map(lineKey), ...links.removed] })),
    options: options ? names(options) : [],
    ...(order(was, now) !== order(now, was) && { order: 1 as const }),
  };
}

/** `slate` with just what the replacement `data` changed, as its snapshot has it. */
export function withStep(slate: SlateJSON, data: Fields): SlateJSON {
  const from: SlateJSON = typeof data.snapshot === "string" ? JSON.parse(data.snapshot) : data.snapshot;
  const did = data.did ?? {};
  const theirs = new Map<string, any>(list(from?.nodes).map((note) => [idOf(note), note]));
  const changes = new Map<string, any>(list(did.changed).map((one) => [one?.id, one]));
  const removed = new Set(list(did.removed).filter((id) => !theirs.has(id)));
  const added = new Set(list(did.added).filter((id) => theirs.has(id)));
  const give = (to: Fields, options: Fields = {}, keys: unknown, not: unknown[] = []) => {
    const all = { ...to };
    for (const key of list(keys)) {
      if (["id", "collabBaseline", ...not].includes(key)) continue;
      if (options[key] === undefined) delete all[key];
      else all[key] = options[key];
    }
    return all;
  };
  const nodes: NodeJSON[] = [];
  for (const note of slate.nodes) {
    const id = idOf(note), their = theirs.get(id), change = changes.get(id);
    if (removed.has(id)) continue;
    if (added.delete(id)) nodes.push(their);
    else if (!change || !their) nodes.push(note);
    else {
      const lines = new Map(linesOf(note).map((line) => [lineKey(line), line]));
      const now = new Map(linesOf(their).map((line) => [lineKey(line), line]));
      for (const key of list(change.lines)) if (now.has(key)) lines.set(key, now.get(key)!); else lines.delete(key);
      nodes.push({ ...note, options: give(note.options, their.options, change.keys), relationships: { ...note.relationships, associations: [...lines.values()] } } as NodeJSON);
    }
    changes.delete(id);
  }
  // A changed note the version lacks comes whole, as its person has it: so it is stored, too.
  for (const id of new Set([...added, ...changes.keys()])) if (theirs.has(id)) nodes.push(theirs.get(id));
  if (did.order) {
    // The notes it has stand as it has them; the others after them, as they were.
    const rank = new Map([...theirs.keys()].map((id, index) => [id, index]));
    const at = (note: any) => rank.get(idOf(note)) ?? rank.size;
    nodes.sort((a, b) => at(a) - at(b));
  }
  // A line needs both its notes.
  const here = new Set(nodes.map(idOf));
  return {
    ...slate,
    options: give(slate.options, from?.options, did.options, list(data.leftOut)),
    nodes: nodes.map((note) => {
      const lines = linesOf(note), kept = lines.filter((line) => line.targetPoint || line.childId == null || here.has(line.childId));
      return kept.length === lines.length ? note : ({ ...note, relationships: { ...note.relationships, associations: kept } } as NodeJSON);
    }),
  };
}

export const stepMethods = {
  ...pointerMethods,
  nameChanges,

  /**
   * Whether of this package, which the slate is never rebuilt from (beforeRestore), what its step changed is drawn: made since
   * the version was put back, as any other change's stamp tells. Not by a page that joins with a document that has it
   * already, as its marker says: an agent may have changed the same since, which the room does not know.
   */
  onlyItsStep(this: any, key: string, pkg: any, joining: boolean): boolean {
    return pkg.type === REPLACED && !!pkg.data?.did && this.beforeRestore(pkg, joining) && !this.beforeRestore({ ...pkg, type: "" }, joining) &&
      (!joining || this.toBaseline({ t: pkg.timestamp, c: pkg.clientID, k: key }) > 0);
  },

  /** Draw it. */
  async drawStep(this: any, { data }: SlatePackage): Promise<void> {
    const snapshot = JSON.stringify(withStep(JSON.parse(this.slate.exportJSON()), data as Fields));
    await this.handleRemotePackage({ type: REPLACED, data: { snapshot, did: (data as Fields).did } });
    await this.dropRoomCards(new Set());
  },

  /** The room is about to be lost: what this page changes until it is back is told from the slate as it is now (see awayStep). */
  keepAway(this: any): void {
    if (this.synced) this.awayFrom = this.beforeRemote();
  },

  /**
   * A replacement made away from the room takes the place of all this page wrote before it, which nobody has had yet: it says
   * all that changed here since the room was lost, not only its own step.
   */
  awayStep(this: any): { did: SlateChanges } | false {
    const did = !this.synced && this.awayFrom && this.slate.undoRedo?.changesSince?.(this.awayFrom);
    return did ? { did } : false;
  },

  /**
   * How far the room goes, in its own stamps: the latest of what this page has had from it and sent to it. The host says
   * it in every save, so that it knows, when it puts an earlier version back, what the room held before. Undefined until
   * this page has the room.
   */
  roomTime(this: any): number | undefined {
    if (!this.collabMap || !this.joined) return undefined;
    let last = 0;
    // (what it could not send yet is not in the room)
    this.collabMap.forEach(({ timestamp, away, clientID }: any) => {
      if (timestamp > last && (this.synced || !away || clientID !== this.clientID)) last = timestamp;
    });
    return last;
  },
};
