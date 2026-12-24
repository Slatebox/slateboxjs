// A note the canvas grows to fit its words as it draws it (Node.fitHeightToText) is told to the host
// (events.onNotesSettled), so a host that may edit the slate can store the settled size and every
// other picture of the slate (the server's first view, exports, Present) draws the note the same.
// Told: notes grown as a slate loads and notes drawn later (added here, or by the room), once per
// batch, each with the size it was drawn from. Not told: a change of words (saved by its own edit),
// a note that already fits, a host that does not listen. Nothing about it is broadcast, sent to the
// room or recorded for undo.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
// Every note's words measure 60 tall here: a note needs 60 + 14 = 74.
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 80, height: 60 });
});
// The settling code (core/noteSettle.ts) is its own chunk, fetched when a note is first drawn, and the waiting for a font
// (core/fontFiles.ts) one fetched when a font may not be here: here, once up front.
beforeAll(() => Promise.all([import("../../src/core/noteSettle"), import("../../src/core/fontFiles")]));
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

const note = (id: string, height: number, x = 0) => ({
  options: { id, text: "Words that need three lines", xPos: x, yPos: 0, width: 120, height, shape: "rectangle", vectorPath: "rectangle" },
  relationships: { associations: [] },
});
const slateJSON = (...nodes: any[]) => JSON.stringify({ _id: "s", shareId: "s", options: { name: "Settled" }, nodes });
const tick = () => new Promise((resolve) => setTimeout(resolve, 5));

function host(id: string) {
  const el = document.createElement("div");
  el.id = id;
  document.body.appendChild(el);
  return el;
}

describe("notes grown to fit their words as they are drawn are told to the host", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try { slate.destroy(); } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  function make(id: string, events: Record<string, any> = {}) {
    const onNotesSettled = vi.fn();
    const onSlateChanged = vi.fn();
    const slate = new Slate(host(id), { events: { onNotesSettled, onSlateChanged, ...events } } as any);
    made.push(slate);
    return { slate, onNotesSettled, onSlateChanged };
  }

  it("on load: the grown notes once, in one batch, with the size each was drawn from; nothing broadcast or undoable", async () => {
    const { slate, onNotesSettled, onSlateChanged } = make("load");
    await slate.loadJSON(slateJSON(note("short", 30), note("tall", 200, 300), note("shorter", 40, 600)) as any);
    // The rest of the settling (core/noteSettle.ts) is fetched the first time a note is drawn.
    await vi.waitFor(() => expect(onNotesSettled).toHaveBeenCalled());
    await tick();
    expect(onNotesSettled).toHaveBeenCalledTimes(1);
    const told = onNotesSettled.mock.calls[0][0];
    expect(told).toEqual([
      { id: "short", width: 120, height: 74, before: { width: 120, height: 30 } },
      { id: "shorter", width: 120, height: 74, before: { width: 120, height: 40 } },
    ]);
    expect((slate.nodes.one("short") as any).options.height).toBe(74);
    // The note that fits is not told, and no package went out for any of it.
    expect(onSlateChanged.mock.calls.filter(([pkg]) => /Resiz|Size/.test(pkg?.type))).toEqual([]);
    await new Promise((resolve) => setTimeout(resolve, 600));
    expect(slate.canUndo()).toBe(false);
  });

  it("a note drawn later (added here, or by the room) is told; a change of words is not", async () => {
    const { slate, onNotesSettled } = make("later");
    await slate.loadJSON(slateJSON(note("fits", 120)) as any);
    await tick();
    expect(onNotesSettled).not.toHaveBeenCalled();

    const added: any = slate.addNode({ id: "added", text: "Words that need three lines", x: 0, y: 300, width: 120, height: 20 } as any);
    await added.ready;
    await tick();
    expect(onNotesSettled).toHaveBeenCalledTimes(1);
    expect(onNotesSettled.mock.calls[0][0]).toEqual([{ id: "added", width: 120, height: 74, before: { width: 120, height: 20 } }]);

    (slate as any).invoker.onNodeAdded({ type: "onNodeAdded", data: { id: "remote", nodeOptions: { id: "remote", text: "Words that need three lines", xPos: 300, yPos: 300, width: 120, height: 24 } } });
    const remote: any = slate.nodes.one("remote");
    await remote?.ready;
    await tick();
    expect(onNotesSettled).toHaveBeenCalledTimes(2);
    expect(onNotesSettled.mock.calls[1][0]).toEqual([{ id: "remote", width: 120, height: 74, before: { width: 120, height: 24 } }]);

    // Typed words grow the note through setText: the edit saves itself, so the host is not told.
    const fits: any = slate.nodes.one("fits");
    proto.getBBox = () => ({ x: 0, y: 0, width: 80, height: 150 });
    fits.setText("Many more words now, which take a good deal more room than before");
    await tick();
    expect(fits.options.height).toBe(164);
    expect(onNotesSettled).toHaveBeenCalledTimes(2);
  });

  it("a note removed before its batch is told is left out; a destroyed slate tells nothing", async () => {
    const { slate, onNotesSettled } = make("removed");
    await slate.loadJSON(slateJSON(note("gone", 30), note("kept", 30, 300)) as any);
    slate.removeNode("gone");
    await tick();
    expect(onNotesSettled).toHaveBeenCalledTimes(1);
    expect(onNotesSettled.mock.calls[0][0].map((n: any) => n.id)).toEqual(["kept"]);

    const second = make("destroyed");
    await second.slate.loadJSON(slateJSON(note("a", 30)) as any);
    second.slate.destroy();
    await tick();
    expect(second.onNotesSettled).not.toHaveBeenCalled();
  });

  it("a host that does not listen: the note still grows, and nothing is kept for it", async () => {
    const slate = new Slate(host("deaf"), {} as any);
    made.push(slate);
    await slate.loadJSON(slateJSON(note("short", 30)) as any);
    await tick();
    expect((slate.nodes.one("short") as any).options.height).toBe(74);
    expect((slate as any)._settled?.size ?? 0).toBe(0);
  });

  it("words drawn before their web font loaded are wrapped and fitted again once it has, and told; a face that never loads changes nothing", async () => {
    const fonts: any = { loaded: false, check: vi.fn(() => fonts.loaded), load: vi.fn() };
    let arrive: (faces: any[]) => void = () => {};
    fonts.load.mockImplementation(() => new Promise((resolve) => { arrive = resolve; }));
    Object.defineProperty(document, "fonts", { value: fonts, configurable: true });
    try {
      const { slate, onNotesSettled } = make("fonts");
      await slate.loadJSON(slateJSON(note("a", 30), note("b", 30, 300)) as any);
      await tick();
      expect(onNotesSettled).toHaveBeenCalledTimes(1);
      // One wait per face, for every note drawn in it.
      expect(fonts.load).toHaveBeenCalledTimes(1);
      expect(fonts.load.mock.calls[0][0]).toBe('14px "Arial"');
      // Its own face needs more room: 100 tall words → 114.
      proto.getBBox = () => ({ x: 0, y: 0, width: 80, height: 100 });
      fonts.loaded = true;
      arrive([{ family: "Arial" }]);
      await vi.waitFor(() => expect(onNotesSettled).toHaveBeenCalledTimes(2));
      expect((slate.nodes.one("a") as any).options.height).toBe(114);
      expect(onNotesSettled.mock.calls[1][0]).toEqual([
        { id: "a", width: 120, height: 114, before: { width: 120, height: 74 } },
        { id: "b", width: 120, height: 114, before: { width: 120, height: 74 } },
      ]);
      // A face already loaded: no wait at all.
      const again = make("fonts-loaded");
      await again.slate.loadJSON(slateJSON(note("c", 30)) as any);
      await tick();
      expect(fonts.load).toHaveBeenCalledTimes(1);

      // A face that never loads (offline): the notes stay as drawn.
      fonts.loaded = false;
      const offline = make("fonts-offline");
      await offline.slate.loadJSON(slateJSON(note("d", 30)) as any);
      await tick();
      proto.getBBox = () => ({ x: 0, y: 0, width: 80, height: 300 });
      arrive([]);
      await tick();
      expect((offline.slate.nodes.one("d") as any).options.height).toBe(114);
      expect(offline.onNotesSettled).toHaveBeenCalledTimes(1);
    } finally {
      delete (document as any).fonts;
    }
  });

  it("a font that cannot be had: the drawing names its stand-in and the host is told once a note; one the page has moves nothing", async () => {
    const face = { family: "Page Face" };
    const fonts: any = { check: () => true, forEach: (fn: any) => fn(face), load: vi.fn(async () => [face]) };
    Object.defineProperty(document, "fonts", { value: fonts, configurable: true });
    const append = vi.spyOn(document.head, "appendChild").mockImplementation((link: any) => { setTimeout(() => link.onerror(), 0); return link; });
    try {
      const onFontStandIn = vi.fn();
      const { slate, onNotesSettled } = make("stand-in", { onFontStandIn });
      const inFont = (id: string, fontFamily: string) => { const n: any = note(id, 200); n.options.fontFamily = fontFamily; return n; };
      await slate.loadJSON(slateJSON(inFont("a", "Never Comes"), inFont("b", "Never Comes"), inFont("own", "Page Face")) as any);
      const own: any = slate.nodes.one("own");
      const again = vi.spyOn(own, "renderWrappedText");
      await vi.waitFor(() => expect(onFontStandIn).toHaveBeenCalled());
      expect(onFontStandIn.mock.calls).toEqual([[{ family: "Never Comes", drawnIn: "Arial", notes: ["a", "b"] }]]);
      const drawn = (id: string) => (slate.nodes.one(id) as any).textElement.node.getAttribute("font-family");
      expect([drawn("a"), drawn("b"), drawn("own")]).toEqual(["Arial, sans-serif", "Arial, sans-serif", "'Page Face', Arial, sans-serif"]);
      expect((slate.nodes.one("a") as any).options.fontFamily).toBe("Never Comes");
      // Another change to the note says nothing new; a note given the font later is told.
      (slate.nodes.one("a") as any).applyTextStyle();
      const c: any = slate.nodes.one("own");
      c.options.fontFamily = "Never Comes";
      c.applyTextStyle();
      await vi.waitFor(() => expect(onFontStandIn).toHaveBeenCalledTimes(2));
      expect(onFontStandIn.mock.calls[1]).toEqual([{ family: "Never Comes", drawnIn: "Arial", notes: ["own"] }]);
      expect(append).toHaveBeenCalledTimes(1);
      expect(again).toHaveBeenCalledTimes(1);
      expect(onNotesSettled).not.toHaveBeenCalled();
    } finally {
      append.mockRestore();
      delete (document as any).fonts;
    }
  });

  it("a note grown as it was drawn is fitted once more when the page's fonts are ready; a note that fits is left alone", async () => {
    const fonts: any = { status: "loaded", ready: Promise.resolve(), check: () => true, load: vi.fn() };
    Object.defineProperty(document, "fonts", { value: fonts, configurable: true });
    try {
      const { slate, onNotesSettled } = make("recheck");
      const grown = note("grown", 30);
      // A line from its bottom to a note below it: its end follows the note's new size.
      (grown.relationships.associations as any[]).push({ id: "grown->below", parentId: "grown", childId: "below", isStraightLine: true, lineWidth: 2 });
      await slate.loadJSON(slateJSON(grown, note("fits", 200, 300), { ...note("below", 200), options: { ...note("below", 200).options, id: "below", yPos: 400 } }) as any);
      await tick();
      const line = () => document.querySelector('#recheck path[connectortype="default"]')?.getAttribute("d") ?? "";
      const before = line();
      expect(before).not.toBe("");
      // Laid out a moment later, the words measure taller than they did as they were drawn.
      proto.getBBox = () => ({ x: 0, y: 0, width: 80, height: 70 });
      await vi.waitFor(() => expect(onNotesSettled).toHaveBeenCalledTimes(2));
      expect(line()).not.toBe(before);
      expect(onNotesSettled.mock.calls[1][0]).toEqual([{ id: "grown", width: 120, height: 84, before: { width: 120, height: 74 } }]);
      expect((slate.nodes.one("fits") as any).options.height).toBe(200);
      expect(fonts.load).not.toHaveBeenCalled();
      // Fitted again and fitting: nothing more.
      await new Promise((resolve) => setTimeout(resolve, 100));
      expect(onNotesSettled).toHaveBeenCalledTimes(2);
    } finally {
      delete (document as any).fonts;
    }
  });
});
