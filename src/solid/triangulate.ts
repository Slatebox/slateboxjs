/**
 * A flat face cut into triangles that use every point of its rings. earcut drops a point that lies on a straight line
 * between its neighbors, which leaves the wall beside it with an edge the face does not have: the mesh would be open. So
 * its answer is mended (a triangle with no height is taken out, and a side that runs past a point is split there) and
 * then checked: every edge inside is used once
 * each way, every edge of a ring exactly once, and the triangles cover the face's area. null: it could not be done.
 */
import earcut from "earcut";
import type { P } from "./types";

const doubled = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/** Slate units: a triangle no higher than this is a line. Points stand on a grid a hundred times as wide. */
const LINE = 1e-9;
const flat = (a: P, b: P, c: P) => Math.abs(doubled(a, b, c)) <= LINE * Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - a[0], c[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1]));

/** rings: the outer one counter-clockwise, then holes clockwise. Triangles count points through the rings in order. */
export function triangulate(rings: P[][]): Uint32Array | null {
  const points = rings.flat(), starts: number[] = [];
  let at = 0, area = 0;
  for (const ring of rings) {
    starts.push(at);
    at += ring.length;
    for (let i = 1; i + 1 < ring.length; i++) area += doubled(ring[0], ring[i], ring[i + 1]);
  }
  if (rings.length === 1 && points.length === 3) return Uint32Array.of(0, 1, 2);
  // Turned a little, earcut takes another way through the same face.
  for (const turn of [0, 1, 0.4]) {
    const cos = Math.cos(turn), sin = Math.sin(turn);
    const laid = turn ? points.flatMap((p) => [p[0] * cos - p[1] * sin, p[0] * sin + p[1] * cos]) : points.flat();
    const found = mend(earcut(laid, starts.slice(1)), points, starts, area);
    if (found) return found;
  }
  return null;
}

function mend(corners: number[], points: P[], starts: number[], area: number): Uint32Array | null {
  const n = points.length, key = (a: number, b: number) => a * n + b;
  const triangles: Array<[number, number, number]> = [];
  for (let i = 0; i < corners.length; i += 3) {
    const [a, b, c] = corners.slice(i, i + 3), turn = doubled(points[a], points[b], points[c]);
    if (!flat(points[a], points[b], points[c])) triangles.push(turn > 0 ? [a, b, c] : [a, c, b]);
  }
  const rim = new Set<number>();
  starts.forEach((start, r) => {
    const end = starts[r + 1] ?? n;
    for (let i = start; i < end; i++) rim.add(key(i, i + 1 < end ? i + 1 : start));
  });
  for (let round = 0; round < 8; round++) {
    const sides = new Map<number, number>();
    for (let t = 0; t < triangles.length; t++) for (let e = 0; e < 3; e++) {
      const side = key(triangles[t][e], triangles[t][(e + 1) % 3]);
      if (sides.has(side)) return null;
      sides.set(side, t);
    }
    /** Sides with nothing on their other side, and the points where such sides end: what can be split, and where. */
    const open: number[] = [], loose = new Set<number>();
    for (const side of sides.keys()) {
      const a = Math.floor(side / n), b = side % n;
      if (rim.has(side) ? sides.has(key(b, a)) : !sides.has(key(b, a))) { open.push(side); loose.add(a).add(b); }
    }
    for (const side of rim) if (!sides.has(side)) loose.add(Math.floor(side / n)).add(side % n);
    if (!loose.size) {
      const covered = triangles.reduce((sum, [a, b, c]) => sum + doubled(points[a], points[b], points[c]), 0);
      return Math.abs(covered - area) <= 1e-9 * Math.abs(area) ? Uint32Array.from(triangles.flat()) : null;
    }
    const split = new Set<number>();
    for (const side of open) {
      const t = sides.get(side)!;
      if (split.has(t)) continue;
      const a = Math.floor(side / n), b = side % n, p = points[a], q = points[b];
      const long = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const between = [...loose].map((i) => [i, ((points[i][0] - p[0]) * (q[0] - p[0]) + (points[i][1] - p[1]) * (q[1] - p[1])) / long / long])
        .filter(([i, along]) => i !== a && i !== b && along > 0 && along < 1 && Math.abs(doubled(p, q, points[i])) <= 1e-6 * long)
        .sort((x, y) => x[1] - y[1]).map(([i]) => i);
      if (!between.length) continue;
      split.add(t);
      const far = triangles[t].find((i) => i !== a && i !== b)!;
      [a, ...between].forEach((from, i) => {
        const piece: [number, number, number] = [from, between[i] ?? b, far];
        if (i) triangles.push(piece); else triangles[t] = piece;
      });
    }
    if (!split.size) return null;
  }
  return null;
}
