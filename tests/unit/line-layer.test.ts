import { describe, it, expect, vi, beforeEach } from "vitest";
import { firstNoteOverLines, settleLineLayer } from "../../src/core/lineLayer";
import { Slate } from "../../src/core/Slate";
import { Node } from "../../src/core/Node";
import { NodesManager } from "../../src/core/NodesManager";
import { Connector } from "../../src/core/Connector";
import { Presentation } from "../../src/core/Presentation";
import { exportSVG } from "../../src/core/Export";

/**
 * Lines paint under the notes (owner bug 2026-11-30: opening a slate drew the connecting lines over
 * the notes, because the lines group is made lazily when the first line is drawn, after the notes a
 * slate loads first). The canvas's order, back to front:
 *
 *   background (grid) → frames → lines → notes, pictures, board cards → handles
 *
 * Each operation below does to the canvas what the engine does (append a note, append the lazy lines
 * group, raise a note on drag, send one back, apply the room's order, rebuild on undo) and then runs
 * the engine's own hook (Slate.keepLinesUnderNotes, through the same entry points the engine calls).
 */

const SVG_NS = "http://www.w3.org/2000/svg";

interface Box { x: number; y: number; width: number; height: number }

/** A canvas with the engine's real layer logic: Slate.keepLinesUnderNotes runs on it. */
function makeCanvas() {
  const root = document.createElementNS(SVG_NS, "svg");
  document.body.appendChild(root);
  const grid = document.createElementNS(SVG_NS, "g");
  grid.setAttribute("data-grid", "");
  root.appendChild(grid);
  const nodes = new Map<string, any>();
  const slate: any = {
    canvas: { node: root },
    linesContainer: undefined as any,
    markersContainer: undefined as any,
    _destroyed: false,
    nodes: { get allNodes() { return Array.from(nodes.values()); }, one: (id: string) => nodes.get(id) },
  };
  slate.keepLinesUnderNotes = () => Slate.prototype.keepLinesUnderNotes.call(slate);

  const group = (attr: string) => {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute(attr, "");
    return g;
  };
  const api = {
    root,
    slate,
    nodes,
    /** A note is drawn: its group is appended to the canvas, then its ready hook runs. */
    addNote(id: string, box: Box) {
      const element = group("data-node-id");
      element.setAttribute("data-node-id", id);
      root.appendChild(element);
      const node = { id, options: { id, ...box }, svgGroup: { node: element, front: () => root.appendChild(element), back: () => root.insertBefore(element, root.firstChild) } };
      nodes.set(id, node);
      slate.markersContainer?.front(); // Node.finishCreate keeps the handles on top
      slate.keepLinesUnderNotes();
      return node;
    },
    /** A line is drawn: the lines group is made lazily on the canvas (appended), then the line's path in it. */
    addLine(from: string, to: string) {
      if (!slate.linesContainer) {
        const g = group("data-lines");
        root.appendChild(g);
        slate.linesContainer = { node: g, clear: () => g.replaceChildren() };
        const m = group("data-markers");
        root.appendChild(m);
        slate.markersContainer = { node: m, front: () => root.appendChild(m) };
      }
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("connectortype", "default");
      path.setAttribute("data-connection-id", `${from}->${to}`);
      slate.linesContainer.node.appendChild(path);
      slate.keepLinesUnderNotes();
      slate.markersContainer.front();
    },
    removeAllNotes() {
      for (const node of nodes.values()) node.svgGroup.node.remove();
      nodes.clear();
    },
  };
  return api;
}

type Canvas = ReturnType<typeof makeCanvas>;

/** The canvas's children as names, back to front. */
function order(canvas: Canvas): string[] {
  return Array.from(canvas.root.children).map((el) =>
    el.hasAttribute("data-node-id") ? el.getAttribute("data-node-id")! :
    el.hasAttribute("data-lines") ? "LINES" :
    el.hasAttribute("data-markers") ? "HANDLES" :
    el.hasAttribute("data-grid") ? "GRID" : el.getAttribute("data-name") ?? el.tagName
  );
}

/** The rule: no note other than a frame comes before the lines group. */
function expectLinesUnderNotes(canvas: Canvas, frames: string[] = []) {
  const o = order(canvas);
  const at = o.indexOf("LINES");
  expect(at).toBeGreaterThanOrEqual(0);
  const under = o.slice(0, at).filter((n) => canvas.nodes.has(n));
  expect(under).toEqual(frames);
}

const box = (x: number, y: number, width = 100, height = 60): Box => ({ x, y, width, height });

/** A slate like the owner's module map: a grid of notes, lines crossing between them. */
function loadModuleMap(canvas: Canvas) {
  const ids = ["Slate", "Node", "Export", "Editor", "Connector", "Collab"];
  ids.forEach((id, i) => canvas.addNote(id, box((i % 3) * 200, Math.floor(i / 3) * 150)));
  // Lines come after every note on load (Serialization's second pass).
  canvas.addLine("Slate", "Export");
  canvas.addLine("Node", "Collab");
  canvas.addLine("Editor", "Connector");
  canvas.addLine("Slate", "Collab");
}

describe("lines paint under the notes", () => {
  let canvas: Canvas;
  beforeEach(() => {
    canvas = makeCanvas();
  });

  it("on load: the lazy lines group goes under every note, the handles stay on top", () => {
    loadModuleMap(canvas);
    expect(order(canvas)).toEqual(["GRID", "LINES", "Slate", "Node", "Export", "Editor", "Connector", "Collab", "HANDLES"]);
    expectLinesUnderNotes(canvas);
  });

  it("before the fix the same load drew the lines over the notes (the bug)", () => {
    // The order the engine produced without keepLinesUnderNotes: lines appended after every note.
    canvas.slate.keepLinesUnderNotes = () => {};
    loadModuleMap(canvas);
    expect(order(canvas).indexOf("LINES")).toBeGreaterThan(order(canvas).indexOf("Collab"));
  });

  it("after adding notes and lines", () => {
    loadModuleMap(canvas);
    canvas.addNote("Grid", box(0, 400));
    canvas.addLine("Grid", "Slate");
    canvas.addNote("Menu", box(200, 400));
    expectLinesUnderNotes(canvas);
    expect(order(canvas).indexOf("Grid")).toBeGreaterThan(order(canvas).indexOf("LINES"));
    expect(order(canvas).indexOf("Menu")).toBeGreaterThan(order(canvas).indexOf("LINES"));
  });

  it("after undo and redo: the slate is rebuilt (notes cleared, lines group emptied, both redrawn)", () => {
    loadModuleMap(canvas);
    for (let step = 0; step < 2; step++) {
      // Serialization.deserialize: nodes.clear(), linesContainer.clear(), notes first, lines second, then the hook.
      canvas.removeAllNotes();
      canvas.slate.linesContainer.clear();
      loadModuleMap(canvas);
      Slate.prototype.keepLinesUnderNotes.call(canvas.slate);
      expectLinesUnderNotes(canvas);
      expect(canvas.root.querySelectorAll('[connectortype="default"]').length).toBe(4);
    }
  });

  it("after a collab sync: notes and lines from the room, and the room's z-order applied", () => {
    loadModuleMap(canvas);
    canvas.addNote("Remote", box(600, 0));
    canvas.addLine("Remote", "Node");
    // NodesManager.applyOrder raises every note in the room's order, then runs the hook.
    const manager: any = Object.create(NodesManager.prototype);
    manager.slate = canvas.slate;
    manager.nodes = new Map(canvas.nodes);
    manager.applyOrder(["Collab", "Remote", "Slate", "Node", "Export", "Editor", "Connector"]);
    expectLinesUnderNotes(canvas);
    expect(order(canvas).filter((n) => canvas.nodes.has(n))).toEqual(["Collab", "Remote", "Slate", "Node", "Export", "Editor", "Connector"]);
  });

  it("after a drag: the held note is raised and stays over the lines; drag end keeps the order", () => {
    loadModuleMap(canvas);
    const held = canvas.nodes.get("Slate");
    held.svgGroup.front(); // svg.draggable's raise (Node.toFront(false))
    canvas.slate.markersContainer.front(); // and the handles kept on top each drag frame
    held.options.x = 450;
    const gestures: any = { _frameGestures: new Set(["drag"]), settleFrameSoon: vi.fn(), keepLinesUnderNotes: canvas.slate.keepLinesUnderNotes };
    Slate.prototype.frameGestureEnd.call(gestures, "drag");
    expectLinesUnderNotes(canvas);
    expect(order(canvas).at(-2)).toBe("Slate");
  });

  it("a note sent to back goes under the lines only while it frames notes above it", () => {
    loadModuleMap(canvas);
    // A plain note sent back: still over the lines.
    const toBack = (id: string) => Node.prototype.toBack.call(
      Object.assign(Object.create(Node.prototype), { svgGroup: canvas.nodes.get(id).svgGroup, slate: canvas.slate }), false);
    toBack("Editor");
    expectLinesUnderNotes(canvas);
    // A frame drawn around the first row and sent back: the lines paint over it.
    canvas.addNote("Frame", box(-20, -20, 600, 120));
    toBack("Frame");
    expectLinesUnderNotes(canvas, ["Frame"]);
    // A note dragged out of the frame and the frame holds nothing: it is a note like the others again.
    for (const id of ["Slate", "Node", "Export"]) canvas.nodes.get(id).options.y = 600;
    Slate.prototype.frameGestureEnd.call({ _frameGestures: new Set(["drag"]), settleFrameSoon: vi.fn(), keepLinesUnderNotes: canvas.slate.keepLinesUnderNotes }, "drag");
    expectLinesUnderNotes(canvas);
  });

  it("board lanes at the back are frames: lines between cards in them stay visible, the board's layer may sit between", () => {
    canvas.addNote("laneA", box(0, 0, 300, 600));
    canvas.addNote("laneB", box(320, 0, 300, 600));
    const boardLayer = document.createElementNS(SVG_NS, "g");
    boardLayer.setAttribute("data-name", "BOARD");
    canvas.root.appendChild(boardLayer);
    canvas.addNote("card1", box(20, 40, 200, 80));
    canvas.addNote("card2", box(340, 40, 200, 80));
    canvas.addLine("card1", "card2");
    expectLinesUnderNotes(canvas, ["laneA", "laneB"]);
    expect(order(canvas)).toEqual(["GRID", "laneA", "laneB", "BOARD", "LINES", "card1", "card2", "HANDLES"]);
    // Settling again moves nothing.
    expect(settleLineLayer(canvas.root, canvas.slate.linesContainer.node, Array.from(canvas.nodes.values()).map((n: any) => ({ element: n.svgGroup.node, ...n.options })))).toBe(false);
  });

  it("presentation mode moves only the camera: the order holds through start, steps and stop", () => {
    loadModuleMap(canvas);
    const before = order(canvas);
    const slate: any = {
      ...canvas.slate,
      options: {},
      canvas: { node: canvas.root, viewbox: () => ({ x: 0, y: 0, width: 800, height: 600 }) },
      panZoom: { getViewportSize: () => ({ w: 800, h: 600 }), setViewbox: vi.fn() },
    };
    const presentation = new Presentation(slate);
    presentation.start(0);
    presentation.next(0);
    presentation.stop();
    expect(order(canvas)).toEqual(before);
    expectLinesUnderNotes(canvas);
  });

  it("in an export (SVG, and PNG and PDF, which draw the SVG): every line comes before every note", () => {
    loadModuleMap(canvas);
    canvas.nodes.forEach((n: any) => n.svgGroup.node.appendChild(document.createElementNS(SVG_NS, "rect")));
    const svg = exportSVG({ canvas: { node: canvas.root }, options: {}, nodes: canvas.slate.nodes });
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
    const all = Array.from(doc.querySelectorAll('[connectortype="default"], [data-node-id]'));
    const lastLine = Math.max(...all.map((el, i) => (el.getAttribute("connectortype") === "default" ? i : -1)));
    const firstNote = all.findIndex((el) => el.hasAttribute("data-node-id"));
    expect(lastLine).toBeGreaterThanOrEqual(0);
    expect(firstNote).toBeGreaterThan(lastLine);
  });

  it("a line drawn through the Connector runs the hook", () => {
    const keep = vi.fn();
    const g = (id: string) => ({ id, svgGroup: { on: vi.fn(), connectable: undefined as any }, connector: null as any });
    const slate: any = {
      canvas: { group: () => ({ node: document.createElementNS(SVG_NS, "g") }) },
      keepLinesUnderNotes: keep,
    };
    const a: any = { ...g("A"), slate };
    const b: any = { ...g("B"), slate };
    a.svgGroup.connectable = vi.fn(() => ({ connector: { attr: vi.fn(), node: document.createElementNS(SVG_NS, "path") }, setLineColor: vi.fn() }));
    vi.spyOn(console, "log").mockImplementation(() => {});
    const connector = new Connector(a);
    connector.enable();
    expect(connector.connectTo(b)).not.toBeNull();
    expect(keep).toHaveBeenCalled();
  });
});

describe("firstNoteOverLines", () => {
  const n = (id: string, b: Box) => ({ element: { id } as any, ...b });
  it("is the first note that holds nothing drawn after it", () => {
    const frame = n("frame", box(0, 0, 500, 500));
    const inner = n("inner", box(10, 10));
    const outside = n("outside", box(900, 900));
    expect(firstNoteOverLines([frame, inner])).toBe(inner);
    expect(firstNoteOverLines([outside, frame, inner])).toBe(outside);
    // A big note above the note it covers is not a frame (it is drawn over it).
    expect(firstNoteOverLines([inner, frame])).toBe(inner);
    expect(firstNoteOverLines([])).toBeNull();
  });
});
