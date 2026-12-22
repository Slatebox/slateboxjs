/** The lines between notes as thin closed bars with arrowheads, sloping when their two ends are at different heights. */
import { flattenLoop } from "./geom";
import { triangulate } from "./triangulate";
import type { KernelMesh, P, SolidLine } from "./types";

/** How thick a line lies on what is under it, in slate units. */
const barHeight = (width: number) => Math.min(2, Math.max(0.5, width / 2));

type At3 = [number, number, number];

/** One line in slate units; each bar and each head is closed. */
export function lineMesh(line: SolidLine, tolerance = 0.1): KernelMesh {
  const positions: number[] = [], indices: number[] = [], high = barHeight(line.width), half = line.width / 2;
  // An open path: its last point is not its first.
  const points = line.path.length ? [...flattenLoop(line.path, tolerance), line.path[line.path.length - 1].b] : [];
  const way = points.filter((p, i) => !i || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
  const along = [0];
  for (let i = 1; i < way.length; i++) along.push(along[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
  const long = along[along.length - 1], [from, to] = line.zEnds ?? [line.z, line.z], rise = long ? (to - from) / long : 0;
  const ahead = (i: number): P => { const a = way[i], b = way[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  /** A flat shape with sides straight up; its vertices are the lower ring, then the upper. */
  const raise = (low: At3[], triangles: ArrayLike<number>, rings: number[]) => {
    const first = positions.length / 3, n = low.length;
    for (const lift of [0, high]) for (const [x, y, z] of low) positions.push(x, y, z + lift);
    for (let t = 0; t < triangles.length; t += 3) {
      const [a, b, c] = [first + triangles[t], first + triangles[t + 1], first + triangles[t + 2]];
      indices.push(a, c, b, a + n, b + n, c + n);
    }
    rings.forEach((a, i) => {
      const b = first + rings[(i + 1) % rings.length], from2 = first + a;
      indices.push(from2, b, b + n, from2, b + n, from2 + n);
    });
  };
  if (way.length > 1) {
    const right: At3[] = [], left: At3[] = [], n = way.length;
    way.forEach((p, i) => {
      const a = ahead(Math.max(0, i - 1)), b = ahead(Math.min(n - 2, i)), z = from + rise * along[i];
      // Between two pieces the sides meet; past a sharp turn they are held to twice the width.
      const mx = a[0] + b[0], my = a[1] + b[1], m = Math.hypot(mx, my) || 1, cos = Math.max(0.5, (mx * b[0] + my * b[1]) / m);
      const [ux, uy] = Math.hypot(mx, my) < 1e-9 ? b : [mx / m, my / m], off = half / cos;
      right.push([p[0] + uy * off, p[1] - ux * off, z]);
      left.push([p[0] - uy * off, p[1] + ux * off, z]);
    });
    const triangles: number[] = [];
    for (let i = 0; i + 1 < n; i++) triangles.push(i, i + 1, n + i + 1, i, n + i + 1, n + i);
    raise([...right, ...left], triangles, [...right.map((_, i) => i), ...left.map((_, i) => 2 * n - 1 - i)]);
  }
  for (const head of line.heads) {
    const area = head.reduce((sum, p, i) => { const q = head[(i + 1) % head.length]; return sum + p[0] * q[1] - p[1] * q[0]; }, 0);
    const ring = area < 0 ? [...head].reverse() : head, triangles = ring.length > 2 && area ? triangulate([ring]) : null;
    if (!triangles) continue;
    const mid = ring.reduce<P>((sum, p) => [sum[0] + p[0] / ring.length, sum[1] + p[1] / ring.length], [0, 0]);
    const far = (p: P) => Math.hypot(p[0] - mid[0], p[1] - mid[1]);
    // It tilts with the end of the line it is on.
    const last = way.length > 1 && far(way[way.length - 1]) <= far(way[0]), end = way.length > 1 ? way[last ? way.length - 1 : 0] : mid, d: P = way.length > 1 ? ahead(last ? way.length - 2 : 0) : [0, 0];
    raise(ring.map((p) => [p[0], p[1], (last ? to : from) + rise * ((p[0] - end[0]) * d[0] + (p[1] - end[1]) * d[1])]), triangles, ring.map((_, i) => i));
  }
  return { positions: Float64Array.from(positions), indices: Uint32Array.from(indices) };
}
