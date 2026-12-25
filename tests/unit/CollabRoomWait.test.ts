// A page holds what its person changes until its room's first answer (CollabEarlyEdits.test.ts). y-websocket tells of that
// answer; a provider a host wrote itself may tell of it by another name, or not at all. Then what was held stayed held: the
// page and its host had it, and nobody else ever saw it. Real slates and Yjs documents, no server.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  vi.useFakeTimers({ shouldAdvanceTime: true, advanceTimeDelta: 20 });
});
const pages: any[] = [];
afterEach(() => {
  for (const s of pages.splice(0)) s.collab.disconnect();
  vi.useRealTimers();
});

const really = globalThis.setTimeout;
/** Time goes by in steps, with a real moment after each: a part fetched on its first use comes by the real clock. */
async function pass(ms: number) {
  for (let left = ms; left > 0; left -= 250) {
    await vi.advanceTimersByTimeAsync(Math.min(left, 250));
    await new Promise((r) => really(r, 1));
  }
}
/** Longer than the page waits for the rest of what a room holds, and for others to answer. */
const LONG = 12_000;
const note = (id: string, text: string, i: number) => ({ options: { id, text, shape: "rectangle", vectorPath: "rectangle", xPos: 250 * i, yPos: 10, width: 200, height: 80, backgroundColor: "#fff" }, relationships: { associations: [] } });
const stored: any = { options: { id: "s1", name: "Plan" }, shareId: "x", nodes: [note("a", "A", 0), note("b", "B", 1)] };
const texts = (s: any) => Object.fromEntries(JSON.parse(s.exportJSON()).nodes.map((n: any) => [n.options.id, n.options.text]));

/** The relay: what it holds, and who listens. `mute`: it keeps nothing and has no answer for who comes. */
class Relay {
  doc = new Y.Doc();
  all = new Set<any>();
  constructor(public mute = false) {}
}
let last = 500;
/** What a teammate wrote to the room before anyone here came. */
function wrote(relay: Relay, type: string, data: any, key: string) {
  const d = new Y.Doc();
  d.clientID = ++last;
  d.getMap<any>("collabPackages").set(key, { type, data, clientID: d.clientID, timestamp: Date.now() });
  Y.applyUpdate(relay.doc, Y.encodeStateAsUpdate(d));
}

/** `answers`: when the relay's copy comes, in ms (none: it never does). `synced`: the provider's own field, if it has one. */
async function open(relay: Relay, { answers = 0, synced, role = "write" }: { answers?: number | null; synced?: boolean; role?: string } = {}) {
  let provider: any;
  class Provider {
    awareness = { setLocalStateField() {}, on() {}, getStates: () => new Map() };
    heard: Record<string, ((...args: any[]) => void)[]> = {};
    constructor(_url: string, _name: string, public doc: Y.Doc) {
      provider = this;
      if (synced !== undefined) (this as any).synced = synced;
      doc.on("update", (update: Uint8Array, from: unknown) => {
        if (from === this) return;
        Y.applyUpdate(relay.doc, update);
        for (const one of relay.all) if (one !== this) Y.applyUpdate(one.doc, update, one);
      });
      setTimeout(() => {
        relay.all.add(this);
        this.emit("status", { status: "connected" });
      });
      // (as a relay with nothing for an empty room, it says nothing then)
      if (answers !== null) setTimeout(() => {
        const all = Y.encodeStateAsUpdate(relay.doc);
        if (!relay.mute && all.length > 2) Y.applyUpdate(doc, all, this);
      }, answers);
    }
    on(name: string, fn: (...args: any[]) => void) { (this.heard[name] ??= []).push(fn); }
    emit(name: string, ...args: any[]) { for (const fn of this.heard[name] ?? []) fn(...args); }
    connect() {}
    disconnect() { relay.all.delete(this); }
    destroy() {}
  }
  const el = document.createElement("div");
  document.body.appendChild(el);
  const b64 = (text: string) => Buffer.from(text, "utf8").toString("base64url");
  const token = b64(JSON.stringify({ v: 2, pk: "pk", room: "s1", n: "x", role, exp: Math.floor(Date.now() / 1000) + 900 })) + ".c2ln";
  const s: any = new Slate(el as any, { id: "s1", events: { onInitCollaboration: async () => ({ websocketParams: { token } }) } } as any);
  pages.push(s);
  const loaded = s.loadJSON(structuredClone(stored), false, true);
  await pass(100);
  await loaded;
  const joined = s.collab.init({ Y, WebsocketProvider: Provider, roomName: "s1" });
  await pass(100);
  await joined;
  return { s, provider, get waits() { return s.collab.heldForRoom.length; } };
}
const add = (page: any, id: string, text: string) => page.s.addNode({ id, text, x: 40, y: 300, width: 200, height: 80 });
const say = (page: any, id: string, text: string) => page.s.getNode(id).setText(text);
const inRoom = (relay: Relay, id: string) => [...relay.doc.getMap<any>("collabPackages").values()].filter((p) => p.type === "onNodeTextChanged" && p.data.id === id).map((p) => p.data.text);

describe("a provider with its own word for the room's first answer", () => {
  for (const [said, payload] of [["{ state }", { state: true }], ["{ synced }", { synced: true }], ["true", true]] as const)
    it(`'synced' with ${said}: what was changed before it goes to everyone`, async () => {
      const relay = new Relay();
      const ana = await open(relay, { synced: false }), ben = await open(relay, { synced: false });
      add(ana, "early", "By Ana");
      await pass(200);
      expect(texts(ben.s)).not.toHaveProperty("early");
      ana.provider.emit("synced", payload);
      await pass(300);
      expect(texts(ben.s)).toMatchObject({ early: "By Ana" });
      say(ana, "a", "A by Ana");
      await pass(300);
      expect(texts(ben.s)).toMatchObject({ a: "A by Ana" });
    });

  for (const event of ["sync", "synced"])
    it(`'${event}' with nothing beside it means yes, also where the provider's own field says no`, async () => {
      const relay = new Relay();
      const ana = await open(relay, { synced: false }), ben = await open(relay, { synced: false });
      add(ana, "early", "By Ana");
      await pass(200);
      ana.provider.emit(event);
      await pass(300);
      expect(texts(ben.s)).toMatchObject({ early: "By Ana" });
      expect(ana.waits).toBe(0);
    });

  it("'synced' that says not yet leaves it held", async () => {
    const relay = new Relay();
    const ana = await open(relay, { synced: false });
    add(ana, "early", "By Ana");
    for (const event of ["sync", "synced"]) for (const payload of [{ state: false }, { synced: false }, false]) ana.provider.emit(event, payload);
    await pass(300);
    expect(ana.waits).toBe(1);
  });
});

describe("a provider with no word for it", () => {
  it("two people see each other's changes, also those from before, where the room was empty and nothing said so", async () => {
    const relay = new Relay(true);
    const ana = await open(relay), ben = await open(relay);
    add(ana, "early", "By Ana");
    say(ana, "a", "A by Ana");
    say(ben, "b", "B by Ben");
    await pass(LONG);
    const all = { a: "A by Ana", b: "B by Ben", early: "By Ana" };
    expect(texts(ana.s)).toEqual(all);
    expect(texts(ben.s)).toEqual(all);
    say(ana, "a", "A again");
    await pass(300);
    expect(texts(ben.s)).toMatchObject({ a: "A again" });
  });

  it("who only looks on sees them too", async () => {
    const relay = new Relay(true);
    const ana = await open(relay), ben = await open(relay);
    say(ana, "a", "A by Ana");
    await pass(LONG);
    expect(texts(ben.s)).toMatchObject({ a: "A by Ana" });
    expect(ana.waits + ben.waits).toBe(0);
  });

  it("a teammate's words that the room held stay: this person typed over older ones they had opened", async () => {
    const relay = new Relay();
    wrote(relay, "onNodeTextChanged", { id: "a", text: "Newer, by Cy" }, "node-text:a");
    const ana = await open(relay, { answers: 3000 });
    say(ana, "a", "A by Ana");
    add(ana, "early", "By Ana");
    await pass(LONG);
    expect(inRoom(relay, "a")).toEqual(["Newer, by Cy"]);
    expect(texts(ana.s)).toEqual({ a: "Newer, by Cy", b: "B", early: "By Ana" });
    expect(ana.waits).toBe(0);
  });

  it("while nothing at all came from the room, words wait: they could be older than what it holds", async () => {
    const relay = new Relay();
    wrote(relay, "onNodeTextChanged", { id: "a", text: "Newer, by Cy" }, "node-text:a");
    const ana = await open(relay, { answers: 60_000 });
    say(ana, "a", "A by Ana");
    await pass(50_000);
    expect(ana.waits).toBe(1);
    expect(inRoom(relay, "a")).toEqual(["Newer, by Cy"]);
    await pass(30_000);
    expect(texts(ana.s)).toMatchObject({ a: "Newer, by Cy" });
    expect(inRoom(relay, "a")).toEqual(["Newer, by Cy"]);
  });

  it("who may only read writes nothing to the room", async () => {
    const relay = new Relay(true);
    const ana = await open(relay, { role: "read" });
    await pass(LONG);
    expect(Y.encodeStateAsUpdate(relay.doc).length).toBe(2);
    expect(ana.s.collab.canWriteRoom()).toBe(false);
  });

  it("a connection that dropped meanwhile is not taken for the room", async () => {
    const relay = new Relay();
    wrote(relay, "onNodesMove", { nodes: [] }, "m");
    const ana = await open(relay);
    say(ana, "a", "A by Ana");
    ana.provider.emit("status", { status: "disconnected" });
    await pass(LONG);
    expect(ana.waits).toBe(1);
  });
});

it("a provider that says 'not yet' itself, as y-websocket does, is believed however long it lasts", async () => {
  const relay = new Relay();
  wrote(relay, "onNodesMove", { nodes: [] }, "m");
  const ana = await open(relay, { synced: false });
  add(ana, "early", "By Ana");
  await pass(60_000);
  expect(ana.waits).toBe(1);
  expect(relay.doc.share.has("here")).toBe(false);
  ana.provider.emit("sync", true);
  await pass(300);
  expect(ana.waits).toBe(0);
});
