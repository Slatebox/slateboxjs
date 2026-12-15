// A connector into a shaped note samples the note's outline from the path's own data, in script (PathGeometry
// outlineSamples), not with the browser's getPointAtLength: Chrome walks a path of arcs again for each of the 96
// points, 9-73 ms a note on a laptop, 4x on a phone, one long task per shaped note while a slate loads (boot TBT
// headroom, 2026-12-15).
import { describe, expect, it, vi } from "vitest";
import { getClosestPointOnEdge } from "../../src/vendor/svg-connectable/utils/geometry.js";

// a 2D affine matrix as SVGMatrix answers (a b c d e f, inverse, multiply)
function matrix(a = 1, b = 0, c = 0, d = 1, e = 0, f = 0): any {
  return {
    a, b, c, d, e, f,
    multiply: (o: any) => matrix(a * o.a + c * o.b, b * o.a + d * o.b, a * o.c + c * o.d, b * o.c + d * o.d, a * o.e + c * o.f + e, b * o.e + d * o.f + f),
    inverse: () => {
      const det = a * d - b * c;
      return matrix(d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det);
    },
  };
}

// A shaped note as the connector sees it: a tagged path in its own nested coordinate space (pathCTM), under a root svg.
function shapedNote(d: string, pathCTM = matrix(), box = { x: 0, y: 0, width: 100, height: 100, cx: 50, cy: 50 }) {
  const rootSvg: any = { ownerSVGElement: null, getScreenCTM: () => matrix() };
  const pathEl: any = {
    getAttribute: (name: string) => (name === "d" ? d : null),
    getTotalLength: vi.fn(() => 400),
    getPointAtLength: vi.fn(() => ({ x: 0, y: 0 })),
    getScreenCTM: () => pathCTM,
    ownerSVGElement: rootSvg,
    parentNode: null,
  };
  const shape: any = {
    type: "path",
    node: { querySelector: () => pathEl, ownerSVGElement: rootSvg, getScreenCTM: () => matrix() },
    bbox: () => box,
  };
  return { shape, pathEl };
}

describe("a connector into a shaped note", () => {
  it("lands on the outline without asking the browser for points along the path", () => {
    // a diamond: toward the right, the outline's point is its right corner
    const { shape, pathEl } = shapedNote("M50 0L100 50L50 100L0 50Z");
    const point = getClosestPointOnEdge(shape, [400, 50]);
    expect(point[0]).toBeCloseTo(100, 5);
    expect(point[1]).toBeCloseTo(50, 5);
    expect(pathEl.getPointAtLength).not.toHaveBeenCalled();
    expect(pathEl.getTotalLength).not.toHaveBeenCalled();
    expect(pathEl.__outlineSamples.length).toBeGreaterThanOrEqual(96);
  });

  it("follows arcs: toward a diagonal, a point on the circle", () => {
    const { shape } = shapedNote("M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z");
    const [x, y] = getClosestPointOnEdge(shape, [400, 400]);
    expect(Math.hypot(x - 50, y - 50)).toBeCloseTo(50, 1);
    expect(x).toBeCloseTo(50 + 50 * Math.SQRT1_2, 0);
    expect(y).toBeCloseTo(50 + 50 * Math.SQRT1_2, 0);
  });

  it("places the outline through the nested svg's transform", () => {
    // the shape drawn in a 0-100 box, shown twice as large and moved to (200, 300)
    const { shape } = shapedNote("M50 0L100 50L50 100L0 50Z", matrix(2, 0, 0, 2, 200, 300),
      { x: 200, y: 300, width: 200, height: 200, cx: 300, cy: 400 });
    const point = getClosestPointOnEdge(shape, [1000, 400]);
    expect(point[0]).toBeCloseTo(400, 5);
    expect(point[1]).toBeCloseTo(400, 5);
  });

  it("samples once per path data, and again when the data changes", () => {
    const { shape, pathEl } = shapedNote("M50 0L100 50L50 100L0 50Z");
    getClosestPointOnEdge(shape, [400, 50]);
    const first = pathEl.__outlineSamples;
    getClosestPointOnEdge(shape, [50, 400]);
    expect(pathEl.__outlineSamples).toBe(first);
    pathEl.getAttribute = (name: string) => (name === "d" ? "M0 0L200 0L200 100L0 100Z" : null);
    const point = getClosestPointOnEdge(shape, [400, 50]);
    expect(pathEl.__outlineSamples).not.toBe(first);
    expect(point[0]).toBeCloseTo(200, 5);
  });

  it("uses the note's box for an outline with no points, never the browser's", () => {
    for (const d of ["", "M10 10"]) {
      const { shape, pathEl } = shapedNote(d);
      const point = getClosestPointOnEdge(shape, [400, 50]);
      expect(point[0]).toBeCloseTo(100, 5);
      expect(point[1]).toBeCloseTo(50, 5);
      expect(pathEl.getPointAtLength).not.toHaveBeenCalled();
      expect(pathEl.getTotalLength).not.toHaveBeenCalled();
    }
  });

  it("keeps at most 2048 points for detailed artwork, still on its outline", () => {
    // an outline of 1000 short segments (an icon's path) would flatten to 49,000 points, walked on every drag frame
    let d = "M0 0";
    for (let i = 1; i <= 250; i++) d += ` L${i * 0.4} 0`;
    for (let i = 1; i <= 250; i++) d += ` L100 ${i * 0.4}`;
    for (let i = 1; i <= 250; i++) d += ` L${100 - i * 0.4} 100`;
    for (let i = 1; i <= 250; i++) d += ` L0 ${100 - i * 0.4}`;
    const { shape, pathEl } = shapedNote(d);
    const point = getClosestPointOnEdge(shape, [400, 50]);
    expect(pathEl.__outlineSamples.length).toBeLessThanOrEqual(2048);
    expect(pathEl.__outlineSamples.length).toBeGreaterThan(1000);
    expect(point[0]).toBeCloseTo(100, 5);
    expect(point[1]).toBeCloseTo(50, 0);
  });
});
