import { describe, expect, it } from "vitest";
import { flattenLoop, loopArea, loopBounds, pointAt, regionArea, reverseLoop } from "../../src/solid/geom";
import type { Loop, P, Seg } from "../../src/solid/types";
import { solidFixtures } from "../fixtures/solid/index.mjs";

const loops = solidFixtures().filter((f) => !/^(notes-|path-200)/.test(f.id)).flatMap((f) => [...f.model.solids.flatMap((s) => s.regions), ...f.model.cuts.flatMap((c) => c.regions)]).flatMap((r) => [r.outer, ...r.holes]);
// A turned oval's upper piece, closed by a line: nothing in the fixtures has a turned oval.
const oval: Seg = { k: "E", a: [0, 0], b: [0, 0], c: [50, 20], rx: 30, ry: 10, phi: 0.7, t0: 0.4, t1: 3.9 };
const ends = [0, 1].map((t) => pointAt({ ...oval, a: [NaN, 0], b: [NaN, 0] }, t ? 1 - 1e-15 : 1e-300));
const cap: Loop = [{ ...oval, a: ends[0], b: ends[1] }, { k: "L", a: ends[1], b: ends[0] }];
const polygonArea = (ps: P[]) => ps.reduce((sum, [x, y], i) => sum + (x * ps[(i + 1) % ps.length][1] - ps[(i + 1) % ps.length][0] * y) / 2, 0);

describe("loop measurements", () => {
  it("agree with a fine polygon for every kind of outline", () => {
    expect(loops.length).toBeGreaterThan(40);
    for (const loop of [...loops, cap]) {
      const fine = flattenLoop(loop, 1e-5), box = loopBounds([loop])!, xs = fine.map((p) => p[0]), ys = fine.map((p) => p[1]);
      expect(Math.abs(polygonArea(fine) - loopArea(loop))).toBeLessThan(0.1);
      expect(Math.sign(loopArea(reverseLoop(loop)))).toBe(-Math.sign(loopArea(loop)));
      expect(loopArea(reverseLoop(loop))).toBeCloseTo(-loopArea(loop), 6);
      [box.min[0] - Math.min(...xs), box.min[1] - Math.min(...ys), box.max[0] - Math.max(...xs), box.max[1] - Math.max(...ys)].forEach((off, i) => {
        expect(Math.abs(off)).toBeLessThan(2e-4);
        expect(i < 2 ? off : -off).toBeLessThan(1e-9);
      });
    }
    expect(loopBounds([])).toBeNull();
    expect(regionArea({ outer: loops[0], holes: [] })).toBe(loopArea(loops[0]));
  });

  it("keep every facet within the tolerance asked for, with not many more pieces than it takes", () => {
    for (const loop of [...loops, cap]) for (const seg of loop) for (const tolerance of [0.5, 0.01]) {
      const points = [...flattenLoop([seg], tolerance), seg.b];
      let worst = 0;
      for (let i = 0; i <= 500; i++) {
        const p = pointAt(seg, i / 500);
        let best = Infinity;
        for (let j = 0; j + 1 < points.length; j++) {
          const [a, b] = [points[j], points[j + 1]], dx = b[0] - a[0], dy = b[1] - a[1], long = dx * dx + dy * dy;
          const t = long ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / long)) : 0;
          best = Math.min(best, Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy));
        }
        worst = Math.max(worst, best);
      }
      expect(worst).toBeLessThanOrEqual(tolerance * 1.0001);
      if (points.length > 12) expect(worst).toBeGreaterThan(tolerance * 0.2);
    }
  });
});
