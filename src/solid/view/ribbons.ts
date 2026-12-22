/**
 * The lines between notes as strips that always face the camera: from above the line as it is drawn in 2D, from the side
 * a cord. A strip holds no heights of its own: each end takes them, and any move, from the note it stands on, and the
 * rest of the line rises evenly between them. Pure.
 */
import { pieces, pointAt } from "../geom";
import type { P, SolidLine } from "../types";

/** x, y, t (0 at the first end, 1 at the last), direction x, y, along, across, end (0: on the path; 1 and -1: in the frame of the last or first tip), line. */
export const RIBBON_SIZE = 9;

export interface Ribbons { vertices: Float32Array; indices: Uint32Array; lengths: number[] }

/** Where the point `share` of the way along is, and that share of the height. */
export function alongPath(points: P[], share: number): P {
  const total = lengthOf(points);
  let left = total * share;
  for (let i = 1; i < points.length; i++) {
    const d = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    if (d >= left && d > 0) { const k = left / d; return [points[i - 1][0] + (points[i][0] - points[i - 1][0]) * k, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * k]; }
    left -= d;
  }
  return points[points.length - 1] ?? [0, 0];
}
const lengthOf = (points: P[]) => points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0), 0);

export function flatPath(line: SolidLine, tolerance = 0.3): P[] {
  const out: P[] = [];
  for (const seg of line.path) {
    if (!out.length) out.push(seg.a);
    for (let i = 1, n = pieces(seg, tolerance); i <= n; i++) {
      const p = pointAt(seg, i / n), last = out[out.length - 1];
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) > 1e-6) out.push(p);
    }
  }
  return out;
}

export function makeRibbons(lines: SolidLine[]): Ribbons {
  const vertices: number[] = [], indices: number[] = [], lengths: number[] = [];
  lines.forEach((line, n) => {
    const points = flatPath(line), half = Math.max(0.25, line.width / 2);
    if (points.length < 2) { lengths.push(1); return; }
    const first = points[0], last = points[points.length - 1];
    // An arrowhead belongs to the end it is nearer to. Its tip is its furthest point beyond that end.
    const tips: [P | null, P | null] = [null, null], heads: Array<{ end: 0 | 1; polygon: P[]; tip: P; way: P; size: number }> = [];
    for (const polygon of line.heads) {
      if (polygon.length < 3) continue;
      const near = (p: P) => Math.min(...polygon.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]))), end = near(last) <= near(first) ? 1 : 0;
      const at = end ? last : first, by = end ? points[points.length - 2] : points[1], d = Math.hypot(at[0] - by[0], at[1] - by[1]) || 1, way: P = [(at[0] - by[0]) / d, (at[1] - by[1]) / d];
      const ahead = (p: P) => (p[0] - at[0]) * way[0] + (p[1] - at[1]) * way[1];
      const tip = polygon.reduce((best, p) => (ahead(p) > ahead(best) ? p : best));
      const back = polygon.reduce((worst, p) => Math.max(worst, ahead(tip) - ahead(p)), 0);
      tips[end] = tip;
      heads.push({ end: end as 0 | 1, polygon, tip, way, size: back });
    }
    const whole = [...(tips[0] ? [tips[0]] : []), ...points, ...(tips[1] ? [tips[1]] : [])] as P[], total = Math.max(1e-6, lengthOf(whole));
    lengths.push(total);
    const start = vertices.length / RIBBON_SIZE;
    let run = tips[0] ? Math.hypot(first[0] - tips[0][0], first[1] - tips[0][1]) : 0, count = 0;
    const put = (p: P, t: number, way: P, along: number, across: number, end: number) => vertices.push(p[0], p[1], t, way[0], way[1], along, across, end, n);
    const pair = (p: P, t: number, way: P, along: number, end: number, wide = half) => { put(p, t, way, along, -wide, end); put(p, t, way, along, wide, end); count++; };
    points.forEach((p, i) => {
      if (i) run += Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
      const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)];
      const u: P = i ? unit(a, p) : unit(p, b), v: P = i < points.length - 1 ? unit(p, b) : u, sum: P = [u[0] + v[0], u[1] + v[1]], size = Math.hypot(...sum) || 1, way: P = [sum[0] / size, sum[1] / size];
      const head = heads.find((h) => h.end === (i ? 1 : 0));
      // Under an arrowhead the line goes on to just inside it, wherever the slope has put the head.
      if (head && (i === 0 || i === points.length - 1)) {
        if (i === 0) pair(head.tip, 0, head.way, -head.size * 0.7, -1);
        pair(head.tip, i ? 1 : 0, head.way, -head.size, i ? 1 : -1);
        if (i) pair(head.tip, 1, head.way, -head.size * 0.7, 1);
        return;
      }
      pair(p, run / total, way, 0, 0, half * Math.min(2, 2 / Math.max(0.5, size)));
    });
    for (let i = 0; i + 1 < count; i++) {
      const a = start + 2 * i;
      indices.push(a, a + 1, a + 3, a, a + 3, a + 2);
    }
    for (const { end, polygon, tip, way } of heads) {
      const base = vertices.length / RIBBON_SIZE;
      for (const p of polygon) put(tip, end, way, (p[0] - tip[0]) * way[0] + (p[1] - tip[1]) * way[1], (p[0] - tip[0]) * -way[1] + (p[1] - tip[1]) * way[0], end ? 1 : -1);
      for (let i = 1; i + 1 < polygon.length; i++) indices.push(base, base + i, base + i + 1);
    }
  });
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices), lengths };
}
const unit = (a: P, b: P): P => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
