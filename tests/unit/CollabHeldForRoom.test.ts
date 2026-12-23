import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as Y from "yjs";
import { Collab } from "../../src/core/Collab";

// Launch check 2026-12-05 (390 phone): a visitor pressed Join to edit and straight away added a note from the
// Add sheet while the screen still held its read token. The note reached the host's save but never the room,
// so the owner saw it only after a reload: nothing sent it again once the role turned write. Packages made
// under a read role are now held and written to the room, in order, once the role turns write.

function b64url(text: string): string {
  return Buffer.from(text, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function token(claims: Record<string, any>): string {
  return b64url(JSON.stringify({ v: 2, pk: "pk", room: "slate-1", n: "x", ...claims })) + ".c2ln";
}
const nowSec = () => Math.floor(Date.now() / 1000);
const readToken = () => ({ websocketParams: { token: token({ role: "read", exp: nowSec() + 900 }) } });
const writeToken = () => ({ websocketParams: { token: token({ role: "write", exp: nowSec() + 900 }) } });

class FakeProvider {
  static last: FakeProvider | null = null;
  handlers = new Map<string, ((...args: any[]) => void)[]>();
  awareness = { setLocalStateField: vi.fn(), on: vi.fn(), getStates: () => new Map() };
  synced = false;
  params: Record<string, string>;
  connect = vi.fn();
  disconnect = vi.fn();
  destroy = vi.fn();
  constructor(_url: string, public room: string, public doc: any, opts: any) {
    this.params = opts.params;
    FakeProvider.last = this;
  }
  on(name: string, fn: (...args: any[]) => void) {
    this.handlers.set(name, [...(this.handlers.get(name) || []), fn]);
  }
  emit(name: string, ...args: any[]) {
    for (const fn of this.handlers.get(name) || []) fn(...args);
  }
}

function mockSlate(events: Record<string, any> = {}): any {
  return { options: { id: "slate-1", events }, canvas: null, emitSlateChange: vi.fn() };
}

/** Connects with the init answer, the refresh handed over in it as the app does. */
async function connect(events: Record<string, any>): Promise<{ collab: Collab; provider: FakeProvider; slate: any }> {
  const { onInitCollaboration, refreshWebsocketParams } = events;
  const slate = mockSlate({
    onInitCollaboration: async () => ({ ...(await onInitCollaboration()), refreshWebsocketParams }),
  });
  const collab = new Collab(slate, { Y, WebsocketProvider: FakeProvider });
  (collab as any).setupCursorTracking = vi.fn();
  await collab.init({ roomName: "slate-1" });
  // The relay's first answer, which a page that may only read gets too: until then nothing is written (heldEdits.ts).
  FakeProvider.last!.emit("sync", true);
  await settle();
  return { collab, provider: FakeProvider.last!, slate };
}

async function settle(): Promise<void> {
  for (let i = 0; i < 10; i++) await Promise.resolve();
}

/** The room's packages in the order this client wrote them. */
function roomPackages(provider: FakeProvider): any[] {
  const map = provider.doc.getMap("collabPackages");
  return [...map.values()].sort((a: any, b: any) => a.timestamp - b.timestamp);
}

const note = (id: string) => ({ type: "onNodeAdded", data: { id, nodeOptions: [{ id, text: id }] } }) as any;

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  FakeProvider.last = null;
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("packages made while the role is read", () => {
  it("reach the room once a join turns the role write, in the order they were made, saved by the host once", async () => {
    const refresh = vi.fn(async () => writeToken());
    const { collab, provider, slate } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    collab.send(note("n1"));
    collab.send({ type: "onNodeTextChanged", data: { id: "n1", text: "hello" } } as any);
    collab.send(note("n2"));
    expect(provider.doc.getMap("collabPackages").size).toBe(0);
    expect(slate.emitSlateChange).toHaveBeenCalledTimes(3);

    await collab.accessChanged();
    expect(collab.getRole()).toBe("write");
    const room = roomPackages(provider);
    expect(room.map((p) => p.type)).toEqual(["onNodeAdded", "onNodeTextChanged", "onNodeAdded"]);
    expect(room.map((p) => p.data.id)).toEqual(["n1", "n1", "n2"]);
    // The host's save is not handed them again.
    expect(slate.emitSlateChange).toHaveBeenCalledTimes(3);

    // A package after the join goes straight in, after the held ones.
    collab.send(note("n3"));
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1", "n1", "n2", "n3"]);
    collab.destroy();
  });

  it("reach another screen on the room (the owner) through the doc", async () => {
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: async () => writeToken() });
    const owner = new Y.Doc();
    provider.doc.on("update", (u: Uint8Array, origin: any) => {
      if (origin !== "owner") Y.applyUpdate(owner, u, "visitor");
    });
    collab.send(note("n1"));
    expect(owner.getMap("collabPackages").size).toBe(0);
    await collab.accessChanged();
    const got = [...owner.getMap("collabPackages").values()] as any[];
    expect(got.map((p) => [p.type, p.data.id])).toEqual([["onNodeAdded", "n1"]]);
    collab.destroy();
  });

  it("a note made while the join's ask is out still reaches the room (race)", async () => {
    let answer: (v: any) => void = () => {};
    const refresh = vi.fn(() => new Promise((resolve) => { answer = resolve; }));
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    const joined = collab.accessChanged();
    await settle();
    collab.send(note("n1"));
    expect(provider.doc.getMap("collabPackages").size).toBe(0);
    answer(writeToken());
    await joined;
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1"]);
    collab.destroy();
  });

  it("an older timer renewal answering read after the join does not drop or repeat them (race)", async () => {
    let answerOld: (v: any) => void = () => {};
    const refresh = vi
      .fn()
      .mockImplementationOnce(() => new Promise((resolve) => { answerOld = resolve; }))
      .mockImplementationOnce(async () => writeToken());
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    const timer = (collab as any).renewInPlace();
    collab.send(note("n1"));
    await collab.accessChanged();
    answerOld(readToken());
    await timer;
    await settle();
    expect(collab.getRole()).toBe("write");
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1"]);
    collab.destroy();
  });

  it("a join waiting on a reconnect's read answer keeps them, then writes them on its own write answer (race)", async () => {
    let answerOld: (v: any) => void = () => {};
    const refresh = vi
      .fn()
      .mockImplementationOnce(() => new Promise((resolve) => { answerOld = resolve; }))
      .mockImplementationOnce(async () => writeToken());
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    provider.emit("connection-close", { code: 4401 }, provider);
    await settle();
    collab.send(note("n1"));
    const joined = collab.accessChanged();
    answerOld(readToken());
    await joined;
    await settle();
    expect(collab.getRole()).toBe("write");
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1"]);
    collab.destroy();
  });

  it("are written once: a second access change, or a later renewal, adds nothing", async () => {
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: async () => writeToken() });
    collab.send(note("n1"));
    await collab.accessChanged();
    await collab.accessChanged();
    await (collab as any).renewInPlace();
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1"]);
    collab.destroy();
  });

  it("a held package whose key the room already has is not written again", async () => {
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: async () => writeToken() });
    collab.send(note("n1"));
    collab.send(note("n2"));
    const [first] = (collab as any).heldForRoom;
    // The room already has the first (by its key), as if it had been written before.
    const remote = new Y.Doc();
    remote.getMap("collabPackages").set(first.key, { ...first.pkg, clientID: 9, timestamp: 1 });
    Y.applyUpdate(provider.doc, Y.encodeStateAsUpdate(remote), provider);
    await collab.accessChanged();
    const room = provider.doc.getMap("collabPackages");
    expect(room.size).toBe(2);
    expect(room.get(first.key).clientID).toBe(9);
    collab.destroy();
  });

  it("are let go when the join comes back without write", async () => {
    const refresh = vi.fn().mockImplementationOnce(async () => readToken()).mockImplementation(async () => writeToken());
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    collab.send(note("n1"));
    await collab.accessChanged();
    expect(collab.getRole()).toBe("read");
    // A write granted later does not bring back what the failed join let go.
    await collab.accessChanged();
    expect(collab.getRole()).toBe("write");
    expect(provider.doc.getMap("collabPackages").size).toBe(0);
    collab.destroy();
  });

  it("are let go when the host says there is no access", async () => {
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: async () => null });
    collab.send(note("n1"));
    await collab.accessChanged();
    expect((collab as any).heldForRoom).toEqual([]);
    expect(provider.doc.getMap("collabPackages").size).toBe(0);
    collab.destroy();
  });

  it("are let go when the slate is left while the join is out", async () => {
    let answer: (v: any) => void = () => {};
    const { collab, provider } = await connect({
      onInitCollaboration: async () => readToken(),
      refreshWebsocketParams: () => new Promise((resolve) => { answer = resolve; }),
    });
    const doc = provider.doc;
    collab.send(note("n1"));
    const joined = collab.accessChanged();
    collab.disconnect();
    answer(writeToken());
    await joined;
    expect((collab as any).heldForRoom).toEqual([]);
    expect(doc.getMap("collabPackages").size).toBe(0);
    collab.destroy();
  });

  it("a write screen holds nothing; a renewal that keeps read keeps them for the join", async () => {
    vi.useFakeTimers();
    const refresh = vi.fn().mockImplementationOnce(async () => readToken()).mockImplementation(async () => writeToken());
    const { collab, provider } = await connect({ onInitCollaboration: async () => readToken(), refreshWebsocketParams: refresh });
    collab.send(note("n1"));
    await vi.advanceTimersByTimeAsync(13 * 60 * 1000 + 1000);
    expect(refresh).toHaveBeenCalledWith("expiring");
    expect(collab.getRole()).toBe("read");
    expect((collab as any).heldForRoom).toHaveLength(1);
    await collab.accessChanged();
    expect(roomPackages(provider).map((p) => p.data.id)).toEqual(["n1"]);
    collab.send(note("n2"));
    expect((collab as any).heldForRoom).toEqual([]);
    collab.destroy();
  });
});
