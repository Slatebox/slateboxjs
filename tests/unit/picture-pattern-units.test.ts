// A note's picture is never the page's largest paint (app-drawn LCP, 2026-12-14). Chrome sizes a picture drawn as a
// pattern fill by the picture's own box inside the pattern, before the note's or the camera's scale. The pattern drew
// it at its natural w x h, so a deck's 570 x 570 picture, framed to a thumbnail on a phone, counted as a 324,900 px²
// paint and became the library page's LCP (PROD /library/roadmap-bets, 2.2 s after the page's words). The picture's box
// is now at most 1 x 1 (the longer side 1, the same proportions) and the pattern's viewBox scales it to the note:
// drawn the same (a Chrome screenshot of both was byte-identical), never a large paint.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { patternUnits } from "../../src/core/Images";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

const ART = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2F%3E";

describe("patternUnits", () => {
  it("keeps the picture's proportions with its longer side 1", () => {
    expect(patternUnits(570, 570)).toEqual([1, 1]);
    expect(patternUnits(1200, 800)).toEqual([1, 800 / 1200]);
    expect(patternUnits(300, 900)).toEqual([300 / 900, 1]);
  });
  it("never divides by nothing", () => {
    expect(patternUnits(0, 0)).toEqual([1, 1]);
    expect(patternUnits(Number.NaN, 50)).toEqual([1 / 50, 1]);
  });
});

describe("a note's picture is drawn in a pattern at most 1 x 1, scaled to the note by the pattern", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try { slate.destroy(); } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  it("a cover picture and a fitted one, square and wide", async () => {
    const el = document.createElement("div");
    el.id = "pattern-units";
    document.body.appendChild(el);
    const slate = new Slate(el, {} as any);
    made.push(slate);
    const note = (id: string, extra: Record<string, any>) => ({
      options: { id, text: "", xPos: 0, yPos: 0, width: 570, height: 570, image: ART, imageOrigWidth: 570, imageOrigHeight: 570, ...extra },
      relationships: { associations: [] },
    });
    await slate.loadJSON(JSON.stringify({
      _id: "t", shareId: "t", options: { name: "Pictures" },
      nodes: [note("square", { imageFit: "cover" }), note("wide", { xPos: 700, width: 600, height: 400, imageOrigWidth: 1200, imageOrigHeight: 800 })],
    }) as any);
    for (const [id, [w, h], aspect] of [["square", [1, 1], "xMidYMid slice"], ["wide", [1, 800 / 1200], "xMidYMid meet"]] as const) {
      const node: any = slate.nodes.one(id);
      const shape: SVGElement = (node.contentPath ?? node.backgroundRect).node;
      const ref = shape.getAttribute("fill")?.match(/^url\(#([^)]+)\)$/)?.[1];
      const pattern = ref ? document.getElementById(ref) : null;
      expect(pattern?.tagName.toLowerCase(), id).toBe("pattern");
      const image = pattern!.querySelector("image")!;
      expect(image.getAttribute("href") ?? image.getAttribute("xlink:href")).toBe(ART);
      expect(Number(image.getAttribute("width")), `${id} width`).toBeCloseTo(w, 6);
      expect(Number(image.getAttribute("height")), `${id} height`).toBeCloseTo(h, 6);
      expect(Math.max(Number(image.getAttribute("width")), Number(image.getAttribute("height")))).toBeLessThanOrEqual(1);
      // the pattern's own box is the same, and it fills the note
      const [vx, vy, vw, vh] = (pattern!.getAttribute("viewBox") || "").split(/\s+/).map(Number);
      expect([vx, vy]).toEqual([0, 0]);
      expect(vw).toBeCloseTo(w, 6);
      expect(vh).toBeCloseTo(h, 6);
      expect(pattern!.getAttribute("patternUnits")).toBe("objectBoundingBox");
      expect(pattern!.getAttribute("width")).toBe("100%");
      expect(pattern!.getAttribute("height")).toBe("100%");
      expect(image.getAttribute("preserveAspectRatio")).toBe(aspect);
      expect(pattern!.getAttribute("preserveAspectRatio")).toBe(aspect);
    }
  });
});
