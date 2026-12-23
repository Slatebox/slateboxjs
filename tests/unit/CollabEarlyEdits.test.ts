// What a person changes before their page has its live room. The slate can be edited as soon as it is drawn; the room is
// there a moment later, or much later on a slow connection. Those changes used to reach the host's save only: nobody else
// saw them, and where the room held a whole slate (someone's undo) the page was drawn again without them and saved so.
// Real slates and Yjs documents; `room` is the relay's copy, `arrive()` its first answer. No server needed.
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const note = (id: string, text: string, i: number, lines: any[] = []) => ({ options: { id, text, shape: "rectangle", vectorPath: "rectangle", xPos: 250 * i, yPos: 10, width: 200, height: 80, backgroundColor: "#fff" }, relationships: { associations: lines } });
const line = (parentId: string, childId: string) => ({ id: `${parentId}->${childId}`, parentId, childId, lineColor: "#666666" });
const slateOf = (texts: Record<string, string>, more: Record<string, any> = {}, lines: Record<string, any[]> = {}): any =>
  ({ options: { id: "s1", name: "Plan", ...more }, shareId: "x", nodes: Object.entries(texts).map(([id, text], i) => note(id, text, i, lines[id])) });
const json = (s: any) => JSON.parse(s.exportJSON());
const texts = (s: any) => Object.fromEntries(json(s).nodes.map((n: any) => [n.options.id, n.options.text]));
const lines = (s: any) => json(s).nodes.flatMap((n: any) => (n.relationships?.associations ?? []).map((a: any) => a.id)).sort();
const xOf = (s: any, id: string) => json(s).nodes.find((n: any) => n.options.id === id).options.xPos;
const packages = (room: Y.Doc) => [...room.getMap<any>("collabPackages").values()];

const b64 = (text: string) => Buffer.from(text, "utf8").toString("base64url");
const token = (role: string) => ({ token: b64(JSON.stringify({ v: 2, pk: "pk", room: "s1", n: "x", role, exp: Math.floor(Date.now() / 1000) + 900 })) + ".c2ln" });

let last = 100;
/** What a teammate, who has the room, wrote to it, by their own clock. */
function wrote(room: Y.Doc, type: string, data: any, timestamp = Date.now(), key = `${type}_${++last}`) {
  const d = new Y.Doc();
  d.clientID = ++last;
  Y.applyUpdate(d, Y.encodeStateAsUpdate(room));
  d.getMap<any>("collabPackages").set(key, { type, data, clientID: d.clientID, timestamp });
  Y.applyUpdate(room, Y.encodeStateAsUpdate(d, Y.encodeStateVector(room)));
}
const says = (room: Y.Doc, id: string, text: string, at?: number) => wrote(room, "onNodeTextChanged", { id, text }, at, `node-text:${id}`);
const undo = (room: Y.Doc, slate: any, at?: number) => wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(slate) }, at);

/** One browser: the slate it loaded from the store, its room asked for and not there yet. */
async function open(stored: any, room: Y.Doc, { clientID = ++last, role = "write", ask = async () => {} }: { clientID?: number; role?: string; ask?: () => Promise<void> } = {}) {
  let provider: any = null;
  class Provider {
    awareness = { setLocalStateField() {}, on() {}, getStates: () => new Map() };
    synced = false;
    params: any;
    heard: Record<string, ((...args: any[]) => void)[]> = {};
    constructor(_url: string, _name: string, public doc: Y.Doc, options: any) { this.params = options.params; provider = this; }
    on(name: string, fn: (...args: any[]) => void) { (this.heard[name] ??= []).push(fn); }
    emit(name: string, ...args: any[]) { for (const fn of this.heard[name] ?? []) fn(...args); }
    connect() {} disconnect() {} destroy() {}
  }
  const saves: { type: string; action?: string; texts: Record<string, string> }[] = [];
  const el = document.createElement("div");
  document.body.appendChild(el);
  const s: any = new Slate(el as any, { id: "s1", events: {
    onSlateChanged: (pkg: any) => { saves.push({ type: pkg.type, action: pkg.data?.action, texts: texts(s) }); },
    onInitCollaboration: async () => { await ask(); return { websocketParams: token(role), refreshWebsocketParams: async () => ({ websocketParams: token("write") }) }; },
  } } as any);
  await s.loadJSON(structuredClone(stored), false, true);
  const YWithId = { ...Y, Doc: class extends Y.Doc { constructor() { super(); this.clientID = clientID; } } };
  const joining = s.collab.init({ Y: YWithId, WebsocketProvider: Provider, roomName: "s1" });
  const swap = () => {
    Y.applyUpdate(room, Y.encodeStateAsUpdate(provider.doc, Y.encodeStateVector(room)));
    Y.applyUpdate(provider.doc, Y.encodeStateAsUpdate(room, Y.encodeStateVector(provider.doc)));
  };
  return {
    s, saves, joining,
    get provider() { return provider; },
    /** The relay's first answer; what the page then writes goes out. */
    async arrive() {
      await joining;
      Y.applyUpdate(provider.doc, Y.encodeStateAsUpdate(room, Y.encodeStateVector(provider.doc)));
      provider.emit("sync", true);
      await settle();
      await s.collab.whenApplied();
      swap();
      await settle();
    },
    async exchange() { swap(); await settle(); },
  };
}
const add = (page: any, id: string, text: string) => page.s.addNode({ id, text, x: 40, y: 300, width: 200, height: 80 });
const say = (page: any, id: string, text: string) => page.s.getNode(id).setText(text);

describe("changed before the page has its room", () => {
  const stored = slateOf({ a: "A", b: "B" });

  it("a note added is on the page, in the save and with everyone else, where the room held someone's undo", async () => {
    const room = new Y.Doc();
    undo(room, stored);
    const ben = await open(stored, room);
    add(ben, "ben", "By Ben");
    await settle();
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ a: "A", b: "B", ben: "By Ben" });
    const again = ben.saves.filter((one) => one.action === "superseded");
    expect(again.map((one) => one.texts.ben)).toEqual(["By Ben"]);
    const ana = await open(stored, room);
    await ana.arrive();
    expect(texts(ana.s)).toEqual({ a: "A", b: "B", ben: "By Ben" });
  });

  it("a teammate who has the slate open sees it without a reload, also with nothing in the room", async () => {
    const room = new Y.Doc();
    const ana = await open(stored, room);
    await ana.arrive();
    const ben = await open(stored, room);
    add(ben, "ben", "By Ben");
    await ben.arrive();
    await ana.exchange();
    expect(texts(ana.s)).toEqual({ a: "A", b: "B", ben: "By Ben" });
  });

  it.each([[1, "the lower"], [2 ** 31, "the higher"]])("words changed over a teammate's that this person had seen win, whichever Yjs prefers (%i, %s id)", async (clientID) => {
    const room = new Y.Doc();
    says(room, "a", "Ana's words");
    const ben = await open(slateOf({ a: "Ana's words", b: "B" }), room, { clientID });
    say(ben, "a", "Ben's words");
    await ben.arrive();
    expect(texts(ben.s).a).toBe("Ben's words");
    expect(room.getMap<any>("collabPackages").get("node-text:a").data.text).toBe("Ben's words");
  });

  it.each([-600_000, 0, 600_000])("a teammate's words this person never saw stay, whatever the clocks say (%i ms)", async (off) => {
    for (const whole of [false, true]) {
      const room = new Y.Doc();
      if (whole) undo(room, stored, Date.now() + off - 1000);
      says(room, "a", "Ana's newer words", Date.now() + off);
      const ben = await open(stored, room);
      say(ben, "a", "Ben's words");
      say(ben, "b", "Ben on b");
      await ben.arrive();
      expect(texts(ben.s)).toEqual({ a: "Ana's newer words", b: "Ben on b" });
      expect(ben.saves.at(-1)).toMatchObject({ action: "superseded", texts: { a: "Ana's newer words", b: "Ben on b" } });
      expect(room.getMap<any>("collabPackages").get("node-text:a").data.text).toBe("Ana's newer words");
    }
  });

  it("words typed in several goes are one person's: the last ones stay", async () => {
    const room = new Y.Doc();
    undo(room, stored);
    const ben = await open(stored, room);
    say(ben, "a", "one");
    say(ben, "a", "one two");
    await ben.arrive();
    expect(texts(ben.s).a).toBe("one two");
    expect(packages(room).filter((p) => p.type === "onNodeTextChanged").map((p) => p.data.text)).toEqual(["one two"]);
  });

  it("a note a teammate deleted stays deleted, with what was changed on it, and one added here that they saw in the store", async () => {
    const room = new Y.Doc();
    wrote(room, "onNodeDeleted", { id: "a" });
    wrote(room, "onNodeDeleted", { id: "ben" });
    const ben = await open(stored, room);
    say(ben, "a", "Ben's words");
    add(ben, "ben", "By Ben");
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ b: "B" });
    expect(ben.saves.at(-1)).toMatchObject({ action: "superseded", texts: { b: "B" } });
    expect(packages(room).map((p) => p.type)).toEqual(["onNodeDeleted", "onNodeDeleted"]);
  });

  it("a deletion reaches the room; not where a teammate wrote on the note since, which is drawn again with its lines", async () => {
    const linked = slateOf({ a: "A", b: "B", c: "C" }, {}, { a: [line("a", "b")], c: [line("c", "a")] });
    for (const whole of [false, true]) {
      const room = new Y.Doc();
      if (whole) undo(room, linked, 1000);
      says(room, "a", "Ana's newer words", 2000);
      const ben = await open(linked, room);
      ben.s.removeNode("a");
      ben.s.removeNode("b");
      expect(Object.keys(texts(ben.s))).toEqual(["c"]);
      await ben.arrive();
      expect(texts(ben.s)).toEqual({ a: "Ana's newer words", c: "C" });
      expect(lines(ben.s)).toEqual(["c->a"]);
      expect(packages(room).filter((p) => p.type === "onNodeDeleted").map((p) => p.data.id)).toEqual(["b"]);
    }
  });

  it("a move, a line and the stacking order come back on top of the room's older ones", async () => {
    const room = new Y.Doc();
    undo(room, stored, 1000);
    wrote(room, "onNodesMove", { nodes: [{ id: "a", x: 5, y: 10 }], dur: 0 }, 2000);
    const ben = await open(stored, room);
    ben.s.getNode("a").position(700, 10);
    ben.s.broadcast("onNodesMove", { nodes: [{ id: "a", x: 700, y: 10 }], dur: 0 });
    ben.s.nodes.addRelationship(line("a", "b"));
    ben.s.broadcast("addRelationship", line("a", "b"));
    ben.s.invoker.onNodeToFront({ type: "onNodeToFront", data: { id: "a" } });
    ben.s.broadcast("onNodeToFront", { id: "a" });
    const order = json(ben.s).nodes.map((n: any) => n.options.id);
    expect(order).toEqual(["b", "a"]);
    await ben.arrive();
    const ana = await open(stored, room);
    await ana.arrive();
    for (const { s } of [ben, ana]) {
      expect(xOf(s, "a")).toBe(700);
      expect(lines(s)).toEqual(["a->b"]);
      expect(json(s).nodes.map((n: any) => n.options.id)).toEqual(order);
    }
  });

  it("Undo right after the join takes back this person's change only", async () => {
    const room = new Y.Doc();
    undo(room, stored, 1000);
    says(room, "b", "Ana on b", 2000);
    const ben = await open(stored, room);
    add(ben, "ben", "By Ben");
    await ben.arrive();
    ben.s.undoRedo.flushPending();
    ben.s.undo();
    await ben.s.undoRedo.whenRestored();
    expect(texts(ben.s)).toEqual({ a: "A", b: "Ana on b" });
  });

  it("an undo before the room is there: what it took back does not return, and a teammate's work stays", async () => {
    const room = new Y.Doc();
    says(room, "b", "Ana on b");
    const ben = await open(stored, room);
    add(ben, "gone", "Taken back");
    ben.s.undoRedo.flushPending();
    ben.s.undo();
    await ben.s.undoRedo.whenRestored();
    add(ben, "after", "After the undo");
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ a: "A", b: "Ana on b", after: "After the undo" });
    expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["after"]);
  });

  it("changed between the room's opening and its first answer", async () => {
    const room = new Y.Doc();
    undo(room, slateOf({ a: "A", b: "Ana on b" }));
    says(room, "a", "A");
    const ben = await open(slateOf({ a: "A", b: "B" }), room, { clientID: 1 });
    await ben.joining;
    say(ben, "a", "Ben's words");
    expect(ben.provider.doc.getMap("collabPackages").size).toBe(0);
    add(ben, "ben", "By Ben");
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ a: "Ben's words", b: "Ana on b", ben: "By Ben" });
    expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["ben"]);
  });

  it("another tab brings the room before the relay does: the change stays on the page and goes out once", async () => {
    const room = new Y.Doc();
    undo(room, stored);
    const ben = await open(stored, room);
    add(ben, "ben", "By Ben");
    await ben.joining;
    Y.applyUpdate(ben.provider.doc, Y.encodeStateAsUpdate(room));
    await settle();
    expect(texts(ben.s)).toEqual({ a: "A", b: "B", ben: "By Ben" });
    await ben.arrive();
    await ben.exchange();
    expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["ben"]);
    expect(ben.saves.filter((one) => one.type === "onNodeAdded")).toHaveLength(1);
  });

  it("a long wait with many changes: the room gets where they ended, and nothing is left out", async () => {
    const room = new Y.Doc();
    undo(room, stored);
    let answer = () => {};
    const ben = await open(stored, room, { ask: () => new Promise<void>((r) => { answer = r; }) });
    await settle();
    for (let i = 1; i <= 700; i += 1) {
      if (i <= 520) add(ben, `n${i}`, `Note ${i}`);
      ben.s.broadcast("onNodesMove", { nodes: [{ id: "a", x: i, y: 10 }], dur: 0 });
    }
    expect(ben.s.collab.heldForRoom.length).toBeLessThan(1100);
    answer();
    await ben.arrive();
    expect(Object.keys(texts(ben.s))).toHaveLength(522);
    expect(xOf(ben.s, "a")).toBe(700);
    expect(packages(room).filter((p) => p.type === "onNodesMove")).toHaveLength(1);
    expect(packages(room).filter((p) => p.type === "onNodeAdded")).toHaveLength(520);
  });

  it("a relay that never answers, one that refuses, and a slate with no room", async () => {
    const room = new Y.Doc();
    const never = await open(stored, room);
    await never.joining;
    for (let i = 0; i < 1600; i += 1) say(never, "a", `words ${i}`);
    expect(never.s.collab.heldForRoom.length).toBeLessThan(600);
    expect(never.saves.at(-1)?.texts.a).toBe("words 1599");
    never.s.collab.giveUpOnRelay("Unauthenticated");
    expect(never.s.collab.heldForRoom).toEqual([]);
    const alone: any = new Slate(document.body.appendChild(document.createElement("div")) as any, { id: "s1" } as any);
    await alone.loadJSON(structuredClone(stored), false, true);
    add({ s: alone }, "ben", "By Ben");
    expect(alone.collab.heldForRoom).toEqual([]);
  });

  it("someone who may only view: nothing goes to the room until they may write", async () => {
    const room = new Y.Doc();
    const guest = await open(stored, room, { role: "read" });
    add(guest, "guest", "By a guest");
    await guest.arrive();
    expect(packages(room)).toEqual([]);
    await guest.s.collab.accessChanged();
    await guest.exchange();
    expect(packages(room).map((p) => p.data.id)).toEqual(["guest"]);
  });

  it("an earlier version put back: words in the room from before it are nobody's newer ones", async () => {
    const at = Date.now() - 60_000;
    const room = new Y.Doc();
    says(room, "a", "Before the restore", at - 5000);
    const ben = await open(slateOf({ a: "A", b: "B" }, { collabBaseline: { id: "s1", t: at, c: 0, k: `restored_${at}` } }), room);
    say(ben, "a", "Ben's words");
    await ben.arrive();
    expect(texts(ben.s).a).toBe("Ben's words");
  });
});
