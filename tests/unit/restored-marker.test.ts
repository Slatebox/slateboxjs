// A page that opens a slate the server put an earlier version back on. The stored slate carries the restore's own marker
// (options.collabBaseline, k: "restored_<t>", from the app's versions.restore); the room, which outlives the people in it,
// still holds edits made before the restore. Goes in tests/unit/. No server needed.
import { describe, it, expect, vi, beforeEach } from "vitest";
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
  Object.assign(collab, { doc: d, collabMap: map, clientID: d.clientID, role: "write", joining: true }); collab.documentLoaded?.();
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

// The host makes the canvas, joins the room, and only then loads the slate (it waits for the slate's faces first). It holds
// the slate from the start (Slate.opening), and what the room says meanwhile is judged and drawn once it is in.
describe("the room answers before the slate has loaded", () => {
  const plan = { a: "A then", b: "B then" }, undone = JSON.stringify(slateOf({ a: "undone", b: "undone" }));
  async function early(room: Y.Doc, stored: any = slateOf(plan), role = "write") {
    const el = document.createElement("div"); document.body.appendChild(el);
    const s: any = new Slate(el as any, { id: "s1" } as any);
    const collab: any = s.collab ?? new Collab(s); s.collab = collab;
    const d = new Y.Doc(); d.clientID = ++client; const map = d.getMap<any>("collabPackages");
    Object.assign(collab, { doc: d, collabMap: map, clientID: d.clientID, role, joining: true });
    map.observe((e: any) => { if (!e.transaction.local) collab.applyRemoteChanges(e.keysChanged); });
    const hear = () => Y.applyUpdate(d, Y.encodeStateAsUpdate(room, Y.encodeStateVector(d)));
    let end = () => {}; s.opening = new Promise<void>((done) => { end = () => { s.opening = null; done(); }; }); hear(); collab.roomSynced(true); await settle(20);
    const load = async () => { await s.loadJSON(structuredClone(stored), false, true); end(); await settle(400); await collab.whenApplied(); await settle(50); return texts(s); };
    return { s, collab, hear, load };
  }

  for (const role of ["write", "read"]) it(`a teammate's edits are drawn on the loaded slate, in the order they were written (${role})`, async () => {
    const room = new Y.Doc();
    wrote(room, "onNodeTextChanged", { id: "a", text: "one" }, T + 1);
    wrote(room, "onNodeDeleted", { id: "b" }, T + 2);
    wrote(room, "onNodeAdded", { id: "z", nodeOptions: note("z", "added", 3).options }, T + 3);
    const p = await early(room, slateOf(plan), role);
    wrote(room, "onNodeTextChanged", { id: "z", text: "then named" }, T + 4); p.hear(); await settle(5);
    wrote(room, "onNodeTextChanged", { id: "a", text: "two" }, T + 5); p.hear();
    expect(texts(p.s)).toEqual({});
    expect(await p.load()).toEqual({ a: "two", z: "then named" });
    wrote(room, "onNodeTextChanged", { id: "a", text: "three" }, T + 6); p.hear(); await settle(50);
    expect(texts(p.s).a).toBe("three");
  });

  it("edits from before a restore are passed over, those after it are drawn", async () => {
    const room = new Y.Doc();
    wrote(room, "onNodeTextChanged", { id: "a", text: "before" }, T - 5000);
    wrote(room, "onNodeDeleted", { id: "b" }, T - 4000);
    wrote(room, "onNodeTextChanged", { id: "b", text: "after" }, T + 5000);
    expect(await (await early(room, slateOf(plan, restored))).load()).toEqual({ a: "A then", b: "after" });
  });

  it("an undo the loaded slate already holds doesn't take the edits beside it along", async () => {
    const room = new Y.Doc();
    wrote(room, "onSlateReplaced", { action: "undo", snapshot: undone }, T - 9000);
    wrote(room, "onNodeTextChanged", { id: "a", text: "after" }, T + 5000);
    expect(await (await early(room, slateOf(plan, restored))).load()).toEqual({ a: "after", b: "B then" });
  });

  it("someone who wrote while this page loaded, with a clock behind the restore, is drawn", async () => {
    const room = new Y.Doc(); const p = await early(room, slateOf(plan, restored));
    wrote(room, "onNodeTextChanged", { id: "a", text: "just now" }, T - 60_000); p.hear();
    expect(await p.load()).toEqual({ a: "just now", b: "B then" });
  });

  it("a load that takes longer than the wait for a note loses nothing, and keeps each name once", async () => {
    const room = new Y.Doc(); wrote(room, "onNodeTextChanged", { id: "a", text: "one" }, T + 1);
    const p = await early(room); const [key] = [...p.collab.collabMap.keys()];
    for (let i = 0; i < 500; i += 1) p.collab.applyRemoteChanges([key]);
    expect(p.collab.early.map((some: Set<string>) => some.size)).toEqual([1, 1]);
    await settle(5600);
    expect(texts(p.s)).toEqual({});
    expect(await p.load()).toEqual({ a: "one", b: "B then" });
  }, 15000);

  it("a load that fails lets nothing in, and one tried again draws all of it", async () => {
    const room = new Y.Doc(); wrote(room, "onNodeTextChanged", { id: "a", text: "one" }, T + 1);
    const p = await early(room);
    await expect(p.s.loadJSON("not a slate")).rejects.toThrow(); await settle(50);
    expect(texts(p.s)).toEqual({});
    wrote(room, "onNodeTextChanged", { id: "b", text: "two" }, T + 2); p.hear();
    expect(await p.load()).toEqual({ a: "one", b: "two" });
    expect([p.collab.early, p.s.isLoading()]).toEqual([null, false]);
  });

  it("a page that leaves meanwhile draws nothing", async () => {
    const room = new Y.Doc(); wrote(room, "onNodeTextChanged", { id: "a", text: "one" }, T + 1);
    const p = await early(room); p.collab.disconnect();
    expect([await p.load(), p.collab.early]).toEqual([plan, null]);
  });

  it("a slate that leaves its room and joins it again passes over what is older than a restore, as the first time", async () => {
    const room = new Y.Doc(); const p = await early(room);
    expect(await p.load()).toEqual(plan);
    p.collab.disconnect();
    // meanwhile: an edit, and then the server puts the version back
    wrote(room, "onNodeTextChanged", { id: "a", text: "before" }, T - 5000);
    wrote(room, "onNodeTextChanged", { id: "b", text: "after" }, T + 5000);
    await p.s.loadJSON(structuredClone(slateOf(plan, restored)), false, true);
    const d = new Y.Doc(); d.clientID = ++client; const map = d.getMap<any>("collabPackages");
    Object.assign(p.collab, { doc: d, collabMap: map, clientID: d.clientID });
    map.observe((e: any) => { if (!e.transaction.local) p.collab.applyRemoteChanges(e.keysChanged); });
    Y.applyUpdate(d, Y.encodeStateAsUpdate(room)); p.collab.roomSynced(true); await settle(100); await p.collab.whenApplied(); await settle(50);
    expect(texts(p.s)).toEqual({ a: "A then", b: "after" });
  });
});
