// Every picture of a slate ends its lines at the same points: the canvas (svg-connectable utils/geometry.js) and
// slateboxjs/lines (core/slateLines.ts: the export, the presenter, a published presentation) both take a shape's
// outline points from one sampler, PathGeometry edgeSamples. Engine 3def0a01 changed the canvas's sampling alone
// (48 points a segment, at most 2048) while slateLines kept 96 points by length: 12 lines on the architecture
// fixture ended 2.5-5 px apart (owner bug of 2026-12-02 back). This pins the two to the same points.
import { describe, expect, it } from "vitest";
import { edgeSamples, outlineSamples, EDGE_POINTS_MAX, EDGE_POINTS_PER_SEGMENT } from "../../src/core/PathGeometry";
import { edgeToward, lineNotesOf } from "../../src/core/slateLines";
import { getClosestPointOnEdge } from "../../src/vendor/svg-connectable/utils/geometry.js";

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

/** The canvas's view of a note: its outline path in a nested svg mapped onto the note's box (as Node.ts draws it). */
function canvasShape(n: any) {
  const ob = n.outlineBox;
  const sx = n.width / ob.width, sy = n.height / ob.height;
  const rootSvg: any = { ownerSVGElement: null, getScreenCTM: () => matrix() };
  const pathEl: any = {
    getAttribute: (name: string) => (name === "d" ? n.outlinePath : null),
    getScreenCTM: () => matrix(sx, 0, 0, sy, n.x - ob.x * sx, n.y - ob.y * sy),
    // present so the canvas takes the outline path; never called (the points come from the path data in script)
    getTotalLength: () => { throw new Error("getTotalLength"); },
    getPointAtLength: () => { throw new Error("getPointAtLength"); },
    ownerSVGElement: rootSvg,
    parentNode: null,
  };
  return {
    type: "path",
    node: { querySelector: () => pathEl, ownerSVGElement: rootSvg, getScreenCTM: () => matrix() },
    bbox: () => ({ x: n.x, y: n.y, width: n.width, height: n.height, cx: n.x + n.width / 2, cy: n.y + n.height / 2 }),
  };
}

const noteOf = (extra: any, w = 160, h = 90) => lineNotesOf({ nodes: [{ options: { id: "n", xPos: 40, yPos: 70, width: w, height: h, text: "n", ...extra } }] })[0];

describe("one outline sampler for the canvas and slateboxjs/lines", () => {
  const targets: Array<[number, number]> = [[900, 115], [120, 900], [-500, -300], [700, -40], [-60, 400], [133, -1000]];

  for (const shape of ["rectangle", "ellipse", "roundedrectangle", "diamond", "triangle", "hexagon", "star"]) {
    it(`ends a line at the same point on a ${shape}`, () => {
      const n = noteOf({ vectorPath: shape });
      expect(n.outlinePath).toBeTruthy();
      expect(n.keepAspect).toBe(false); // the mock maps the outline box onto the note's box without "meet"
      const s = canvasShape(n);
      for (const t of targets) {
        const ours = edgeToward(n, t);
        const canvas = getClosestPointOnEdge(s, t);
        expect(ours[0]).toBeCloseTo(canvas[0], 6);
        expect(ours[1]).toBeCloseTo(canvas[1], 6);
      }
    });
  }

  it("samples a segment at EDGE_POINTS_PER_SEGMENT and keeps at most EDGE_POINTS_MAX points", () => {
    expect(edgeSamples("M0 0L100 0L100 100Z")).toEqual(outlineSamples("M0 0L100 0L100 100Z", EDGE_POINTS_PER_SEGMENT).points);
    let d = "M0 0";
    for (let i = 1; i <= 1000; i++) d += ` L${i * 0.1} ${i % 2}`;
    const points = edgeSamples(d);
    expect(points.length).toBeLessThanOrEqual(EDGE_POINTS_MAX);
    expect(points.length).toBeGreaterThan(1000);
    expect(edgeSamples("")).toEqual([]);
    expect(edgeSamples(null)).toEqual([]);
  });
});
