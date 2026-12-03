import { describe, it, expect } from "vitest";
import { framesBehind, holdsBox, settleFrameLayer } from "../../src/core/frameLayer";
import { Slate } from "../../src/core/Slate";
import { NodesManager } from "../../src/core/NodesManager";

/**
 * A frame stays behind the notes it holds (owner bug 2026-12-03: dragging the "verify" frame on a
 * Living architecture slate raised it over the routes it held). Pure order first, then the engine's
 * own hook (Slate.keepFramesBehind) on a canvas, through the list order and the drawing.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
type B = { id: string; x: number; y: number; width: number; height: number };
const box = (id: string, x: number, y: number, width: number, height: number): B => ({ id, x, y, width, height });
const ids = (notes: B[]) => notes.map((n) => n.id);

const FRAME = box("frame", 0, 0, 400, 300);
const A = box("a", 20, 60, 160, 80);
const B2 = box("b", 200, 60, 160, 80);
const OUTSIDE = box("out", 600, 0, 160, 80);

describe("holdsBox", () => {
  it("holds a smaller note wholly inside, never itself or an equal box", () => {
    expect(holdsBox(FRAME, A)).toBe(true);
    expect(holdsBox(A, FRAME)).toBe(false);
    expect(holdsBox(FRAME, FRAME)).toBe(false);
    expect(holdsBox(FRAME, { ...FRAME, id: "twin" } as B)).toBe(false);
    expect(holdsBox(FRAME, OUTSIDE)).toBe(false);
    // Partly inside is not held.
    expect(holdsBox(FRAME, box("edge", 350, 60, 160, 80))).toBe(false);
  });
});

describe("framesBehind", () => {
  it("returns the same array when every frame is already behind", () => {
    const notes = [FRAME, A, B2, OUTSIDE];
    expect(framesBehind(notes)).toBe(notes);
  });

  it("puts a frame raised over its notes back before the first one it holds", () => {
    // The drag raised the frame to the end of the list.
    expect(ids(framesBehind([A, OUTSIDE, B2, FRAME]))).toEqual(["frame", "a", "out", "b"]);
  });

  it("keeps every note that frames nothing in its place", () => {
    const c = box("c", 900, 0, 50, 50);
    expect(ids(framesBehind([OUTSIDE, A, c, FRAME, B2]))).toEqual(["out", "frame", "a", "c", "b"]);
  });

  it("orders nested frames outermost first", () => {
    const outer = box("outer", -100, -100, 800, 800);
    expect(ids(framesBehind([A, FRAME, outer]))).toEqual(["outer", "frame", "a"]);
    expect(ids(framesBehind([outer, A, FRAME]))).toEqual(["outer", "frame", "a"]);
  });

  it("never loops on overlapping frames that do not hold each other", () => {
    const left = box("left", 0, 0, 300, 300);
    const right = box("right", 200, 0, 300, 300);
    const inBoth = box("both", 210, 10, 50, 50);
    expect(ids(framesBehind([inBoth, left, right]))).toEqual(["left", "right", "both"]);
  });
});

function canvas(notes: B[]) {
  const root = document.createElementNS(SVG_NS, "svg");
  document.body.appendChild(root);
  const grid = document.createElementNS(SVG_NS, "g");
  grid.setAttribute("data-grid", "");
  root.appendChild(grid);
  const lines = document.createElementNS(SVG_NS, "g");
  lines.setAttribute("data-lines", "");
  const handles = document.createElementNS(SVG_NS, "g");
  handles.setAttribute("data-handles", "");
  const slate: any = {
    canvas: { node: root },
    linesContainer: { node: lines },
    _destroyed: false,
    sent: [] as any[],
    broadcast(type: string, data: any) {
      this.sent.push({ type, data });
    },
  };
  const manager: any = Object.create(NodesManager.prototype);
  manager.slate = slate;
  manager.nodes = new Map();
  for (const n of notes) {
    const element = document.createElementNS(SVG_NS, "g");
    element.setAttribute("data-node-id", n.id);
    root.appendChild(element);
    const node = {
      id: n.id,
      options: { ...n },
      relationships: { getAssociations: () => [] },
      svgGroup: { node: element, front: () => root.appendChild(element) },
    };
    manager.nodes.set(n.id, node);
  }
  root.appendChild(lines);
  root.appendChild(handles);
  slate.nodes = manager;
  slate.keepLinesUnderNotes = () => Slate.prototype.keepLinesUnderNotes.call(slate);
  slate.keepFramesBehind = (o?: any) => Slate.prototype.keepFramesBehind.call(slate, o);
  const drawn = () =>
    Array.from(root.children).map((c) => c.getAttribute("data-node-id") ?? (c.hasAttribute("data-lines") ? "|lines|" : c.hasAttribute("data-handles") ? "|handles|" : "|grid|"));
  const listed = () => Array.from(manager.nodes.keys());
  return { root, slate, manager, drawn, listed, el: (id: string) => manager.nodes.get(id).svgGroup.node as Element };
}

describe("settleFrameLayer", () => {
  it("moves only notes, leaving the grid, lines and handles in their places", () => {
    const c = canvas([A, B2, FRAME]);
    const notes = [A, B2, FRAME].map((n) => ({ ...n, element: c.el(n.id) }));
    expect(settleFrameLayer(c.root, notes)).toBe(true);
    expect(c.drawn()).toEqual(["|grid|", "frame", "a", "b", "|lines|", "|handles|"]);
    expect(settleFrameLayer(c.root, notes)).toBe(false);
  });
});

describe("Slate.keepFramesBehind", () => {
  it("fixes the list and the drawing of a slate loaded with its frame over its notes, sending nothing", () => {
    const c = canvas([A, B2, FRAME, OUTSIDE]);
    expect(c.slate.keepFramesBehind()).toBe(true);
    expect(c.listed()).toEqual(["frame", "a", "b", "out"]);
    expect(c.drawn().filter((d) => !d.startsWith("|"))).toEqual(["frame", "a", "b", "out"]);
    // Lines go after the frame and before the first note over them.
    expect(c.drawn()).toEqual(["|grid|", "frame", "|lines|", "a", "b", "out", "|handles|"]);
    expect(c.slate.sent).toEqual([]);
  });

  it("sends the order it left as one more step of a person's change when asked to persist", () => {
    const c = canvas([A, B2, FRAME]);
    expect(c.slate.keepFramesBehind({ persist: true })).toBe(true);
    expect(c.slate.sent).toEqual([{ type: "onNodeToBack", data: { id: "frame", order: ["frame", "a", "b"] } }]);
    // Nothing more to do, nothing more sent.
    expect(c.slate.keepFramesBehind({ persist: true })).toBe(false);
    expect(c.slate.sent.length).toBe(1);
  });

  it("puts the drawing right and leaves the saved list alone for a press-and-drag raise", () => {
    const c = canvas([FRAME, A, B2]);
    // The drag-start raise: the frame's group goes to the end of the notes.
    c.root.insertBefore(c.el("frame"), c.root.querySelector("[data-lines]"));
    expect(c.slate.keepFramesBehind({ list: false })).toBe(true);
    expect(c.drawn().filter((d) => !d.startsWith("|"))).toEqual(["frame", "a", "b"]);
    expect(c.listed()).toEqual(["frame", "a", "b"]);
    expect(c.slate.sent).toEqual([]);
  });

  it("brings a note dropped on a frame in front of it", () => {
    const c = canvas([OUTSIDE, FRAME]);
    // OUTSIDE is dropped inside the frame.
    Object.assign(c.manager.nodes.get("out").options, { x: 40, y: 40 });
    c.slate.keepFramesBehind({ persist: true });
    expect(c.listed()).toEqual(["frame", "out"]);
    expect(c.drawn().filter((d) => !d.startsWith("|"))).toEqual(["frame", "out"]);
  });

  it("keeps a frame behind its notes when an order from the room lifts it", () => {
    const c = canvas([FRAME, A, B2]);
    c.manager.applyOrder(["a", "b", "frame"]);
    expect(c.listed()).toEqual(["frame", "a", "b"]);
    expect(c.drawn().filter((d) => !d.startsWith("|"))).toEqual(["frame", "a", "b"]);
    expect(c.slate.sent).toEqual([]);
  });
});
