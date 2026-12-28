// What a person changes before their page has its live room. The slate can be edited as soon as it is drawn; the room is
// there a moment later, or much later on a slow connection. Those changes used to reach the host's save only: nobody else
// saw them, and where the room held a whole slate (someone's undo) the page was drawn again without them and saved so.
// Real slates and Yjs documents; `room` is the relay's copy, `arrive()` its first answer. No server needed.
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { applySlateOperations } from "../../src/core/SlateOperations";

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
/** The notes a whole slate in the room names as gone, or null when it does not say that these are all. */
const named = ({ data }: any): string[] | null => (data.removedInFull ? data.removed : null);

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
/** Entries no page of ours writes: empty ones, ones that are no object, ones without what their kind needs. */
const hollow = (room: Y.Doc) => {
  [null, 7, "x", true, [], {}].forEach((value, i) => room.getMap<any>("collabPackages").set(`hollow-${i}`, value));
  for (const type of ["onNodeTextChanged", "onNodeAdded", "onNodeDeleted"]) wrote(room, type, null);
};
const undo = (room: Y.Doc, slate: any, at?: number) => wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(slate) }, at);

/** One browser: the slate it loaded from the store, its room asked for and not there yet. */
async function open(stored: any, room: Y.Doc, { clientID = ++last, role = "write", ask = async () => {}, seen, taken, keepsSaves = true, server = () => stored.nodes.map((n: any) => n.options.id) }: { clientID?: number; role?: string; ask?: () => Promise<void>; seen?: (id: string, text: string) => boolean; server?: () => string[] | null; taken?: string[]; keepsSaves?: boolean } = {}) {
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
    ...(seen && { onWordsSeen: seen }),
    onStoredNotes: server,
    ...(taken && { onTakenAway: () => taken }),
    onSlateChanged: (pkg: any) => { if (keepsSaves) saves.push({ type: pkg.type, action: pkg.data?.action, texts: texts(s) }); },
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
      expect(room.getMap<any>("collabPackages").get("node-text:a").data.text).toBe("Ana's newer words");
    }
  });

  it("a note added here that a teammate saw in the store and wrote on keeps their words, for whoever comes later too", async () => {
    for (const whole of [false, true]) {
      const room = new Y.Doc();
      if (whole) undo(room, stored, 1000);
      says(room, "ben", "Ana on Ben's note", 2000);
      const ben = await open(stored, room);
      add(ben, "ben", "By Ben");
      await ben.arrive();
      const later = await open(stored, room);
      await later.arrive();
      for (const { s } of [ben, later]) expect(texts(s)).toEqual({ a: "A", b: "B", ben: "Ana on Ben's note" });
    }
  });

  // After work offline the app stores it first and tells the room after, so the next page loads words the room does not have
  // yet: the room's are the old ones, and only the host knows that this person had them before.
  describe("with the store ahead of the room after work offline", () => {
    const mine = slateOf({ a: "Written offline", b: "B" });
    const seen = (id: string, text: string) => id === "a" && text === "Before";
    const start = async (whole: boolean, knows = true) => {
      const room = new Y.Doc();
      if (whole) undo(room, slateOf({ a: "Before", b: "B" }), 1000);
      says(room, "a", "Before", 2000);
      return { room, ben: await open(mine, room, knows ? { seen } : {}) };
    };

    it.each([false, true])("the room's old words are not saved over the newest (a whole slate in the room: %s)", async (whole) => {
      const { room, ben } = await start(whole);
      say(ben, "a", "The newest");
      await settle();
      await ben.arrive();
      expect(texts(ben.s).a).toBe("The newest");
      expect(ben.saves.map((one) => one.texts.a).filter((text) => text !== "The newest")).toEqual([]);
      const ana = await open(mine, room);
      await ana.arrive();
      expect(texts(ana.s).a).toBe("The newest");
    });

    it.each([false, true])("a note they deleted does not come back (a whole slate in the room: %s)", async (whole) => {
      const { room, ben } = await start(whole);
      ben.s.removeNode("a");
      await settle();
      await ben.arrive();
      expect(texts(ben.s)).toEqual({ b: "B" });
      expect(ben.saves.map((one) => one.texts.a).filter(Boolean)).toEqual([]);
      const ana = await open(slateOf({ b: "B" }), room);
      await ana.arrive();
      expect(texts(ana.s)).toEqual({ b: "B" });
    });

    it("with a host that does not know, the page shows the room's words and saves none of them", async () => {
      for (const step of ["type", "delete"]) {
        const { ben } = await start(false, false);
        if (step === "type") say(ben, "a", "The newest");
        else ben.s.removeNode("a");
        await settle();
        const before = ben.saves.length;
        await ben.arrive();
        expect(texts(ben.s).a).toBe("Before");
        expect(ben.saves.slice(before)).toEqual([]);
      }
    });
  });

  it("with nothing to tell what this person saw, a teammate's words stay", async () => {
    const room = new Y.Doc();
    says(room, "a", "Ana's words");
    const ben = await open(stored, room);
    ben.s.undoRedo.undoStack.length = 0;
    say(ben, "a", "Ben's words");
    await ben.arrive();
    expect(texts(ben.s).a).toBe("Ana's words");
  });

  it("older words and an older move in the room, and no whole slate: this person's page and its saves keep theirs", async () => {
    const room = new Y.Doc();
    says(room, "a", "A", 1000);
    wrote(room, "onNodesMove", { nodes: [{ id: "a", x: 5, y: 10 }], dur: 0 }, 2000);
    const ben = await open(stored, room);
    say(ben, "a", "Ben's words");
    ben.s.getNode("a").position(700, 10);
    ben.s.broadcast("onNodesMove", { nodes: [{ id: "a", x: 700, y: 10 }], dur: 0 });
    await ben.arrive();
    expect([texts(ben.s).a, xOf(ben.s, "a")]).toEqual(["Ben's words", 700]);
    add(ben, "next", "Next");
    await settle();
    expect(ben.saves.at(-1)?.texts).toEqual({ a: "Ben's words", b: "B", next: "Next" });
  });

  it.each(["before", "after"])("the room answers %s the slate has finished opening", async (when) => {
    const room = new Y.Doc();
    undo(room, stored, 1000);
    says(room, "b", "Ana on b", 2000);
    const ben = await open(stored, room);
    let opened = () => {};
    ben.s.opening = new Promise<void>((ok) => { opened = () => { ben.s.opening = null; ok(); }; });
    add(ben, "ben", "By Ben");
    if (when === "after") opened();
    const arriving = ben.arrive();
    await settle();
    if (when === "before") {
      expect(packages(room).filter((p) => p.type === "onNodeAdded")).toEqual([]);
      add(ben, "ben2", "By Ben, still opening");
      opened();
    }
    await arriving;
    await settle(200);
    await ben.exchange();
    const all = { a: "A", b: "Ana on b", ben: "By Ben", ...(when === "before" && { ben2: "By Ben, still opening" }) };
    expect(texts(ben.s)).toEqual(all);
    const ana = await open(stored, room);
    await ana.arrive();
    expect(texts(ana.s)).toEqual(all);
  });

  it.each(["write", "read"])("a pass renewed before the room's first answer writes nothing yet, and a teammate's words still win then (the first one: %s)", async (role) => {
    const room = new Y.Doc();
    says(room, "a", "Ana's newer words");
    const ben = await open(stored, room, { clientID: 2 ** 31, role });
    say(ben, "a", "Ben's words");
    add(ben, "ben", "By Ben");
    await ben.joining;
    await ben.s.collab.accessChanged();
    expect(ben.provider.doc.getMap("collabPackages").size).toBe(0);
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ a: "Ana's newer words", b: "B", ben: "By Ben" });
    expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["ben"]);
  });

  it("a deletion counts only as the last word on a note, and not from before a version that was put back", async () => {
    const at = Date.now() - 60_000;
    const back = new Y.Doc();
    wrote(back, "onNodeDeleted", { id: "a" }, at - 5000);
    const one = await open(slateOf({ a: "A", b: "B" }, { collabBaseline: { id: "s1", t: at, c: 0, k: `restored_${at}` } }), back);
    say(one, "a", "Ben's words");
    await one.arrive();
    expect(texts(one.s).a).toBe("Ben's words");
    const again = new Y.Doc();
    wrote(again, "onNodeDeleted", { id: "a" }, 1000);
    wrote(again, "onNodeAdded", { id: "a", nodeOptions: note("a", "A", 0).options }, 2000);
    const two = await open(stored, again);
    say(two, "a", "Ben's words");
    await two.arrive();
    expect(texts(two.s).a).toBe("Ben's words");
  });

  // A page that closed before it had the room: its note is in the store, and the room never heard of it.
  describe("opened after a page that closed before it had the room", () => {
    const withBen = () => slateOf({ a: "A", b: "B", ben: "By Ben" }, {}, { ben: [line("ben", "a")] });
    const reads = async (from: any, room: Y.Doc) => {
      const page = await open(from, room);
      await page.arrive();
      return page;
    };

    it("the note stays, with its line, where the room holds a whole slate that never had it; what was undone or deleted does not come back", async () => {
      const room = new Y.Doc();
      const ana = await reads(slateOf({ a: "A", b: "B", old: "Old" }), room);
      ana.s.removeNode("old");
      await settle();
      add(ana, "undone", "Undone");
      await settle();
      await ana.s.undoRedo.undo();
      await settle(200);
      say(ana, "b", "Ana on b");
      await ana.exchange();
      expect(packages(room).filter((p) => p.type === "onSlateReplaced").map((p) => [...named(p)!].sort())).toEqual([["old", "undone"]]);
      expect(packages(room).filter((p) => p.type === "onNodeDeleted")).toEqual([]);
      const stored = withBen();
      stored.nodes.push(note("old", "Old", 4), note("undone", "Undone", 5));
      const next = await reads(stored, room);
      expect(texts(next.s)).toEqual({ a: "A", b: "Ana on b", ben: "By Ben" });
      expect(lines(next.s)).toEqual(["ben->a"]);
      expect(next.saves.filter((one) => !one.texts.ben)).toEqual([]);
      add(next, "more", "More");
      await settle();
      expect(next.saves.at(-1)?.texts).toEqual({ a: "A", b: "Ana on b", ben: "By Ben", more: "More" });
    });

    it("it is in the room again, once, with its line: a teammate who has the slate open sees it, also when two open it together", async () => {
      const room = new Y.Doc();
      const ana = await reads(stored, room);
      wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: [], removedInFull: true });
      await ana.exchange();
      const from = withBen();
      from.nodes[2].relationships.associations.push(line("ben", "b"));
      wrote(room, "onNodeDeleted", { id: "b" });
      const two = [await open(from, room), await open(from, room)];
      await Promise.all(two.map((page) => page.arrive()));
      for (const page of [...two, ana, ...two]) await page.exchange();
      for (const { s } of [...two, ana]) {
        expect(json(s).nodes.map((n: any) => n.options.text)).toEqual(["A", "By Ben"]);
        expect(lines(s)).toEqual(["ben->a"]);
      }
      expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["ben"]);
      // and it is a note like any other: deleted, it is gone for all
      ana.s.removeNode("ben");
      await settle();
      for (const page of [ana, ...two]) await page.exchange();
      for (const { s } of two) expect(texts(s)).toEqual({ a: "A" });
      expect(texts((await reads(from, room)).s).ben).toBeUndefined();
    });

    it("empty entries in the room are passed over: a note is kept, what was changed before the join stays, and an undo reaches everyone", async () => {
      const room = new Y.Doc();
      wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: [], removedInFull: true });
      hollow(room);
      const ana = await open(withBen(), room);
      add(ana, "ana", "By Ana");
      await ana.arrive();
      expect(texts(ana.s)).toEqual({ a: "A", b: "B", ben: "By Ben", ana: "By Ana" });
      ana.s.undoRedo.flushPending();
      ana.s.removeNode("b");
      await settle();
      await ana.s.undoRedo.undo();
      await settle(200);
      hollow(room);
      await ana.exchange();
      expect(texts((await reads(stored, room)).s)).toEqual({ a: "A", b: "B", ben: "By Ben", ana: "By Ana" });
    });

    it("what someone deleted does not come back after two undos, each of which cleared the room", async () => {
      const room = new Y.Doc();
      const ana = await reads(withBen(), room);
      ana.s.removeNode("ben");
      await settle();
      for (const text of ["one", "two"]) {
        ana.s.undoRedo.flushPending();
        say(ana, "a", text);
        await settle();
        await ana.s.undoRedo.undo();
        await settle(200);
        await ana.exchange();
      }
      expect(packages(room).map((p) => p.type)).toEqual(["onSlateReplaced"]);
      expect(named(packages(room)[0])).toEqual(["ben"]);
      expect(texts((await reads(withBen(), room)).s)).toEqual({ a: "A", b: "B" });
    });

    it("only what the server has just handed over is kept: not a copy kept on the device, nor for a host that does not say", async () => {
      for (const server of [() => null, undefined, () => ["a", "b"]]) {
        const room = new Y.Doc();
        wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: [], removedInFull: true }, 1000);
        const page = await open(withBen(), room, { server: server as any ?? (() => undefined) });
        await page.arrive();
        expect(texts(page.s)).toEqual({ a: "A", b: "B" });
        expect(packages(room).filter((p) => p.type === "onNodeAdded")).toEqual([]);
      }
    });

    it("a list that is not whole is none, for the next one too: after an older page's, one that names a single step, too long, or written before the room was heard", async () => {
      const after = async (first: any, before = () => {}) => {
        const room = new Y.Doc();
        if (first) wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), ...first }, 1000);
        const ana = await open(stored, room);
        await ana.arrive();
        before();
        say(ana, "a", "Ana on a");
        await settle();
        await ana.s.undoRedo.undo();
        await settle(200);
        await ana.exchange();
        const [gone] = packages(room).filter((p) => p.type === "onSlateReplaced").map(named);
        return { gone, next: texts((await reads(withBen(), room)).s) };
      };
      const many = Array.from({ length: 2001 }, (_, i) => `n${i}`);
      for (const first of [{}, { removed: ["c"] }, { removed: many, removedInFull: true }, { removed: "ben", removedInFull: true }]) expect(await after(first)).toEqual({ gone: null, next: { a: "A", b: "B" } });
      // what is no ordinary id is passed over
      expect(await after({ removed: ["c", 7, null, "", "x".repeat(129), { id: "a" }], removedInFull: true })).toEqual({ gone: ["c"], next: { a: "A", b: "B", ben: "By Ben" } });
      const room = new Y.Doc();
      const early = await open(stored, room);
      await early.joining;
      say(early, "a", "Early");
      await settle();
      await early.s.undoRedo.undo();
      await settle(200);
      expect([...early.provider.doc.getMap("collabPackages").values()].map((p: any) => [p.type, named(p)])).toEqual([["onSlateReplaced", null]]);
    });

    it("an earlier version put back: what the host says it takes away is gone, also for who opens with the old store", async () => {
      const room = new Y.Doc();
      const ana = await reads(withBen(), room);
      const snapshot = JSON.stringify(stored);
      await ana.s.ownStep(() => ana.s.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot } } as any));
      (ana.s as any).undoRedo.undoStack.length = 0;
      ana.s.broadcast("onSlateReplaced", { action: "restored", snapshot, removed: ["ben"] });
      await settle();
      await ana.exchange();
      expect(named(packages(room).find((p) => p.type === "onSlateReplaced"))).toEqual(["ben"]);
      expect(texts((await reads(withBen(), room)).s)).toEqual({ a: "A", b: "B" });
      // a host that does not say: nobody guesses
      ana.s.broadcast("onSlateReplaced", { action: "restored", snapshot });
      await settle();
      await ana.exchange();
      expect(named(packages(room).find((p) => p.type === "onSlateReplaced"))).toBeNull();
    });

    // (roster-reviewer's cases)
    it.each(["the whole slate the app draws again", "an undo"])("a note deleted offline, in a page that closed, stays gone for who has the slate open and for who opens it before it is saved: %s", async (how) => {
      const room = new Y.Doc();
      const ana = await reads(withBen(), room);
      const back = await open(stored, room, { taken: ["ben"] });
      await back.arrive();
      if (how === "an undo") {
        say(back, "a", "again");
        await settle();
        await back.s.undoRedo.undo();
      } else {
        const snapshot = JSON.stringify(stored);
        await back.s.ownStep(() => back.s.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot } } as any));
        back.s.broadcast("onSlateReplaced", { action: "offline-changes", snapshot, removed: [] });
      }
      await settle(200);
      await back.exchange();
      await ana.exchange();
      for (const { s } of [ana, await reads(withBen(), room), back]) expect(texts(s)).toEqual({ a: "A", b: "B" });
    });

    it("a note added and taken away in one step, by a host that does not say so, is named all the same", async () => {
      const room = new Y.Doc();
      const ana = await reads(stored, room);
      add(ana, "ben", "By Ana");
      ana.s.broadcast("onSlateReplaced", { action: "style", snapshot: JSON.stringify(stored) });
      expect(named([...ana.provider.doc.getMap("collabPackages").values()].find((p: any) => p.type === "onSlateReplaced"))).toEqual(["ben"]);
      await settle();
      await ana.exchange();
      expect(texts((await reads(withBen(), room)).s)).toEqual({ a: "A", b: "B" });
    });

    it("a note deleted offline that a whole slate has after all (a teammate wrote on it since) is not named as gone", async () => {
      const room = new Y.Doc();
      const back = await open(withBen(), room, { taken: ["ben", "other"] });
      await back.arrive();
      const snapshot = JSON.stringify(withBen());
      back.s.broadcast("onSlateReplaced", { action: "offline-changes", snapshot, removed: ["ben", "other"] });
      await settle();
      await back.exchange();
      expect(named(packages(room).find((p) => p.type === "onSlateReplaced"))).toEqual(["other"]);
      expect(texts((await reads(withBen(), room)).s).ben).toBe("By Ben");
    });

    it("an earlier version put back a moment after a step that added a note: the note goes for a teammate too", async () => {
      const room = new Y.Doc();
      const [ana, ben] = [await reads(stored, room), await reads(stored, room)];
      await ana.s.ownStep(() => add(ana, "kept", "Kept"));
      await settle();
      await ana.exchange();
      await ben.exchange();
      expect(texts(ben.s).kept).toBe("Kept");
      const snapshot = JSON.stringify(stored);
      await ana.s.ownStep(() => ana.s.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot } } as any));
      ana.s.broadcast("onSlateReplaced", { action: "restored", snapshot, removed: ["kept"] });
      await settle();
      await ana.exchange();
      await ben.exchange();
      for (const { s } of [ben, await reads(slateOf({ a: "A", b: "B", kept: "Kept" }), room)]) expect(texts(s)).toEqual({ a: "A", b: "B" });
    });

    it("who may only read puts nothing back, not when they may write later either: it may be deleted by then", async () => {
      const room = new Y.Doc();
      wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: [], removedInFull: true }, 1000);
      const reader = await open(withBen(), room, { role: "read" });
      await reader.arrive();
      expect(texts(reader.s)).toEqual({ a: "A", b: "B" });
      const ana = await reads(withBen(), room);
      await reader.exchange();
      expect(texts(reader.s).ben).toBe("By Ben");
      ana.s.removeNode("ben");
      await settle();
      await ana.exchange();
      await reader.exchange();
      await reader.s.collab.accessChanged();
      await settle();
      await reader.arrive();
      await ana.exchange();
      for (const { s } of [reader, ana]) expect(texts(s)).toEqual({ a: "A", b: "B" });
    });

    it("a note that is there again leaves the list", async () => {
      const room = new Y.Doc();
      const ana = await reads(stored, room);
      add(ana, "c", "C");
      await settle();
      const gone = async (step: "undo" | "redo") => {
        await ana.s.undoRedo[step]();
        await settle(200);
        await ana.exchange();
        return packages(room).filter((p) => p.type === "onSlateReplaced").map(named);
      };
      expect(await gone("undo")).toEqual([["c"]]);
      expect(await gone("redo")).toEqual([[]]);
    });

    it("a later whole slate names what an earlier one did, less what is back", async () => {
      const room = new Y.Doc();
      wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(slateOf({ a: "A", b: "B" })), removed: ["c", "d"], removedInFull: true }, 1000);
      const ana = await reads(stored, room);
      add(ana, "d", "D is back");
      await settle();
      ana.s.undoRedo.flushPending(); // (a step of its own)
      say(ana, "a", "Ana on a");
      await settle();
      await ana.s.undoRedo.undo();
      await settle(200);
      await ana.exchange();
      expect(texts(ana.s)).toEqual({ a: "A", b: "B", d: "D is back" });
      expect(packages(room).filter((p) => p.type === "onSlateReplaced").map(named)).toEqual([["c"]]);
    });

    it("a note deleted since, and one a whole slate without the list lacks, are not drawn again", async () => {
      const deleted = new Y.Doc();
      wrote(deleted, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: [], removedInFull: true }, 1000);
      wrote(deleted, "onNodeDeleted", { id: "ben" }, 2000);
      expect(texts((await reads(withBen(), deleted)).s)).toEqual({ a: "A", b: "B" });
      const older = new Y.Doc();
      undo(older, stored, 1000);
      expect(texts((await reads(withBen(), older)).s)).toEqual({ a: "A", b: "B" });
    });

    it("with changes of the next person's own before the join: each note is there once", async () => {
      const room = new Y.Doc();
      wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: ["gone"], removedInFull: true }, 1000);
      const cy = await open(withBen(), room);
      add(cy, "cy", "By Cy");
      say(cy, "ben", "Cy on Ben's");
      cy.s.removeNode("b");
      await cy.arrive();
      expect(json(cy.s).nodes.map((n: any) => n.options.text).sort()).toEqual(["A", "By Cy", "Cy on Ben's"]);
      const saved = json(cy.s);
      const ana = await reads(saved, room);
      expect(json(ana.s).nodes.map((n: any) => n.options.text).sort()).toEqual(["A", "By Cy", "Cy on Ben's"]);
    });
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

  it("a note added here that a teammate deleted, whose deletion an undo then took out of the room, stays deleted", async () => {
    const room = new Y.Doc();
    wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(stored), removed: ["ben"], removedInFull: true });
    const ben = await open(stored, room);
    add(ben, "ben", "By Ben");
    add(ben, "ben2", "Also by Ben");
    await ben.arrive();
    expect(texts(ben.s)).toEqual({ a: "A", b: "B", ben2: "Also by Ben" });
    expect(packages(room).filter((p) => p.type === "onNodeAdded").map((p) => p.data.id)).toEqual(["ben2"]);
  });

  // (offline-reviewer's cases)
  it.each([["typed on it", false], ["typed on it", true], ["with it", false], ["with it", true]])("a note that went and came back with a teammate's words, %s (a whole slate in the room: %s): theirs stay, whether this person deleted or reworded it", async (how, whole) => {
    for (const step of ["delete", "type"]) {
      const room = new Y.Doc();
      if (whole) wrote(room, "onSlateReplaced", { action: "undo", snapshot: JSON.stringify(slateOf({ b: "B" })), removed: ["a"], removedInFull: true }, 1000);
      else wrote(room, "onNodeDeleted", { id: "a" }, 1000);
      wrote(room, "onNodeAdded", { id: "a", nodeOptions: note("a", how === "with it" ? "Ana's" : "A", 0).options }, 2000);
      if (how !== "with it") says(room, "a", "Ana's", 3000);
      const ana = await open(slateOf({ a: "Ana's", b: "B" }), room);
      await ana.arrive();
      const ben = await open(stored, room);
      if (step === "delete") ben.s.removeNode("a");
      else say(ben, "a", "Ben's");
      await settle();
      await ben.arrive();
      await ana.exchange();
      for (const { s } of [ben, ana, await open(slateOf({ b: "B" }), room).then(async (page) => { await page.arrive(); return page; })]) expect([step, texts(s)]).toEqual([step, { a: "Ana's", b: "B" }]);
    }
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

  // (roster-reviewer's cases)
  it.each([false, true])("two effects, or two facts, of one note set one after the other both count (a whole slate in the room: %s)", async (whole) => {
    const room = new Y.Doc();
    if (whole) undo(room, stored);
    const ben = await open(stored, room);
    const make = (pkg: any) => { ben.s.collab.exe(pkg); ben.s.collab.send(pkg); };
    const now = () => { const { filters, sbRole, sbPart } = json(ben.s).nodes.find((n: any) => n.options.id === "a").options; return { filters, sbRole, sbPart }; };
    for (const apply of ["vect", "text"]) make({ type: "onNodeEffectChanged", data: { id: "a", filter: { apply, id: "dropShadow" } } });
    for (const options of [{ sbRole: "title" }, { sbPart: "p1" }]) make({ type: "onNodeOptionsChanged", data: { id: "a", options } });
    const before = now();
    await ben.arrive();
    expect(packages(room).filter((p) => /Effect|Options/.test(p.type)).map((p) => p.data.filter?.apply ?? Object.keys(p.data.options)[0])).toEqual(["vect", "text", "sbRole", "sbPart"]);
    expect(now()).toEqual(before);
  });

  it("this person's own earlier words, which a teammate saw in the store before an undo, are nobody else's", async () => {
    const room = new Y.Doc();
    const ben = await open(stored, room);
    say(ben, "a", "one");
    say(ben, "a", "one two");
    undo(room, slateOf({ a: "one", b: "B" }));
    await ben.arrive();
    expect(texts(ben.s).a).toBe("one two");
  });

  it("words this person read while they waited, and then changed, were seen", async () => {
    const room = new Y.Doc();
    says(room, "a", "Ana's newer words");
    const ben = await open(stored, room);
    await ben.joining;
    say(ben, "b", "Ben on b");
    Y.applyUpdate(ben.provider.doc, Y.encodeStateAsUpdate(room));
    await settle();
    await ben.s.collab.whenApplied();
    expect(texts(ben.s).a).toBe("Ana's newer words");
    say(ben, "a", "Ben, having read Ana");
    wrote(room, "onNodesMove", { nodes: [{ id: "b", x: 400, y: 10 }], dur: 0 }); // (and something new comes with the answer)
    await ben.arrive();
    expect([texts(ben.s).a, room.getMap<any>("collabPackages").get("node-text:a").data.text]).toEqual(["Ben, having read Ana", "Ben, having read Ana"]);
  });

  it("words typed with the room, and more once the page may only read, are one person's when it may write again", async () => {
    const room = new Y.Doc();
    const ben = await open(stored, room);
    await ben.arrive();
    say(ben, "a", "typed live");
    await settle();
    ben.s.collab.role = "read";
    say(ben, "a", "typed live, and more");
    await ben.s.collab.accessChanged();
    await ben.exchange();
    expect([texts(ben.s).a, room.getMap<any>("collabPackages").get("node-text:a").data.text]).toEqual(["typed live, and more", "typed live, and more"]);
  });

  it("a long wait with many changes: the room gets where they ended, and nothing is left out", async () => {
    const room = new Y.Doc();
    undo(room, stored);
    let answer = () => {};
    // (its saves are not looked at: each is a copy of the whole slate, and 1220 of them took most of this test's time)
    const ben = await open(stored, room, { ask: () => new Promise<void>((r) => { answer = r; }), keepsSaves: false });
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

  it("someone who may only view and undoes: their whole slate never goes out, also once they may write", async () => {
    const room = new Y.Doc();
    const guest = await open(stored, room, { role: "read" });
    add(guest, "taken", "Taken back");
    await settle();
    await guest.arrive();
    await guest.s.undoRedo.undo();
    await settle(200);
    add(guest, "guest", "By a guest");
    await settle();
    await guest.exchange();
    expect(packages(room)).toEqual([]);
    await guest.s.collab.accessChanged();
    await guest.exchange();
    expect(packages(room).map((p) => [p.type, p.data.id])).toEqual([["onNodeAdded", "guest"]]);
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

describe("entries in the room that say nothing", () => {
  const stored = slateOf({ a: "A", b: "B" });

  it("everyone else still draws, saves, undoes and joins", async () => {
    const room = new Y.Doc();
    const ana = await open(stored, room), ben = await open(stored, room);
    await ana.arrive();
    await ben.arrive();
    hollow(room);
    // (an older page's words, under a name of their own and with their color: moved to the note's one entry by the next words)
    wrote(room, "onNodeTextChanged", { id: "b", text: "Older words", fontColor: "#ff0000" }, Date.now() - 1000);
    for (const page of [ana, ben]) await page.exchange();
    expect(texts(ben.s)).toEqual({ a: "A", b: "Older words" });

    say(ana, "a", "Ana's words");
    say(ana, "b", "Ana on b");
    add(ana, "ana", "By Ana");
    await settle();
    expect(ana.saves.at(-1)!.texts).toEqual({ a: "Ana's words", b: "Ana on b", ana: "By Ana" });
    for (const page of [ana, ben]) await page.exchange();
    expect(texts(ben.s)).toEqual({ a: "Ana's words", b: "Ana on b", ana: "By Ana" });

    say(ben, "a", "Ben's words");
    ben.s.removeNode("ana");
    await settle();
    expect(ben.saves.at(-1)!.texts).toEqual({ a: "Ben's words", b: "Ana on b" });
    for (const page of [ben, ana]) await page.exchange();
    expect(texts(ana.s)).toEqual({ a: "Ben's words", b: "Ana on b" });

    const late = await open(stored, room);
    await late.arrive();
    expect(texts(late.s)).toEqual({ a: "Ben's words", b: "Ana on b" });
    expect(json(late.s).nodes.find((n: any) => n.options.id === "b").options.fontColor).toBe("#ff0000");

    const empty = () => [...room.getMap<any>("collabPackages")].filter(([, value]) => value === null);
    expect(empty()).toHaveLength(1);
    await ben.s.undoRedo.undo();
    await settle(200);
    const undone = texts(ben.s);
    expect(undone.ana).toBe("By Ana");
    for (const page of [ben, ana, late]) await page.exchange();
    for (const { s } of [ana, late]) expect(texts(s)).toEqual(undone);
    // (a whole slate takes the place of what the room held, these too)
    expect(empty()).toEqual([]);
  });
});

// (a plan is one step of the history: SlateOperations.ts. This one takes b away and brings two notes with a line)
describe("a plan drawn, then one Undo", () => {
  const stored = slateOf({ a: "A", b: "B" }, {}, { a: [line("a", "b")] });
  const plan = {
    message: "Laid out again.",
    operations: [
      { kind: "delete_nodes", target: { ids: ["b"] } },
      ...["p1", "p2"].map((id, i) => ({ kind: "add_nodes", count: 1, ids: [id], shape: "rectangle", text: id, x: 10 + 300 * i, y: 300, width: 200, height: 80 })),
      { kind: "connect_nodes", from: { ids: ["p1"] }, to: { ids: ["p2"] }, ids: ["p1->p2"] },
    ],
  } as any;
  const draw = async (page: any) => {
    await applySlateOperations(page.s, structuredClone(plan), {}).applied;
    await settle(300);
    expect(Object.keys(texts(page.s)).sort()).toEqual(["a", "p1", "p2"]);
  };
  const back = async (page: any) => { await page.s.undoRedo.undo(); await page.s.undoRedo.whenRestored(); await settle(300); };

  it("before the page has its room: it neither comes back nor takes anything from the others", async () => {
    const room = new Y.Doc();
    const ana = await open(stored, room);
    await ana.arrive();
    add(ana, "ana", "By Ana");
    await settle();
    await ana.exchange();
    const ben = await open(stored, room);
    await draw(ben);
    await back(ben);
    expect(texts(ben.s)).toEqual({ a: "A", b: "B" });
    await ben.arrive();
    await ana.exchange();
    const late = await open(stored, room);
    await late.arrive();
    for (const { s } of [ben, ana, late]) {
      expect(texts(s)).toEqual({ a: "A", b: "B", ana: "By Ana" });
      expect(lines(s)).toEqual(["a->b"]);
    }
  });

  it("before the page has its room, and not undone: everyone has it, once", async () => {
    const room = new Y.Doc();
    const ana = await open(stored, room);
    await ana.arrive();
    const ben = await open(stored, room);
    await draw(ben);
    await ben.arrive();
    await ana.exchange();
    for (const { s } of [ben, ana]) {
      expect(json(s).nodes.map((n: any) => n.options.id).sort()).toEqual(["a", "p1", "p2"]);
      expect(lines(s)).toEqual(["p1->p2"]);
    }
  });

  // (a plan's notes come without an id of their own beside their options)
  it.each([false, true])("before the page has its room: a teammate's words on a note of the plan stay, for who has only an older store too (a whole slate in the room: %s)", async (whole) => {
    const room = new Y.Doc();
    if (whole) undo(room, stored);
    const ben = await open(stored, room);
    await draw(ben);
    // (she opened the slate once it was saved with the plan)
    const ana = await open(json(ben.s), room);
    await ana.arrive();
    if (!texts(ana.s).p1) add(ana, "p1", "p1");
    say(ana, "p1", "Ana's words");
    await settle();
    await ana.exchange();
    await ben.arrive();
    await ana.exchange();
    const late = await open(stored, room);
    await late.arrive();
    for (const { s } of [ben, ana, late]) expect(texts(s).p1).toBe("Ana's words");
    expect(ben.saves.filter((one) => one.action === "superseded" && one.texts.p1 !== "Ana's words")).toEqual([]);
  });

  it("with the room: who joins with the store from in between has what the Undo put back, and none of the plan", async () => {
    const room = new Y.Doc();
    const ana = await open(stored, room);
    await ana.arrive();
    await draw(ana);
    const between = json(ana.s);
    await ana.exchange();
    await back(ana);
    await ana.exchange();
    expect([...named(packages(room).find((p) => p.type === "onSlateReplaced"))!].sort()).toEqual(["p1", "p2"]);
    const late = await open(between, room);
    await late.arrive();
    await ana.exchange();
    for (const { s } of [late, ana]) {
      expect(texts(s)).toEqual({ a: "A", b: "B" });
      expect(lines(s)).toEqual(["a->b"]);
    }
  });
});
