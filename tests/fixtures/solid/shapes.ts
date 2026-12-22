/** Seeded shapes of lines and arcs, for tests that try many cases. None of this calls the engine. */
import type { ManifoldToplevel } from "manifold-3d";
import type { Loop, P, Region, Seg } from "../../../src/solid/types";
import { reversed } from "./build.mjs";

const TAU = 2 * Math.PI;

/** Numbers from 0 to 1, the same for the same seed. */
export function seeded(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** A shape as a region and, written on its own, as a test of a point. */
export interface Shape { region: Region; holds(p: P): boolean; edge(p: P): number }

export function shape(random: () => number): Shape {
  // Half of all numbers fall on a coarse grid, so sides and corners often coincide and circles often touch.
  const grid = random() < 0.5, pick = (low: number, high: number) => { const v = low + random() * (high - low); return grid ? Math.round(v / 10) * 10 : v; };
  const angle = random() < 0.4 ? 0 : random() < 0.5 ? Math.PI / 6 : random() * TAU, at: P = [pick(-60, 60), pick(-60, 60)], cos = Math.cos(angle), sin = Math.sin(angle);
  const out = ([x, y]: P): P => [at[0] + x * cos - y * sin, at[1] + x * sin + y * cos], back = ([x, y]: P): P => [(x - at[0]) * cos + (y - at[1]) * sin, -(x - at[0]) * sin + (y - at[1]) * cos];
  const L = (a: P, b: P): Seg => ({ k: "L", a: out(a), b: out(b) }), A = (a: P, b: P, c: P, r: number): Seg => ({ k: "A", a: out(a), b: out(b), c: out(c), r, ccw: true });
  const ring = (r: number): Loop => [A([r, 0], [-r, 0], [0, 0], r), A([-r, 0], [r, 0], [0, 0], r)];
  const kind = Math.floor(random() * 6), w = Math.max(10, pick(10, 60)), h = Math.max(10, pick(10, 60));
  if (kind === 0) return { region: { outer: ring(w), holes: [] }, holds: (p) => Math.hypot(p[0] - at[0], p[1] - at[1]) < w, edge: (p) => Math.abs(Math.hypot(p[0] - at[0], p[1] - at[1]) - w) };
  if (kind === 1) {
    const inner = w * 0.5;
    return { region: { outer: ring(w), holes: [reversed(ring(inner))] }, holds: (p) => { const d = Math.hypot(...back(p)); return d < w && d > inner; }, edge: (p) => { const d = Math.hypot(...back(p)); return Math.min(Math.abs(d - w), Math.abs(d - inner)); } };
  }
  if (kind === 2) {
    // Half a disc.
    return { region: { outer: [L([-w, 0], [w, 0]), A([w, 0], [-w, 0], [0, 0], w)], holes: [] }, holds: (p) => { const q = back(p); return q[1] > 0 && Math.hypot(...q) < w; }, edge: (p) => { const q = back(p); return Math.min(Math.abs(q[1]), Math.abs(Math.hypot(...q) - w)); } };
  }
  if (kind === 3) {
    const r = Math.min(w, h) * (random() < 0.3 ? 0.999 : 0.4), x = w - r, y = h - r;
    const outer = [L([-x, -h], [x, -h]), A([x, -h], [w, -y], [x, -y], r), L([w, -y], [w, y]), A([w, y], [x, h], [x, y], r), L([x, h], [-x, h]), A([-x, h], [-w, y], [-x, y], r), L([-w, y], [-w, -y]), A([-w, -y], [-x, -h], [-x, -y], r)];
    const depth = (p: P) => { const q = back(p), dx = Math.abs(q[0]) - x, dy = Math.abs(q[1]) - y; return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - r; };
    return { region: { outer, holes: [] }, holds: (p) => depth(p) < 0, edge: (p) => Math.abs(depth(p)) };
  }
  if (kind === 4) {
    // A triangle.
    const corners: P[] = [[-w, -h], [w, -h], [w * (random() * 2 - 1), h]], sides = corners.map((a, i) => { const b = corners[(i + 1) % 3], n = Math.hypot(b[0] - a[0], b[1] - a[1]); return (q: P) => ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / n; });
    return { region: { outer: corners.map((a, i) => L(a, corners[(i + 1) % 3])), holes: [] }, holds: (p) => sides.every((side) => side(back(p)) > 0), edge: (p) => Math.min(...sides.map((side) => Math.abs(side(back(p))))) };
  }
  const corners: P[] = [[-w, -h], [w, -h], [w, h], [-w, h]];
  return { region: { outer: corners.map((a, i) => L(a, corners[(i + 1) % 4])), holes: [] }, holds: (p) => { const q = back(p); return Math.abs(q[0]) < w && Math.abs(q[1]) < h; }, edge: (p) => { const q = back(p); return Math.min(Math.abs(Math.abs(q[0]) - w), Math.abs(Math.abs(q[1]) - h)); } };
}

/** Fine enough that the polygons' own error is a millionth of a whole shape. */
export const polygons = (list: Region[]) => list.map((one) => [one.outer, ...one.holes].map((loop) => loop.flatMap((seg) => {
  if (seg.k !== "A") return [seg.a];
  const from = Math.atan2(seg.a[1] - seg.c[1], seg.a[0] - seg.c[0]), to = Math.atan2(seg.b[1] - seg.c[1], seg.b[0] - seg.c[0]);
  let turn = to - from;
  if (seg.ccw ? turn <= 0 : turn >= 0) turn += seg.ccw ? TAU : -TAU;
  const n = Math.ceil(Math.abs(turn) / (TAU / 4096));
  return Array.from({ length: n }, (_, i): P => (i ? [seg.c[0] + seg.r * Math.cos(from + (turn * i) / n), seg.c[1] + seg.r * Math.sin(from + (turn * i) / n)] : seg.a));
})));
/** Outlines that may overlap, as one manifold shape. The caller deletes it. */
export const merged = (m: ManifoldToplevel, list: Region[]) => m.CrossSection.union(polygons(list).map((loops) => new m.CrossSection(loops as any)));
