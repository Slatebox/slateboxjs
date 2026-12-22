/**
 * solidKeep.ts: what a whole-slate replacement from the room would lose, kept.
 *
 * An undo sends the room the whole slate (UndoRedo.restore). What its page does not know of is missing from that slate, and
 * must not go for everyone else. There are three such things:
 *
 * - Fields. A page from before 3D does not take the packages that set it. Every replacement says which fields its page knows
 *   (data.solid, a number, collabRoom.writeToRoom: 3D is 1, the bodies of a presentation 2, a page from before 3D says
 *   nothing), and a clear someone means always comes from a page that knows the field. For the others this page's own values stand, for the slate, for every note
 *   on both, and for a note that was here until it was deleted.
 * - Sizes. Such a page draws a note under 20 units at 20 (a saved run is stored for it that way).
 * - Notes. A run an agent saved is drawn by every page itself and is never in the room, so a page may lack notes of one: an
 *   older page could not draw it, or this page opened the stored slate after it. A replacement takes away only what its page
 *   took away (data.removed), and what the room was told of.
 *
 * A replacement from an older page is then written to the room again with those values and this page's number, under the same
 * key and stamp: a page that joins later starts from it, and every page that has applied it takes only what it did not have
 * (takeKept). `kept` says so, with the ids of the notes put back, and a document that has them says so too
 * (options.collabBaseline.kept).
 *
 * A page that is only now joining has just opened the stored slate: it keeps the same things on its own screen, and neither
 * writes to the room nor has its host save. Fetched as the room is joined (collabRoom.joinRoom).
 */
import type { SlatePackage } from "./SlatePackage";
import { REPLACED, withoutNote, type RoomEntry, type Stamp } from "./collabShared";

/**
 * The fields each number added, 1 first: options of a note, and options of the slate. To add fields, add an entry here
 * and raise KNOWN_FIELDS in collabRoom.ts to the length of this list (a test holds the two equal).
 */
export const KEPT_OPTIONS: ReadonlyArray<{ note: string[]; slate: string[] }> = [
  // Those of operations/keys/solidRules.ts SOLID_OPTIONS (a test holds the two equal).
  { note: ["solidKind", "solidThickness", "solidDepth", "solidBase"], slate: ["space3d"] },
  // A page from before the bodies of a presentation knows the four above and not this one.
  { note: ["solidForm"], slate: [] },
];

/** The smallest note a page from before 3D takes; it draws a smaller one at this size. */
const OLDER_LEAST = 20;

type Options = Record<string, any>;
type Entry = RoomEntry & { stamp: Stamp };

const fieldsSince = (known: number, of: "note" | "slate") => KEPT_OPTIONS.slice(known).flatMap((each) => each[of]);

const keep = (from: Options, to: Options, keys: string[]): boolean =>
  keys.filter((key) => {
    if (JSON.stringify(from[key]) === JSON.stringify(to[key])) return false;
    if (from[key] === undefined) delete to[key];
    else to[key] = from[key];
    return true;
  }).length > 0;

/** The sides of `options` under 20 units that `other` has at 20. */
const smaller = (options: Options, other: Options) =>
  ["width", "height"].filter((side) => options[side] < OLDER_LEAST && other[side] === OLDER_LEAST);

const parsed = (snapshot: any) => (typeof snapshot === "string" ? JSON.parse(snapshot) : snapshot);
const idOf = (note: any): string => note?.options?.id;

/** The packages this page has had from the room that say a note came or went. */
const heardOf = (collab: any): Array<SlatePackage & { was?: Options }> => collab.heard ?? [];

/** A package arrived from the room, and is about to be applied: remember which notes came and went, and what they were. */
export function hear(collab: any, pkg: SlatePackage): void {
  if (!["onNodeAdded", "onNodeDeleted", REPLACED].includes(pkg.type)) return;
  (collab.heard ??= []).push({ ...pkg, was: collab.slate.nodes?.one?.(pkg.data?.id)?.options });
}

/**
 * This page's replacement is about to take the place of what is in the room. The notes that one took away, and those deleted
 * since, go in its `removed` too: someone may open a stored slate that still has them.
 */
export function takenAway(collab: any, data: any): void {
  if (!data.removed) return;
  const before = new Set<string>(data.removed);
  collab.collabMap.forEach(({ type, data: old }: any) => {
    for (const id of type === REPLACED ? old.removed ?? [] : type === "onNodeDeleted" ? [old.id] : []) before.add(id);
  });
  // One of them that this replacement has is back.
  const has = new Set((parsed(data.snapshot)?.nodes ?? []).map(idOf));
  data.removed = [...before].filter((id) => !has.has(id));
}

/** Whether the room was ever told of note `id`: it was added or deleted there, or a page's own replacement held it. */
const toldOf = (collab: any, id: string): boolean =>
  heardOf(collab).some((pkg) =>
    pkg.type === REPLACED
      ? !(pkg.data as any)?.kept?.includes(id) && String((pkg.data as any)?.snapshot).includes(`"id":${JSON.stringify(id)}`)
      : withoutNote(pkg, id) !== pkg);

/**
 * Put what the replacement in `entry` would lose in it, here and, from an older page, in the room. `joining`: this page has
 * only now opened the stored slate. True when the older page may have saved the slate without it, so this page's host is to
 * save it again.
 */
export function keepSolid(collab: any, entry: Entry, joining: boolean): boolean {
  const { slate, collabMap } = collab;
  const sent = entry.pkg.data as any;
  const snapshot = parsed(sent?.snapshot);
  if (!snapshot?.options) return false;
  const known = sent.solid ?? 0;
  const older = known < KEPT_OPTIONS.length;
  const lacked = new Set<string>();
  const stays = new Set<string>();
  let changed = false;
  if (older) {
    changed = keep(slate.options, snapshot.options, fieldsSince(known, "slate"));
    for (const { options } of snapshot.nodes ?? []) {
      const here = slate.nodes.one(options?.id)?.options;
      // Not here, but it was: the page that deleted it takes that back.
      const from = here ?? heardOf(collab).filter((pkg) => pkg.was && (pkg.data as any).id === options?.id).pop()?.was;
      if (!from) {
        lacked.add(options?.id);
        continue;
      }
      const sides = known ? [] : smaller(from, options);
      for (const side of sides) options[side] = from[side];
      if (keep(from, options, fieldsSince(known, "note")) || sides.length) changed = true;
    }
  }
  // The notes a replacement would take away. Only an undo or a redo is drawn from a history that may lack a note.
  const has = new Set((snapshot.nodes ?? []).map(idOf));
  const going = (slate.nodes.allNodes ?? []).filter((note: any) => !has.has(note.options.id));
  if (going.length && (joining || (known ? sent.removed : /^(un|re)do$/.test(sent.action)))) {
    const aside = new Set<unknown>([...(sent.removed ?? []), ...(sent.held ?? []), ...(collab.trades?.keys() ?? []), ...(collab.ownTrades?.keys() ?? [])]);
    const now = parsed(slate.exportJSON());
    for (const { options: { id } } of going) if (!aside.has(id) && !collabMap.has("trade:" + id) && !toldOf(collab, id)) stays.add(id);
    if (stays.size) {
      let at = -1;
      for (const note of now.nodes) {
        const place = snapshot.nodes.findIndex((each: any) => idOf(each) === idOf(note));
        if (place >= 0) at = place;
        else if (stays.has(idOf(note))) snapshot.nodes.splice(++at, 0, note);
      }
      // With their lines, and those to them; a line needs both its notes.
      for (const id of stays) has.add(id);
      for (const note of snapshot.nodes) {
        const lines = (note.relationships ??= { associations: [] }).associations ?? [];
        const here = now.nodes.find((each: any) => idOf(each) === idOf(note))?.relationships?.associations ?? [];
        note.relationships.associations = stays.has(idOf(note))
          ? lines.filter((line: any) => line.targetPoint || has.has(line.childId))
          : [...lines, ...here.filter((line: any) => stays.has(line.childId) && !lines.some((each: any) => each.id === line.id))];
      }
      changed = true;
    }
  }
  // A note with fields of its own that does go is remembered, as one the room says was deleted is.
  for (const note of older ? going : []) {
    const id = note.options.id;
    if (!stays.has(id)) (collab.heard ??= []).push({ type: "onNodeDeleted", data: { id }, was: note.options });
  }
  // Of the replacements it has had, a page needs the last.
  if (collab.heard) collab.heard = collab.heard.filter((pkg: any) => pkg.type !== REPLACED || pkg.data === sent);

  if (sent.kept) entry.stamp.kept = 1;
  if (!changed) return false;
  entry.pkg = { ...entry.pkg, data: { ...sent, snapshot: JSON.stringify(snapshot) } };
  if (!older || joining) return false;
  Object.assign(entry.pkg.data as any, { solid: KEPT_OPTIONS.length, kept: [...stays], ...(collab.restored && { restored: collab.restored }) });
  entry.stamp.kept = 1;
  collab.lacked = { key: entry.key, ids: lacked };
  // Not when it has left the room meanwhile (a later replacement took its place). A read role writes nothing.
  if (collabMap.has(entry.key)) collabMap.set(entry.key, entry.pkg);
  return !slate.isReadOnly?.();
}

/**
 * The room's copy of the replacement this page is built on says more than this page has: another page put back what an older
 * one lost (`kept`), after this page applied it or before it opened a document the older page saved, unless that document says
 * it has them. Or an older page's save left the real size out. Taken here, without a save. A page that keeps values of its
 * own takes only those of the notes it did not have, and puts its own beside them.
 */
export async function takeKept(collab: any, entry: Entry, joining: boolean): Promise<void> {
  const { slate, collabMap } = collab;
  const sent = entry.pkg.data as any;
  const snapshot = parsed(sent.snapshot);
  if (!snapshot?.options || (joining && slate.options.collabBaseline?.kept)) return;
  const before = collab.beforeRemote();
  const own = collab.lacked?.key === entry.key ? (collab.lacked.ids as Set<string>) : null;
  const put = (type: string, data: any) => collab.handleRemotePackage({ type, data } as SlatePackage);
  let more = false;
  for (const { options } of (sent.kept && snapshot.nodes) || []) {
    const here = slate.nodes.one(options?.id)?.options;
    if (!here) continue;
    if (own && !own.has(options.id)) {
      const mine = fieldsSince(0, "note").filter((key) => options[key] === undefined && here[key] !== undefined);
      const sides = smaller(here, options);
      for (const key of [...mine, ...sides]) options[key] = here[key];
      if (mine.length + sides.length) more = true;
      continue;
    }
    const fields = fieldsSince(0, "note").filter((key) => JSON.stringify(here[key]) !== JSON.stringify(options[key]));
    if (fields.length) put("onNodeOptionsChanged", { id: options.id, options: Object.fromEntries(fields.map((key) => [key, options[key]])) });
    if (smaller(options, here).length) put("onNodeResized", { id: options.id, width: options.width, height: options.height });
  }
  // Null is one someone took off.
  if (!own && snapshot.options.space3d && slate.options.space3d === undefined) put("onSlateSpace3dChanged", { space3d: snapshot.options.space3d });
  if (sent.kept) collab.adoptBaseline({ ...entry.stamp, kept: 1 });
  if (more && collabMap.has(entry.key)) collabMap.set(entry.key, { ...entry.pkg, data: { ...sent, snapshot: JSON.stringify(snapshot) } });
  // What people changed since is in the room beside it, and comes on top.
  const since: RoomEntry[] = [];
  collabMap.forEach((pkg: SlatePackage, key: string) => {
    if (/^on(NodeOptions|NodeResiz|SlateSpace3d)/.test(pkg.type)) since.push({ key, pkg });
  });
  await collab.applySorted(since);
  collab.afterRemote(before);
}
