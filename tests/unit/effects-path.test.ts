// Effects across several notes (core/effects playPathEffect, round 2 E0): flow along a connector, a dot travelling a
// path of notes, a glow swept root to tip. Each is one still glow on the end note when less motion is asked for, and
// the legacy v1 slate shape (compat-facade) answers to the same slate.effect names.
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { playNodeEffect, EFFECT_ATTR } from "../../src/core/effects";
import { playPathEffect } from "../../src/core/pathEffects";

const SVG = "http://www.w3.org/2000/svg";
let reduced = false;

function canvas() {
  const svg = document.createElementNS(SVG, "svg");
  const viewport = document.createElementNS(SVG, "g");
  const lines = document.createElementNS(SVG, "g");
  svg.append(lines, viewport);
  document.body.appendChild(svg);
  const nodes = new Map<string, any>();
  const add = (id: string, x: number, y: number) => {
    const g = document.createElementNS(SVG, "g");
    viewport.appendChild(g);
    const node = { id, svgGroup: { node: g }, options: { x, y, width: 100, height: 50 } };
    nodes.set(id, node);
    return node;
  };
  const slate = { nodes: { one: (id: string) => nodes.get(id) ?? null, get allNodes() { return [...nodes.values()]; } } };
  return { svg, viewport, lines, add, slate };
}
const marks = (root: Element, kind?: string) => root.querySelectorAll(kind ? `[${EFFECT_ATTR}="${kind}"]` : `[${EFFECT_ATTR}]`);

beforeEach(() => {
  vi.useFakeTimers();
  reduced = false;
  (window as any).matchMedia = (q: string) => ({ matches: reduced && /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {} });
});
afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ""; });

describe("travel", () => {
  it("a dot runs from center to center in the canvas, each note pulses as it passes, the last glows, and all of it goes", () => {
    const c = canvas();
    c.add("a", 0, 0); c.add("b", 300, 0); const end = c.add("c", 600, 200);
    const animate = vi.fn(() => ({}));
    (Element.prototype as any).animate = animate;
    expect(playPathEffect(c.slate, "a", "travel", { path: ["b", "c"], duration: 1200 })).toBe(true);
    const dot = marks(c.viewport, "travel")[0] as SVGCircleElement;
    expect(dot.tagName.toLowerCase()).toBe("circle");
    expect(dot.getAttribute("cx")).toBe("50");
    expect(dot.getAttribute("cy")).toBe("25");
    expect(dot.getAttribute("pointer-events")).toBe("none");
    const frames = (animate.mock.calls.find((call: any) => call[0]?.[0]?.transform) as any)[0] as Array<{ transform: string; offset: number }>;
    expect(frames.map((f) => f.transform)).toEqual(["translate(0px, 0px)", "translate(300px, 0px)", "translate(600px, 200px)"]);
    expect(frames.map((f) => f.offset)).toEqual([0, 0.5, 1]);
    vi.advanceTimersByTime(1210);
    expect(marks(end.svgGroup.node, "glow").length).toBe(1);
    vi.advanceTimersByTime(80);
    expect(marks(c.viewport, "travel").length).toBe(0);
    vi.advanceTimersByTime(1500);
    expect(marks(c.svg).length).toBe(0);
    delete (Element.prototype as any).animate;
  });

  it("with less motion asked for: no dot, one still glow on the end note", () => {
    reduced = true;
    const c = canvas();
    c.add("a", 0, 0); const end = c.add("b", 300, 0);
    expect(playPathEffect(c.slate, "a", "travel", { path: ["b"] })).toBe(true);
    expect(marks(c.viewport, "travel").length).toBe(0);
    const glow = marks(end.svgGroup.node, "glow");
    expect(glow.length).toBe(1);
    expect((glow[0] as Element).getAttribute("fill-opacity")).toBe("0");
    vi.advanceTimersByTime(1000);
    expect(marks(c.svg).length).toBe(0);
  });

  it("notes that are not drawn are skipped; nothing at all when none are", () => {
    const c = canvas();
    c.add("a", 0, 0);
    expect(playPathEffect(c.slate, "ghost", "travel", { path: ["nope"] })).toBe(false);
    expect(playPathEffect(c.slate, "a", "travel", { path: ["nope"] })).toBe(true); // one note left: its glow
    expect(playPathEffect(null, "a", "travel")).toBe(false);
  });
});

describe("sweep", () => {
  it("a glow passes root to tip, one note after another", () => {
    const c = canvas();
    const a = c.add("a", 0, 0), b = c.add("b", 0, 100), t = c.add("c", 0, 200);
    expect(playPathEffect(c.slate, "a", "sweep", { path: ["b", "c"], duration: 900 })).toBe(true);
    expect(marks(a.svgGroup.node, "glow").length).toBe(1);
    expect(marks(b.svgGroup.node, "glow").length).toBe(0);
    vi.advanceTimersByTime(300);
    expect(marks(b.svgGroup.node, "glow").length).toBe(1);
    expect(marks(t.svgGroup.node, "glow").length).toBe(0);
    vi.advanceTimersByTime(300);
    expect(marks(t.svgGroup.node, "glow").length).toBe(1);
    vi.advanceTimersByTime(3000);
    expect(marks(c.svg).length).toBe(0);
  });

  it("with less motion asked for: only the tip, still", () => {
    reduced = true;
    const c = canvas();
    const a = c.add("a", 0, 0), t = c.add("b", 0, 100);
    playPathEffect(c.slate, "a", "sweep", { path: ["b"] });
    vi.advanceTimersByTime(2000);
    expect(marks(a.svgGroup.node).length).toBe(0);
    reduced = true;
    playPathEffect(c.slate, "a", "sweep", { path: ["b"] });
    expect(marks(t.svgGroup.node, "glow").length).toBe(1);
  });
});

describe("flow", () => {
  function connected() {
    const c = canvas();
    c.add("a", 0, 0); const b = c.add("b", 400, 0);
    const line = document.createElementNS(SVG, "path");
    line.setAttribute("d", "M50 25 L450 25");
    line.setAttribute("stroke-width", "3");
    line.setAttribute("data-connection-id", "a->b");
    line.setAttribute("data-target-node-id", "b");
    c.lines.appendChild(line);
    return { ...c, b, line };
  }

  it("dashes run along the connector, in the line's own group, and the far note pulses", () => {
    const c = connected();
    expect(playPathEffect(c.slate, "a->b", "flow", { duration: 1000 })).toBe(true);
    const dash = marks(c.lines, "flow")[0] as SVGPathElement;
    expect(dash.getAttribute("d")).toBe("M50 25 L450 25");
    expect(dash.getAttribute("stroke-dasharray")).toBe("10 14");
    expect(dash.parentNode).toBe(c.lines);
    vi.advanceTimersByTime(610);
    expect(marks(c.b.svgGroup.node, "pulse").length).toBe(1);
    vi.advanceTimersByTime(1500);
    expect(marks(c.svg).length).toBe(0);
  });

  it("a note id with `to` names the same line", () => {
    const c = connected();
    expect(playPathEffect(c.slate, "a", "flow", { to: "b" })).toBe(true);
    expect(marks(c.lines, "flow").length).toBe(1);
  });

  it("with less motion asked for: no dashes, one still glow on the far note; no line, no far note: nothing", () => {
    reduced = true;
    const c = connected();
    expect(playPathEffect(c.slate, "a->b", "flow")).toBe(true);
    expect(marks(c.lines, "flow").length).toBe(0);
    expect(marks(c.b.svgGroup.node, "glow").length).toBe(1);
    expect(playPathEffect(c.slate, "x->y", "flow")).toBe(false);
  });
});

describe("one engine surface", () => {
  it("playNodeEffect leaves the path effects to playPathEffect", () => {
    const c = canvas();
    const a = c.add("a", 0, 0);
    expect(playNodeEffect(a, "travel")).toBe(false);
    expect(playNodeEffect(a, "flow")).toBe(false);
  });

  it("Slate.effect plays the path effects, fetching their own chunk (core/pathEffects) on first use", async () => {
    const { Slate } = await import("../../src/core/Slate");
    const c = canvas();
    c.add("a", 0, 0); const end = c.add("b", 200, 0);
    expect(Slate.prototype.effect.call(c.slate as any, "a", "sweep", { path: ["b"], duration: 400 })).toBe(true);
    expect(Slate.prototype.effect.call(c.slate as any, "ghost", "travel", { path: ["nope"] })).toBe(false);
    await Slate.prototype.preloadEffects.call(c.slate as any);
    vi.advanceTimersByTime(250);
    expect(marks(end.svgGroup.node, "glow").length).toBe(1);
  });

  it("the legacy v1 slate (compat facade) answers to the same effect names, and to nothing before init", async () => {
    const { Slatebox } = await import("../../src/compat-facade");
    const legacy: any = new (Slatebox as any).slate({}, {});
    expect(legacy.effect("a", "travel", { path: ["b"] })).toBe(false);
    const effect = vi.fn(() => true);
    legacy.v2 = { effect, preloadEffects: vi.fn(() => Promise.resolve()) };
    expect(legacy.effect("a", "travel", { path: ["b"] })).toBe(true);
    expect(effect).toHaveBeenCalledWith("a", "travel", { path: ["b"] });
    expect(legacy.effect("a->b", "flow")).toBe(true);
    await legacy.preloadEffects();
    expect(legacy.v2.preloadEffects).toHaveBeenCalled();
  });
});
