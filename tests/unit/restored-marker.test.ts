// A page that opens a slate the server put an earlier version back on. The stored slate carries the restore's own marker
// (options.collabBaseline, k: "restored_<t>", from the app's versions.restore); the room, which outlives the people in it,
// still holds edits made before the restore. Goes in tests/unit/. No server needed.
import { it, expect, vi, beforeEach } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
const settle = (ms = 500) => new Promise((r) => setTimeout(r, ms));
const note = (id: string, text: string, i: number) => ({ options: { id, text, shape: "rectangle", vectorPath: "rectangle", xPos: 250 * i, yPos: 10, width: 200, height: 80, backgroundColor: "#ffffff" }, relationships: { associations: [] } });
const slateOf = (texts: Record<string, string>, collabBaseline: any = null) => ({ options: { id: "s1", name: "Plan", collabBaseline }, shareId: "x", nodes: Object.entries(texts).map(([id, text], i) => note(id, text, i)) });
const texts = (s: any) => Object.fromEntries(JSON.parse(s.exportJSON()).nodes.map((n: any) => [n.options.id, n.options.text]));
const T = 1_800_000_000_000;
const restored = { id: "s1", t: T, c: 0, k: `restored_${T}` };

let client = 100;
/** What someone wrote to the room at `timestamp`. */
function wrote(room: Y.Doc, type: string, data: any, timestamp: number) {
  const d = new Y.Doc(); d.clientID = ++client; Y.applyUpdate(d, Y.encodeStateAsUpdate(room));
  d.getMap<any>("collabPackages").set(`${type}_${timestamp}_${client}`, { type, data, clientID: d.clientID, timestamp });
  Y.applyUpdate(room, Y.encodeStateAsUpdate(d, Y.encodeStateVector(room)));
}
async function open(stored: any, room: Y.Doc) {
  const el = document.createElement("div"); document.body.appendChild(el);
  const s: any = new Slate(el as any, { id: "s1" } as any); await s.loadJSON(structuredClone(stored), false, true);
  const collab: any = s.collab ?? new Collab(s); s.collab = collab;
  const d = new Y.Doc(); d.clientID = ++client; const map = d.getMap<any>("collabPackages");
  Object.assign(collab, { doc: d, collabMap: map, clientID: d.clientID, role: "write" }); collab.documentLoaded?.();
  map.observe((e: any) => { if (!e.transaction.local) collab.applyRemoteChanges(e.keysChanged); });
  const sync = async () => { Y.applyUpdate(room, Y.encodeStateAsUpdate(d, Y.encodeStateVector(room))); Y.applyUpdate(d, Y.encodeStateAsUpdate(room, Y.encodeStateVector(d))); await settle(); };
  await sync(); collab.roomSynced?.(true);
  return { s, sync };
}

it("FAILS TODAY: edits made before the restore are not put back over the restored version", async () => {
  const room = new Y.Doc();
  wrote(room, "onNodeTextChanged", { id: "a", text: "typed before" }, T - 5000);
  wrote(room, "onNodeDeleted", { id: "b" }, T - 4000);
  wrote(room, "onNodeAdded", { id: "z", nodeOptions: note("z", "added before", 3).options }, T - 3000);
  const page = await open(slateOf({ a: "A then", b: "B then" }, restored), room);
  expect(texts(page.s)).toEqual({ a: "A then", b: "B then" });
});

it("edits made after the restore are drawn", async () => {
  const room = new Y.Doc();
  wrote(room, "onNodeTextChanged", { id: "a", text: "typed after" }, T + 5000);
  const page = await open(slateOf({ a: "A then", b: "B then" }, restored), room);
  expect(texts(page.s)).toEqual({ a: "typed after", b: "B then" });
});

it("an undo made before the restore does not rebuild the slate; one made after it does", async () => {
  const undo = JSON.stringify(slateOf({ a: "undone", b: "undone" }));
  const room = new Y.Doc(); wrote(room, "onSlateReplaced", { action: "undo", snapshot: undo }, T - 5000);
  expect(texts((await open(slateOf({ a: "A then", b: "B then" }, restored), room)).s)).toEqual({ a: "A then", b: "B then" });
  const later = new Y.Doc(); wrote(later, "onSlateReplaced", { action: "undo", snapshot: undo }, T + 5000);
  expect(texts((await open(slateOf({ a: "A then", b: "B then" }, restored), later)).s)).toEqual({ a: "undone", b: "undone" });
});

it("a teammate whose clock runs behind: what they write once this page is in the room is drawn", async () => {
  const room = new Y.Doc(); const page = await open(slateOf({ a: "A then", b: "B then" }, restored), room);
  wrote(room, "onNodeTextChanged", { id: "a", text: "just now" }, T - 60_000);
  await page.sync();
  expect(texts(page.s)).toEqual({ a: "just now", b: "B then" });
});

it("an ordinary undo's marker skips nothing: an edit from just before it, by someone who had not seen it, is drawn", async () => {
  const room = new Y.Doc(); wrote(room, "onNodeTextChanged", { id: "a", text: "crossed the undo" }, T - 50);
  const page = await open(slateOf({ a: "A", b: "B" }, { id: "s1", t: T, c: 7, k: "onSlateReplaced_x" }), room);
  expect(texts(page.s)).toEqual({ a: "crossed the undo", b: "B" });
});

it("an undo made at the very time of the restore (a clock that ran ahead) is drawn", async () => {
  const undo = JSON.stringify(slateOf({ a: "undone", b: "undone" }));
  const room = new Y.Doc(); wrote(room, "onSlateReplaced", { action: "undo", snapshot: undo }, T);
  expect(texts((await open(slateOf({ a: "A then", b: "B then" }, restored), room)).s)).toEqual({ a: "undone", b: "undone" });
});

it("a copy of a restored slate, carrying the original's mark, passes over nothing of its own room", async () => {
  const room = new Y.Doc();
  wrote(room, "onNodeTextChanged", { id: "a", text: "typed in the copy" }, T - 5000);
  const copy = { ...slateOf({ a: "A then", b: "B then" }, restored), options: { id: "s2", name: "Copy of Plan", collabBaseline: restored } };
  expect(texts((await open(copy, room)).s)).toEqual({ a: "typed in the copy", b: "B then" });
});
