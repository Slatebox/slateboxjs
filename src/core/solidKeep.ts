/**
 * solidKeep.ts: what an older page cannot say, kept through the whole-slate replacement it sends.
 *
 * An undo sends the room the whole slate (UndoRedo.restore). A page from before 3D does not take the packages that set it,
 * so what its slate says of 3D is missing or out of date, and its undo would clear it for everyone. So every replacement
 * says which fields its page knows (data.solid, a number, collabRoom.writeToRoom: 3D is 1, a page from before it says
 * nothing), and a clear someone means always comes from a page that knows the field. For the fields the sender does not
 * know, this page's own values stand, for the slate and for every note on both.
 *
 * The replacement in the room is then written again with those values and this page's number, under the same key and stamp:
 * a page that joins later starts from it, and every page that has applied it already sees nothing new. `kept` tells the
 * page that joins with the document the older page saved, which says it holds this replacement, to take it all the same
 * (collabRoom.savedWithoutSome). Fetched when the first such replacement arrives (collabRoom.rebuildFrom), before the slate
 * is rebuilt from it.
 */
import type { SlatePackage } from "./SlatePackage";

/**
 * The fields each number added, 1 first: options of a note, and options of the slate. To add fields, add an entry here
 * and raise KNOWN_FIELDS in collabRoom.ts to the length of this list (a test holds the two equal).
 */
export const KEPT_OPTIONS: ReadonlyArray<{ note: string[]; slate: string[] }> = [
  // Those of operations/keys/solidRules.ts SOLID_OPTIONS (a test holds the two equal).
  { note: ["solidKind", "solidThickness", "solidDepth", "solidBase"], slate: ["space3d"] },
];

const keep = (from: any, to: any, keys: string[]): boolean =>
  keys.filter((key) => {
    if (JSON.stringify(from[key]) === JSON.stringify(to[key])) return false;
    if (from[key] === undefined) delete to[key];
    else to[key] = from[key];
    return true;
  }).length > 0;

/**
 * Put this page's values in `entry`, a replacement of the room's, here and in the room. True when the replacement held
 * others: the page that sent it may have saved those, so this page's host is to save the slate again.
 */
export function keepSolid(collab: any, entry: { key: string; pkg: SlatePackage }): boolean {
  const { slate, collabMap } = collab;
  const sent = entry.pkg.data as any;
  const snapshot = typeof sent?.snapshot === "string" ? JSON.parse(sent.snapshot) : sent?.snapshot;
  if (!snapshot?.options) return false;
  const missing = KEPT_OPTIONS.slice(sent.solid ?? 0);
  let changed = keep(slate.options, snapshot.options, missing.flatMap((each) => each.slate));
  for (const { options } of snapshot.nodes ?? []) {
    const here = slate.nodes.one(options?.id);
    if (here && keep(here.options, options, missing.flatMap((each) => each.note))) changed = true;
  }
  if (!changed) return false;
  entry.pkg = { ...entry.pkg, data: { ...sent, snapshot: JSON.stringify(snapshot), solid: KEPT_OPTIONS.length, kept: true } };
  // Not when it has left the room meanwhile (a later replacement took its place). A read role writes nothing.
  if (collabMap.has(entry.key)) collabMap.set(entry.key, entry.pkg);
  return !slate.isReadOnly?.();
}
