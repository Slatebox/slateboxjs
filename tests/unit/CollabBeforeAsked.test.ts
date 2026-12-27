// What a person changes in the first moments of a page: the app has its slate, and the room is only asked for a tenth of a
// second later (compat-facade.ts). What was changed in between used to be stored and told to nobody, and on a slate opened
// again the room's older words then took its place. The app's own face, real slates and real Yjs documents; `room` is the
// relay's copy, `arrive()` its first answer. No server needed.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { CompatSlate } from "../../src/compat-facade";
import { applySlateOperations } from "../../src/core/SlateOperations";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
const open: any[] = [];
afterEach(() => { for (const s of open.splice(0)) s.destroy(); });

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const note = (id: string, text: string, i: number) => ({ options: { id, text, shape: "rectangle", vectorPath: "rectangle", xPos: 250 * i, yPos: 10, width: 200, height: 80, backgroundColor: "#fff" }, relationships: { associations: [] } });
const slateOf = (words: Record<string, string>): any => ({ options: { id: "s1", name: "Plan" }, shareId: "x", nodes: Object.entries(words).map(([id, text], i) => note(id, text, i)) });
const json = (s: any) => JSON.parse(s.exportJSON());
const texts = (page: any) => Object.fromEntries(json(page.s).nodes.map((n: any) => [n.options.id, n.options.text]));
const xOf = (page: any, id: string) => json(page.s).nodes.find((n: any) => n.options.id === id).options.xPos;
const packages = (room: Y.Doc) => [...room.getMap<any>("collabPackages").values()];
const types = (room: Y.Doc) => packages(room).map((one) => one.type).sort();

const b64 = (text: string) => Buffer.from(text, "utf8").toString("base64url");
const token = (role: string) => ({ token: b64(JSON.stringify({ v: 2, pk: "pk", room: "s1", n: "x", role, exp: Math.floor(Date.now() / 1000) + 900 })) + ".c2ln" });

let last = 100;
/** What a teammate, who has the room, wrote to it. */
function wrote(room: Y.Doc, type: string, data: any, key = `${type}_${++last}`) {
  const d = new Y.Doc();
  d.clientID = ++last;
  Y.applyUpdate(d, Y.encodeStateAsUpdate(room));
  d.getMap<any>("collabPackages").set(key, { type, data, clientID: d.clientID, timestamp: Date.now() });
  Y.applyUpdate(room, Y.encodeStateAsUpdate(d, Y.encodeStateVector(room)));
}

/** A page as the app makes it: the face's slate, drawn from the store, its room not asked for yet. */
async function page(stored: any, room: Y.Doc, { role = "write", ask = async () => {}, more = {} }: { role?: string; ask?: () => Promise<void>; more?: any } = {}) {
  let provider: any = null;
  const told: string[] = [], saves: string[] = [];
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
  const container = document.createElement("div");
  document.body.appendChild(container);
  // (the face's tenth of a second lasts until the test says so)
  const real = window.setTimeout, late: (() => void)[] = [];
  const timer = vi.spyOn(globalThis, "setTimeout").mockImplementation(((fn: any, ms?: number, ...rest: any[]) => (ms === 100 ? late.push(fn) : real(fn, ms, ...rest))) as any);
  const s: any = await new (CompatSlate as any)({ id: "s1", container, allowCollaboration: true, ...more }, {
    onSlateChanged: (pkg: any) => { saves.push(pkg.type); },
    onStoredNotes: () => stored.nodes.map((n: any) => n.options.id),
    onInitCollaboration: async () => { told.push("asked"); await ask(); return { websocketParams: token(role), refreshWebsocketParams: async () => ({ websocketParams: token("write") }) }; },
  }).init();
  timer.mockRestore();
  expect(late).toHaveLength(more.allowCollaboration === false ? 0 : 1);
  const asks = () => late.splice(0).forEach((fn) => fn());
  Object.assign(s.v2.collab.options, { Y, WebsocketProvider: Provider });
  await s.v2.loadJSON(structuredClone(stored), false, true);
  open.push(s);
  const swap = () => {
    Y.applyUpdate(room, Y.encodeStateAsUpdate(provider.doc, Y.encodeStateVector(room)));
    Y.applyUpdate(provider.doc, Y.encodeStateAsUpdate(room, Y.encodeStateVector(provider.doc)));
  };
  const has = async (what: () => unknown) => { for (let i = 0; i < 200 && !what(); i++) await settle(10); expect(what()).toBeTruthy(); };
  return {
    s, v2: s.v2, saves, told, asks,
    get collab() { return s.v2.collab; },
    get provider() { return provider; },
    /** The room is asked for, and the relay's first answer comes; what the page then writes goes out. */
    async arrive() {
      asks();
      await has(() => provider);
      Y.applyUpdate(provider.doc, Y.encodeStateAsUpdate(room, Y.encodeStateVector(provider.doc)));
      provider.emit("sync", true);
      await settle();
      await s.v2.collab.whenApplied();
      swap();
      await settle();
    },
    async exchange() { swap(); await settle(); await s.v2.collab.whenApplied(); },
  };
}
const add = (on: any, id: string, text: string) => on.v2.addNode({ id, text, x: 40, y: 300, width: 200, height: 80 });
const say = (on: any, id: string, text: string) => on.v2.getNode(id).setText(text);
/** What was changed so far is one step of this person's; what follows is the next. */
const step = (on: any) => on.v2.undoRedo.snap(true);
const undo = async (on: any) => { expect(on.v2.undoRedo.undo()).toBe(true); await on.v2.undoRedo.whenRestored(); };
const redo = async (on: any) => { expect(on.v2.undoRedo.redo()).toBe(true); await on.v2.undoRedo.whenRestored(); };
/** Someone who had the slate open all the while, from before any of it was stored. */
async function watching(stored: any, room: Y.Doc) {
  const on = await page(stored, room);
  await on.arrive();
  return on;
}
const empty = slateOf({});

describe("changed before the page has asked for its room", () => {
  it("a note added is with everyone who has the slate open, once, and stored once", async () => {
    const room = new Y.Doc(), ana = await watching(empty, room), ben = await page(empty, room);
    add(ben, "early", "Harbor day");
    await ben.arrive();
    await ana.exchange();
    expect(texts(ana)).toEqual({ early: "Harbor day" });
    expect(texts(ben)).toEqual({ early: "Harbor day" });
    expect(types(room)).toEqual(["onNodeAdded"]);
    expect(ben.saves.filter((type) => type === "onNodeAdded")).toHaveLength(1);
  });

  it("words written on a slate opened again stay, here and with everyone else", async () => {
    const room = new Y.Doc(), stored = slateOf({ a: "Old words", b: "B" });
    wrote(room, "onNodeTextChanged", { id: "a", text: "Old words" }, "node-text:a");
    const ana = await watching(stored, room), ben = await page(stored, room);
    say(ben, "a", "New words");
    await ben.arrive();
    await ana.exchange();
    expect(texts(ben)).toEqual({ a: "New words", b: "B" });
    expect(texts(ana)).toEqual({ a: "New words", b: "B" });
    const next = await page(json(ben.s), room);
    await next.arrive();
    expect(texts(next)).toEqual({ a: "New words", b: "B" });
  });

  it("two pages that both changed something in those moments keep both", async () => {
    const room = new Y.Doc(), stored = slateOf({ a: "A", b: "B" });
    const ana = await page(stored, room), ben = await page(stored, room);
    say(ana, "a", "By Ana");
    add(ana, "ana", "Ana's note");
    say(ben, "b", "By Ben");
    add(ben, "ben", "Ben's note");
    await ana.arrive();
    await ben.arrive();
    await ana.exchange();
    const all = { a: "By Ana", b: "By Ben", ana: "Ana's note", ben: "Ben's note" };
    expect(texts(ana)).toEqual(all);
    expect(texts(ben)).toEqual(all);
  });

  it("two pages of a new slate, both blank, with a note each: both on both, and a move reaches the other", async () => {
    const room = new Y.Doc(), ana = await page(empty, room), ben = await page(empty, room);
    add(ana, "one", "One");
    add(ben, "two", "Two");
    ben.v2.broadcast("onNodesMove", { nodes: [{ id: "two", x: 700, y: 90 }], dur: 0 });
    await ana.arrive();
    await ben.arrive();
    await ana.exchange();
    expect(texts(ana)).toEqual({ one: "One", two: "Two" });
    expect(texts(ben)).toEqual({ one: "One", two: "Two" });
    expect(xOf(ana, "two")).toBe(700);
  });

  it("what a teammate deleted in the meantime does not come back", async () => {
    const room = new Y.Doc(), stored = slateOf({ a: "A", b: "B" });
    wrote(room, "onNodeDeleted", { id: "a" });
    const ben = await page(stored, room);
    ben.v2.broadcast("onNodesMove", { nodes: [{ id: "a", x: 700, y: 90 }], dur: 0 });
    add(ben, "ben", "By Ben");
    await ben.arrive();
    expect(texts(ben)).toEqual({ b: "B", ben: "By Ben" });
    const ana = await page(slateOf({ b: "B" }), room);
    await ana.arrive();
    expect(texts(ana)).toEqual({ b: "B", ben: "By Ben" });
  });

  it("a whole slate in the room is not written over by this page's older copy", async () => {
    const room = new Y.Doc();
    wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(slateOf({ a: "Newer", c: "C" })), removed: ["b"], removedInFull: true });
    const ben = await page(slateOf({ a: "Older", b: "B" }), room);
    add(ben, "ben", "By Ben");
    await ben.arrive();
    expect(texts(ben)).toEqual({ a: "Newer", c: "C", ben: "By Ben" });
    expect(types(room)).toEqual(["onNodeAdded", "onSlateReplaced"]);
  });

  it("an agent's note put on the slate by this page then is with everyone too", async () => {
    const room = new Y.Doc(), ana = await watching(empty, room), ben = await page(empty, room);
    await applySlateOperations(ben.v2, { message: "A note is there.", operations: [{ kind: "add_nodes", count: 1, ids: ["agent"], shape: "rectangle", text: "By the agent", x: 40, y: 300, width: 200, height: 80 }] } as any, {}).applied;
    await ben.arrive();
    await ana.exchange();
    expect(texts(ben)).toEqual({ agent: "By the agent" });
    expect(texts(ana)).toEqual(texts(ben));
  });

  it("only opening a slate tells the room nothing", async () => {
    const room = new Y.Doc(), ana = await page(slateOf({ a: "A" }), room);
    expect(ana.collab.heldForRoom).toEqual([]);
    await ana.arrive();
    expect(types(room)).toEqual([]);
    expect(ana.told).toEqual(["asked"]);
  });
});

describe("undone before the page has its room", () => {
  // (asked: the room was asked for, its connection details have not come)
  describe.each([["not asked for yet", false], ["asked for", true]])("%s", (_name, asked) => {
    async function pages(stored: any = empty) {
      const room = new Y.Doc(), ana = await watching(stored, room);
      let go = () => {};
      const ben = await page(stored, room, { ask: () => (asked ? new Promise<void>((r) => { go = r; }) : Promise.resolve()) });
      if (asked) { ben.asks(); for (let i = 0; i < 200 && !ben.told.length; i++) await settle(10); expect(ben.told).toEqual(["asked"]); }
      else expect(ben.told).toEqual([]);
      return { room, ana, ben, async both() { go(); await ben.arrive(); await ana.exchange(); expect(texts(ana)).toEqual(texts(ben)); return texts(ana); } };
    }

    it("the note before the undone one still reaches everyone, the undone one nobody", async () => {
      const { room, ben, both } = await pages();
      add(ben, "one", "Harbor day");
      step(ben);
      add(ben, "two", "Not this");
      await undo(ben);
      expect(await both()).toEqual({ one: "Harbor day" });
      expect(types(room)).toEqual(["onNodeAdded"]);
    });

    it("the only note, undone: nobody hears of it", async () => {
      const { room, ben, both } = await pages();
      add(ben, "one", "Not this");
      await undo(ben);
      expect(await both()).toEqual({});
      expect(types(room)).toEqual([]);
    });

    it("undone and done again: it is with everyone, once", async () => {
      const { room, ben, both } = await pages();
      add(ben, "one", "One");
      step(ben);
      add(ben, "two", "Two");
      step(ben);
      add(ben, "three", "Three");
      await undo(ben);
      await undo(ben);
      await redo(ben);
      expect(await both()).toEqual({ one: "One", two: "Two" });
      expect(types(room)).toEqual(["onNodeAdded", "onNodeAdded"]);
    });

    it("undone, done again and undone; then something else instead", async () => {
      const { ben, both } = await pages();
      add(ben, "one", "One");
      step(ben);
      add(ben, "two", "Two");
      await undo(ben);
      await redo(ben);
      await undo(ben);
      add(ben, "three", "Three");
      step(ben);
      add(ben, "four", "Four");
      await undo(ben);
      expect(await both()).toEqual({ one: "One", three: "Three" });
    });

    it("words changed twice, the second time undone: everyone has the first change", async () => {
      const { ben, both } = await pages(slateOf({ a: "A", b: "B" }));
      say(ben, "a", "First change");
      step(ben);
      say(ben, "a", "Second change");
      await undo(ben);
      expect(await both()).toEqual({ a: "First change", b: "B" });
    });

    it("a note taken away and the undo of it: it stays with everyone, and in its place", async () => {
      const { ana, ben, both } = await pages(slateOf({ a: "A", b: "B" }));
      add(ben, "one", "One");
      step(ben);
      ben.v2.removeNode("b");
      await undo(ben);
      expect(await both()).toEqual({ a: "A", b: "B", one: "One" });
      expect(xOf(ana, "b")).toBe(xOf(ben, "b"));
    });

    it("a note of the store that a teammate changed meanwhile keeps their words", async () => {
      const { room, ben, both } = await pages(slateOf({ a: "A", b: "B" }));
      wrote(room, "onNodeTextChanged", { id: "b", text: "Ana's words" }, "node-text:b");
      add(ben, "one", "One");
      step(ben);
      add(ben, "two", "Two");
      await undo(ben);
      expect(await both()).toEqual({ a: "A", b: "Ana's words", one: "One" });
    });

    it("an undo once the room is there takes back the last step, for everyone", async () => {
      const { ana, ben, both } = await pages();
      add(ben, "one", "One");
      step(ben);
      add(ben, "two", "Two");
      expect(await both()).toEqual({ one: "One", two: "Two" });
      await undo(ben);
      await ben.exchange();
      await ana.exchange();
      expect(texts(ben)).toEqual({ one: "One" });
      expect(texts(ana)).toEqual({ one: "One" });
      await redo(ben);
      await ben.exchange();
      await ana.exchange();
      expect(texts(ana)).toEqual({ one: "One", two: "Two" });
    });

    it("undone before the room is there, done again after", async () => {
      const { ana, ben, both } = await pages();
      add(ben, "one", "One");
      step(ben);
      add(ben, "two", "Two");
      await undo(ben);
      expect(await both()).toEqual({ one: "One" });
      await redo(ben);
      await ben.exchange();
      await ana.exchange();
      expect(texts(ben)).toEqual({ one: "One", two: "Two" });
      expect(texts(ana)).toEqual({ one: "One", two: "Two" });
    });
  });
});

describe("a page that gets no room", () => {
  it("closed in those moments: nothing is held any more, and nothing is written to the room after", async () => {
    const room = new Y.Doc(), ben = await page(empty, room);
    add(ben, "early", "Harbor day");
    open.splice(0);
    ben.s.destroy();
    ben.asks();
    await settle(200);
    expect(ben.collab.heldForRoom).toEqual([]);
    if (ben.provider) { ben.provider.emit("sync", true); await ben.exchange(); }
    expect(types(room)).toEqual([]);
  });

  it("collaboration off: nothing is held for a room that never comes", async () => {
    const room = new Y.Doc(), ben = await page(empty, room, { more: { allowCollaboration: false } });
    add(ben, "early", "Harbor day");
    await settle(200);
    expect(ben.collab.heldForRoom).toEqual([]);
    expect(ben.saves).toContain("onNodeAdded");
  });

  it("someone who may only view: what they added goes nowhere until they may write, then once", async () => {
    const room = new Y.Doc(), ana = await watching(empty, room), ben = await page(empty, room, { role: "read" });
    add(ben, "early", "Harbor day");
    await ben.arrive();
    expect(types(room)).toEqual([]);
    await ben.collab.accessChanged();
    await ben.exchange();
    await ana.exchange();
    expect(texts(ana)).toEqual({ early: "Harbor day" });
    expect(types(room)).toEqual(["onNodeAdded"]);
  });
});
