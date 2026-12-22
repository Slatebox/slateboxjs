/**
 * Joining and cutting outlines exactly. The answers are held against the fixtures, against manifold's areas on 2,000
 * seeded cases, and point by point against a test of the shapes themselves that shares no code with src/solid.
 */
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import type { ManifoldToplevel } from "manifold-3d";
import { boolean2d } from "../../src/solid/boolean2d";
import { flattenLoop, regionArea } from "../../src/solid/geom";
import { loadManifold } from "../../src/solid/manifoldModule";
import type { Loop, P, Region, Seg } from "../../src/solid/types";
import { box, circle, oval, poly, region, reversed } from "../fixtures/solid/build.mjs";
import { compareRegions, fixture } from "../fixtures/solid/index.mjs";
import { merged, seeded, shape } from "../fixtures/solid/shapes";

const TAU = 2 * Math.PI;
const same = (got: Region[] | null, want: Region[]) => { expect(got).not.toBeNull(); expect(compareRegions(got!, want), JSON.stringify(got)).toBe(true); };
const kinds = (loop: Loop) => loop.map((seg) => seg.k).join("");
const area = (regions: Region[]) => regions.reduce((sum, one) => sum + regionArea(one), 0);

/** Every loop closed to the last bit and the right way round. */
function sound(regions: Region[]) {
  for (const one of regions) [one.outer, ...one.holes].forEach((loop, hole) => {
    loop.forEach((seg, i) => {
      expect(seg.b).toEqual(loop[(i + 1) % loop.length].a);
      expect(seg.a).not.toEqual(seg.b);
      if (seg.k === "A") for (const p of [seg.a, seg.b]) expect(Math.abs(Math.hypot(p[0] - seg.c[0], p[1] - seg.c[1]) - seg.r)).toBeLessThan(2e-7);
    });
    expect(regionArea({ outer: loop, holes: [] }) > 0).toBe(!hole);
  });
}

describe("boolean2d on the fixtures", () => {
  const plateOf = (id: string) => fixture(id).unresolved!;
  it("joins two rectangles in one group into an L", () => {
    const f = fixture("l-from-two-grouped");
    const got = boolean2d("union", f.unresolved!.arm.regions!, []);
    same(got, f.model.solids[0].regions);
    expect(got![0].outer).toHaveLength(6);
  });
  for (const id of ["hole-across-edge", "holes-touching"]) {
    it(`cuts ${id} exactly`, () => {
      const f = fixture(id), { regions, crossCuts } = plateOf(id).plate;
      const got = boolean2d("difference", regions!, crossCuts!.map((cut) => cut.region));
      same(got, f.model.solids[0].regions);
      expect(area(got!) * 30).toBeCloseTo(f.volume, 5);
      sound(got!);
    });
  }
  it("gives no answer where an oval crosses an edge, and keeps ovals and Bezier curves that cross nothing", () => {
    const { regions, crossCuts } = fixture("oval-hole-across-edge").model.solids[0];
    expect(boolean2d("difference", regions, crossCuts.map((cut) => cut.region))).toBeNull();
    const big = region(box(0, 0, 3000, 2000)), ring = fixture("oval-with-oval-hole").model.solids[0].regions[0], blob = fixture("bezier-blob").model.solids[0].regions[0];
    same(boolean2d("difference", [big], [ring]), [region(box(0, 0, 3000, 2000), ring.outer), region(oval(900, 550, 200, 150))]);
    same(boolean2d("union", [ring], [region(box(1400, 0, 50, 50))]), [ring, region(box(1400, 0, 50, 50))]);
    same(boolean2d("intersection", [big], [blob]), [blob]);
    same(boolean2d("union", [big], [blob]), [big]);
  });
  it("takes 4,996 lines in its stride", () => {
    const gear = fixture("path-200000-characters").model.solids[0].regions, hole = region(circle(600, 600, 200)), start = Date.now();
    same(boolean2d("difference", gear, [hole]), [{ outer: gear[0].outer, holes: [reversed(hole.outer)] }]);
    const comb = boolean2d("union", gear, [region(box(100, 550, 2000, 100))])!;
    expect(comb).toHaveLength(1);
    expect(Date.now() - start).toBeLessThan(5000);
  });
});

describe("boolean2d on outlines made to stall it", () => {
  /** `n` teeth up from a bar, 4 lines each. */
  const comb = (n: number): P[] => [[0, -10], [2 * n - 1, -10], ...Array.from({ length: n }, (_, i): P[] => { const x = 2 * (n - 1 - i); return [[x + 1, 0], [x + 1, 2 * n], [x, 2 * n], [x, 0]]; }).flat()];
  const across = (points: P[]): P[] => points.map(([x, y]): P => [2500 - y, x]);
  it("answers or gives up in a moment", () => {
    for (const [n, answers] of [[100, true], [400, false], [1240, false]] as const) {
      const start = Date.now(), one = comb(n), size = 2 * n, other = across(one).map(([x, y]): P => [x - 2500 + size, y]);
      const got = boolean2d("intersection", [region(poly(...one))], [region(poly(...other))]);
      if (answers) { sound(got!); expect(got!.length).toBeGreaterThan(3000); } else expect(got).toBeNull();
      expect(Date.now() - start, `${n} teeth`).toBeLessThan(4000);
    }
  });
});

describe("boolean2d where edges only just meet", () => {
  const plate = region(box(0, 0, 100, 60));
  it("joins notes that share a side, and leaves apart those that share a corner", () => {
    same(boolean2d("union", [plate], [region(box(100, 0, 40, 60))]), [region(box(0, 0, 140, 60))]);
    same(boolean2d("union", [plate], [region(box(100, 60, 40, 60))]), [plate, region(box(100, 60, 40, 60))]);
    same(boolean2d("union", [plate], [plate]), [plate]);
    expect(boolean2d("difference", [plate], [plate])).toEqual([]);
    expect(boolean2d("intersection", [plate], [region(box(100, 0, 40, 60))])).toEqual([]);
    expect(boolean2d("union", [], [])).toEqual([]);
  });
  it("cuts a part in two, and out of the middle", () => {
    same(boolean2d("difference", [plate], [region(box(40, -10, 20, 80))]), [region(box(0, 0, 40, 60)), region(box(60, 0, 40, 60))]);
    same(boolean2d("difference", [plate], [region(box(40, 0, 20, 60))]), [region(box(0, 0, 40, 60)), region(box(60, 0, 40, 60))]);
    same(boolean2d("difference", [plate], [region(box(40, 20, 20, 20))]), [region(box(0, 0, 100, 60), box(40, 20, 20, 20))]);
  });
  it("fills a ring's hole, and keeps an island in it", () => {
    const ring = region(circle(50, 50, 40), circle(50, 50, 20));
    same(boolean2d("union", [ring], [region(circle(50, 50, 20))]), [region(circle(50, 50, 40))]);
    same(boolean2d("union", [ring], [region(circle(50, 50, 10))]), [ring, region(circle(50, 50, 10))]);
    same(boolean2d("difference", [region(circle(50, 50, 40))], [region(circle(50, 50, 20))]), [ring]);
  });
  it("lets circles touch: each other, and a side from in and out", () => {
    const a = circle(30, 30, 10), b = circle(50, 30, 10);
    same(boolean2d("difference", [plate], [region(a), region(b)]), [region(box(0, 0, 100, 60), a, b)]);
    const touching = boolean2d("difference", [plate], [region(circle(30, 10, 10))])!;
    expect(touching).toHaveLength(1);
    expect(area(touching)).toBeCloseTo(6000 - 100 * Math.PI, 6);
    sound(touching);
    // Its lowest point is where the hole touches, and a joined circle's middle.
    for (const [x, y] of [[30, 10], [30, 50], [10, 30], [90, 30]]) expect(boolean2d("difference", [plate], [region(circle(x, y, 10))])![0].holes).toHaveLength(1);
    // At 45 degrees they touch at the middle of the pieces both are cut into.
    same(boolean2d("union", [region(circle(0, 0, 25))], [region(circle(50 * Math.SQRT1_2, 50 * Math.SQRT1_2, 25))]), [region(circle(0, 0, 25)), region(circle(50 * Math.SQRT1_2, 50 * Math.SQRT1_2, 25))]);
    expect(area(boolean2d("union", [plate], [region(circle(30, -10, 10))])!)).toBeCloseTo(6000 + 100 * Math.PI, 6);
    expect(area(boolean2d("difference", [region(circle(50, 50, 40))], [region(circle(70, 50, 20))])!)).toBeCloseTo(1200 * Math.PI, 6);
  });
  it("keeps the arcs of a rounded plate whole through a cut beside them, and joins what a cut left on one line", () => {
    const slot = (cx: number, cy: number, half: number, r: number): Loop => [
      { k: "L", a: [cx - half, -(cy + r)], b: [cx + half, -(cy + r)] }, { k: "A", a: [cx + half, -(cy + r)], b: [cx + half, -(cy - r)], c: [cx + half, -cy], r, ccw: true },
      { k: "L", a: [cx + half, -(cy - r)], b: [cx - half, -(cy - r)] }, { k: "A", a: [cx - half, -(cy - r)], b: [cx - half, -(cy + r)], c: [cx - half, -cy], r, ccw: true },
    ];
    // A box with a disc of the same height at each end is a slot.
    same(boolean2d("union", [region(box(30, 20, 40, 20)), region(circle(30, 30, 10))], [region(circle(70, 30, 10))]), [region(slot(50, 30, 20, 10))]);
    const cut = boolean2d("difference", [region(slot(50, 30, 20, 10))], [region(box(45, 0, 10, 60))])!;
    expect(cut.map((one) => kinds(one.outer).split("").sort().join(""))).toEqual(["ALLL", "ALLL"]);
  });
  it("says it has no answer when edges are a hair apart, and is not put off by the noise of a turn", () => {
    const beside = (gap: number) => boolean2d("union", [plate], [region(box(100 + gap, 0, 40, 60))]);
    expect(beside(1e-10)).toHaveLength(1);
    expect(beside(1e-6)).toBeNull();
    expect(beside(1e-3)).toHaveLength(2);
    // The same with no corner near another: only a corner near a side, and only a circle.
    expect([1e-10, 1e-6, 1e-3].map((gap) => boolean2d("union", [plate], [region(box(100 + gap, 10, 40, 20))])?.length)).toEqual([1, undefined, 2]);
    expect([1e-10, 1e-6, 1e-3].map((gap) => boolean2d("union", [region(circle(0, 0, 25))], [region(circle(30 + gap, 40, 25))])?.length)).toEqual([2, undefined, 2]);
    expect(boolean2d("difference", [plate], [region(circle(30, 10 - 1e-6, 10))])).toBeNull();
    const turn = ([x, y]: P): P => [x * Math.cos(1) - y * Math.sin(1) + 4000, x * Math.sin(1) + y * Math.cos(1) + 4000];
    const turned = (loop: Loop) => region(loop.map((seg) => ({ ...seg, a: turn(seg.a), b: turn(seg.b), ...(seg.k === "A" ? { c: turn(seg.c) } : {}) }) as Seg));
    const one = boolean2d("union", [turned(box(0, 0, 100, 60)), turned(circle(100, 30, 30))], [turned(box(40, 60, 60, 20))])!;
    expect(one).toHaveLength(1);
    expect(kinds(one[0].outer).split("").sort().join("")).toBe("ALLLLLL");
    sound(one);
  });
  it("refuses what is not an outline", () => {
    for (const bad of [reversed(box(0, 0, 10, 10)), box(0, 0, 10, 10).slice(1), poly([0, 0], [NaN, 0], [5, 5]), poly([0, 0], [Infinity, 0], [5, 5]), poly([0, 0], [10, 0])]) expect(boolean2d("union", [region(bad)], [plate])).toBeNull();
    // It crosses itself, once round each way.
    expect(boolean2d("union", [region(poly([0, 0], [30, 30], [30, 0], [0, 20]))], [])).toBeNull();
  });
});

// ─── 2,000 seeded cases ──────────────────────────────────────────────

/** Whether a region covers a point, by the angle its outline turns through as seen from there. */
function covers(one: Region, [x, y]: P): boolean {
  let turn = 0;
  for (const loop of [one.outer, ...one.holes]) {
    const points = flattenLoop(loop, 0.001);
    points.forEach((a, i) => { const b = points[(i + 1) % points.length]; turn += Math.atan2((a[0] - x) * (b[1] - y) - (a[1] - y) * (b[0] - x), (a[0] - x) * (b[0] - x) + (a[1] - y) * (b[1] - y)); });
  }
  return Math.round(turn / TAU) !== 0;
}

describe("boolean2d on 2,000 seeded cases", () => {
  let m: ManifoldToplevel;
  beforeAll(async () => {
    const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
    m = await loadManifold(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
  });
  const PARTS = 8;
  for (let part = 0; part < PARTS; part++) it(`agrees with manifold's area and with the shapes themselves (${part + 1} of ${PARTS})`, () => {
    let refused = 0;
    for (let n = part; n < 2000; n += PARTS) {
      const random = seeded(1000 + n), some = (most: number) => Array.from({ length: 1 + Math.floor(random() * most) }, () => shape(random));
      const a = some(3), b = some(3), kind = (["union", "difference", "intersection"] as const)[n % 3];
      const got = boolean2d(kind, a.map((s) => s.region), b.map((s) => s.region));
      if (!got) { refused++; continue; }
      sound(got);
      const made = [a, b].map((list) => merged(m, list.map((s) => s.region)));
      const answer = kind === "union" ? made[0].add(made[1]) : kind === "difference" ? made[0].subtract(made[1]) : made[0].intersect(made[1]);
      const want = answer.area(), scale = Math.max(want, made[0].area() * 0.01), miss = Math.abs(area(got) - want) / scale;
      expect(miss, `case ${n}, ${kind}: ${area(got)} and ${want}`).toBeLessThan(1e-5);
      for (const one of [...made, answer]) one.delete();
      for (let i = 0; i < 12; i++) {
        const p: P = [random() * 240 - 120, random() * 240 - 120];
        if ([...a, ...b].some((s) => s.edge(p) < 0.01)) continue;
        const inA = a.some((s) => s.holds(p)), inB = b.some((s) => s.holds(p));
        const inside = kind === "union" ? inA || inB : kind === "difference" ? inA && !inB : inA && inB;
        // Not in two regions at once, either.
        expect(got.filter((one) => covers(one, p)).length, `case ${n}, ${kind} at ${p}`).toBe(inside ? 1 : 0);
      }
    }
    // It may give no answer, never a wrong one; but one that gives none proves nothing.
    expect(refused).toBeLessThan(3);
  }, 60_000);
});
