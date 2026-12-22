/**
 * The solid fixtures hold together: what each says about its size and volume follows from its own model, and its outlines
 * are the ones the canvas draws (taken from the engine's line router, which knows nothing of solids). So a track that
 * fails a fixture has a fault of its own to look for.
 */
import { describe, expect, it } from "vitest";
import { lineNotesOf, slateLineLayout } from "../../src/core/slateLines";
import { flattenLoop, loopArea, loopBounds, pointAt, regionArea } from "../../src/solid/geom";
import type { Loop, P, Region, SolidModel } from "../../src/solid/types";
import { compareModels, compareRegions, fixture, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";

const all = solidFixtures();
const loopsOf = (regions: Region[]) => regions.flatMap((r) => [r.outer, ...r.holes]);
const everyRegion = (model: SolidModel) => [
  ...model.solids.flatMap((s) => [...s.regions, ...s.pockets.map((p) => p.region), ...s.crossCuts.map((c) => c.region)]), ...model.cuts.flatMap((c) => c.regions),
];
const near = (a: number, b: number, within = 1e-9) => expect(Math.abs(a - b), `${a} is ${b}`).toBeLessThanOrEqual(Math.max(1e-6, Math.abs(b) * within));

/** How far a point is from a loop's outline, by its flattened form. */
function distance(p: P, loop: P[]): number {
  let best = Infinity;
  loop.forEach((a, i) => {
    const b = loop[(i + 1) % loop.length], dx = b[0] - a[0], dy = b[1] - a[1], long = dx * dx + dy * dy;
    const t = long ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / long)) : 0;
    best = Math.min(best, Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy));
  });
  return best;
}

describe("the solid fixtures", () => {
  it("hold everything the plan lists, each once", () => {
    const ids = all.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(expect.arrayContaining([
      "l-plate", "l-from-two-grouped", "l-from-two-ungrouped", "turned-rounded-plate", "hole-across-edge", "holes-touching", "oval-with-oval-hole", "bezier-blob",
      "fill-rule-twins", "bow-tie", "boss-on-plate", "boss-on-lifted-plate", "note-in-empty-corner", "held-by-outline", "thin-strip", "artwork-two-colors",
      "picture-notes", "smart-component-board", "diagram", "system-in-layers", "notes-500", "notes-1500", "empty", "path-200000-characters",
    ]));
    expect(fixture("path-200000-characters").slate.nodes[0].options.vectorPath).toHaveLength(200_000);
    expect(fixture("notes-500").slate.nodes).toHaveLength(500);
    expect(fixture("notes-1500").model.solids).toHaveLength(1500);
    expect(() => fixture("nothing")).toThrow(/nothing/);
  });

  for (const f of all) describe(f.id, () => {
    it("has closed outlines, outer counter-clockwise and holes clockwise", () => {
      for (const { outer, holes } of [...everyRegion(f.model), ...everyRegion(unresolvedModel(f))]) {
        for (const loop of [outer, ...holes]) loop.forEach((seg, i) => {
          expect(seg.b).toEqual(loop[(i + 1) % loop.length].a);
          // An arc's ends really are on it.
          if (seg.k === "A") for (const p of [seg.a, seg.b]) near(Math.hypot(p[0] - seg.c[0], p[1] - seg.c[1]), seg.r);
          if (seg.k === "E") { near(pointAt({ ...seg, a: [NaN, NaN] }, 1e-12)[0], seg.a[0], 1e-6); near(pointAt({ ...seg, b: [NaN, NaN] }, 1 - 1e-12)[0], seg.b[0], 1e-6); }
        });
        expect(loopArea(outer)).toBeGreaterThan(0);
        for (const hole of holes) expect(loopArea(hole)).toBeLessThan(0);
      }
    });

    it("has the volume and the size its own outlines give", () => {
      expect(Object.keys(f.volumes).sort()).toEqual(f.model.solids.map((s) => s.id).sort());
      for (const s of f.model.solids) {
        if (s.crossCuts.length) continue; // its outline is the whole plate; the volume is by formula
        near(s.regions.reduce((sum, r) => sum + regionArea(r), 0) * s.thickness - s.pockets.reduce((sum, p) => sum + regionArea(p.region) * p.depth, 0), f.volumes[s.id]);
      }
      const { min, max } = f.model.bounds;
      if (!f.model.solids.length) return expect([...min, ...max]).toEqual([0, 0, 0, 0, 0, 0]);
      const flat = loopBounds(f.model.solids.flatMap((s) => loopsOf(s.regions)))!;
      [flat.min[0], flat.min[1], flat.max[0], flat.max[1]].forEach((v, i) => near(v, [min[0], min[1], max[0], max[1]][i]));
      near(min[2], Math.min(...f.model.solids.map((s) => s.base)));
      near(max[2], Math.max(...f.model.solids.map((s) => s.base + s.thickness)));
      const scale = f.model.space.mmPerUnit;
      expect(f.size === null).toBe(scale === null);
      if (f.size) { near(f.size.x, (max[0] - min[0]) * scale!); near(f.size.z, (max[2] - min[2]) * scale!); near(f.volumeMm3!, f.volume * scale! ** 3); }
      if (f.id !== "l-from-two-ungrouped") near(Object.values(f.volumes).reduce((sum, v) => sum + v, 0), f.volume);
    });

    it("has the outlines the canvas draws", () => {
      const drawn = new Map(lineNotesOf(f.slate).map((n) => [n.id, n]));
      const own = new Map<string, Region[]>([...f.model.cuts.map((c) => [c.noteId, c.regions] as const),
        ...unresolvedModel(f).solids.filter((s) => s.noteIds.length === 1 && !s.id.includes("#") && s.noteIds[0] !== "sign").map((s) => [s.id, s.regions] as const)]);
      for (const [id, regions] of own) {
        const n = drawn.get(id)!, cos = Math.cos((n.rotate * Math.PI) / 180), sin = Math.sin((n.rotate * Math.PI) / 180), b = n.outlineBox!;
        const loops = loopsOf(regions).filter((loop) => !f.model.cuts.some((c) => c.regions.some((r) => compareRegions([r], [{ outer: [...loop].reverse().map(flip), holes: [] }]))));
        const flat = loops.map((loop) => flattenLoop(loop, 0.001));
        // The canvas: the outline's box stretched to the note's, turned clockwise about its middle; then y up.
        const points = (n.outline ?? []).flat();
        expect(points.length).toBeGreaterThan(3);
        const step = Math.max(1, Math.floor(points.length / 60));
        for (let i = 0; i < points.length; i += step) {
          const dx = ((points[i][0] - b.x) / b.width - 0.5) * n.width, dy = ((points[i][1] - b.y) / b.height - 0.5) * n.height;
          const p: P = [n.x + n.width / 2 + dx * cos - dy * sin, -(n.y + n.height / 2 + dx * sin + dy * cos)];
          // An inner loop that nonzero fills in is drawn as a border and is no outline of the solid.
          if (id === "nonzero" && Math.abs(dx) < 400 && Math.abs(dy) < 400) continue;
          expect(Math.min(...flat.map((loop) => distance(p, loop))), `${id} at ${p}`).toBeLessThan(0.02);
        }
      }
    }, 20_000);

    it("can be told from a model that is wrong", () => {
      expect(compareModels(f.model, f.model)).toEqual([]);
      const [first] = f.model.solids;
      if (!first) return;
      const wrong = (change: (m: any) => void) => { const m = structuredClone(f.model); change(m); return compareModels(m, f.model); };
      expect(wrong((m) => { m.solids[0].thickness += 1e-4; })).not.toEqual([]);
      expect(wrong((m) => { m.solids[0].regions = m.solids[0].regions.map((r: Region) => ({ outer: r.outer.map((s) => shift(s, 1e-4)), holes: r.holes })); })).not.toEqual([]);
      expect(wrong((m) => { m.solids.pop(); })).not.toEqual([]);
    });
  });

  it("the diagram's lines are the canvas's", () => {
    const f = fixture("diagram"), layout = slateLineLayout(f.slate);
    expect(layout.lines.map((l) => l.id)).toEqual(f.model.lines.map((l) => l.id));
    layout.lines.forEach((l, i) => {
      const [from, to] = l.commands, want = f.model.lines[i];
      expect([from[1], -(from[2] as number), to[1], -(to[2] as number)].map((v) => v + 0)).toEqual([...want.path[0].a, ...want.path[0].b]);
      expect(want.width).toBe(l.width);
      expect(want.heads.length).toBe([l.arrowStart, l.arrowEnd].filter(Boolean).length);
      if (l.arrowEnd) expect(want.heads[0][0]).toEqual([l.arrowEnd.tip[0], -l.arrowEnd.tip[1]]);
    });
  });
});

function flip(s: any): any { return s.k === "A" ? { ...s, a: s.b, b: s.a, ccw: !s.ccw } : s.k === "E" ? { ...s, a: s.b, b: s.a, t0: s.t1, t1: s.t0 } : s.k === "C" ? { ...s, a: s.b, c1: s.c2, c2: s.c1, b: s.a } : { ...s, a: s.b, b: s.a }; }
function shift(s: any, by: number): any { const m = (p?: P) => p && [p[0] + by, p[1]]; return { ...s, a: m(s.a), b: m(s.b), ...(s.c && { c: m(s.c) }), ...(s.c1 && { c1: m(s.c1), c2: m(s.c2) }) }; }

describe("compareRegions", () => {
  const square: Loop = [[0, 0], [4, 0], [4, 4], [0, 4]].map((a, i, all) => ({ k: "L", a: a as P, b: all[(i + 1) % 4] as P }));
  it("takes any start, any split and any order, and nothing else", () => {
    const again: Loop = [{ k: "L", a: [4, 1], b: [4, 4] }, ...square.slice(2), square[0], { k: "L", a: [4, 0], b: [4, 1] }];
    expect(compareRegions([{ outer: again, holes: [] }], [{ outer: square, holes: [] }])).toBe(true);
    expect(compareRegions([{ outer: square.map(flip).reverse(), holes: [] }], [{ outer: square, holes: [] }])).toBe(false);
    const arcs = (n: number, r = 2, ccw = true): Loop => Array.from({ length: n }, (_, i) => {
      const at = (j: number): P => [r * Math.cos(((ccw ? j : -j) * 2 * Math.PI) / n + 0.3), r * Math.sin(((ccw ? j : -j) * 2 * Math.PI) / n + 0.3)];
      return { k: "A", a: at(i), b: at((i + 1) % n), c: [0, 0], r, ccw };
    });
    expect(compareRegions([{ outer: arcs(2), holes: [] }], [{ outer: arcs(5), holes: [] }])).toBe(true);
    expect(compareRegions([{ outer: arcs(2), holes: [] }], [{ outer: arcs(2, 2.001), holes: [] }])).toBe(false);
    expect(compareRegions([{ outer: arcs(2), holes: [] }], [{ outer: arcs(3, 2, false), holes: [] }])).toBe(false);
  });
});
