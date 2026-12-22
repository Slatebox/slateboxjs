/**
 * Outlines as closed runs of straight sides, for meshes. Two outlines that share a piece share its points to the last
 * bit, whichever way round each runs, so parts that touch leave no sliver between them.
 */
import { loopArea, pieces, pointAt, reverseSeg, sidesOf } from "./geom";
import { simpleLoops, windingAt } from "./loops";
import type { Loop, P, Region } from "./types";
import { spend } from "./work";

export interface Ring {
  points: P[];
  /** Whether the outline turns at the point: not where a curve was cut into sides. */
  corners: boolean[];
  /** x, y, x2, y2 */
  box: [number, number, number, number];
}

/** Places are kept to this many slate units, so the same place worked out two ways is one place. */
const GRID = 1e-7;
export const snap = (value: number): number => Math.round(value / GRID) * GRID;
/** A turn of more than this is a corner. */
const CORNER = Math.cos(Math.PI / 9);

/** A loop as a ring within `tolerance` of it; null when nothing is left of it. */
export function ringOf(loop: Loop, tolerance: number): Ring | null {
  const points: P[] = [], joints: boolean[] = [];
  const add = (p: P, joint: boolean) => {
    const at: P = [snap(p[0]), snap(p[1])], last = points[points.length - 1];
    if (last && last[0] === at[0] && last[1] === at[1]) joints[joints.length - 1] ||= joint;
    else points.push(at), joints.push(joint);
  };
  for (const seg of loop) {
    const back = seg.a[0] > seg.b[0] || (seg.a[0] === seg.b[0] && seg.a[1] > seg.b[1]), way = back ? reverseSeg(seg) : seg, n = pieces(seg, tolerance);
    for (let i = 0; i < n; i++) add(pointAt(way, (back ? n - i : i) / n), i === 0);
  }
  while (points.length && points[0][0] === points[points.length - 1][0] && points[0][1] === points[points.length - 1][1]) { points.pop(); joints[0] ||= joints.pop()!; }
  if (points.length < 3) return null;
  const n = points.length, box: Ring["box"] = [Infinity, Infinity, -Infinity, -Infinity];
  const corners = points.map((p, i) => {
    box[0] = Math.min(box[0], p[0]); box[1] = Math.min(box[1], p[1]); box[2] = Math.max(box[2], p[0]); box[3] = Math.max(box[3], p[1]);
    if (!joints[i]) return false;
    const a = points[(i + n - 1) % n], b = points[(i + 1) % n], ux = p[0] - a[0], uy = p[1] - a[1], vx = b[0] - p[0], vy = b[1] - p[1];
    return ux * vx + uy * vy < CORNER * Math.hypot(ux, uy) * Math.hypot(vx, vy);
  });
  return { points, corners, box };
}

export const ringsOf = (region: Region, tolerance: number): Ring[] =>
  [region.outer, ...region.holes].map((loop) => ringOf(loop, tolerance)).filter((ring): ring is Ring => ring !== null);

export function turned({ points, corners, box }: Ring): Ring {
  return { points: [...points].reverse(), corners: [...corners].reverse(), box };
}

const plain = new WeakMap<Ring, Region[]>();
/** A ring as an outline of straight sides. */
export function outlineOf(ring: Ring): Region[] {
  let out = plain.get(ring);
  if (!out) plain.set(ring, (out = [{ outer: sidesOf(ring.points), holes: [] }]));
  return out;
}

/** Counter-clockwise: more than 0. */
export const areaOf = (ring: Ring): number => loopArea(outlineOf(ring)[0].outer);
/** Whether a point is inside the outline and the holes of a region. */
export const inside = (rings: Ring[], at: P): boolean => rings.reduce((turns, ring) => turns + windingAt(outlineOf(ring), at), 0) !== 0;

/** Rings of one shape that meet at points, cut so that each such point is a corner of both, and none passes a point twice. */
export function noded(rings: Ring[], reach: number): Ring[] {
  const all = rings.flatMap((ring) => ring.points);
  spend((all.length ** 2) / 4);
  return rings.flatMap((ring) => simpleLoops(outlineOf(ring)[0].outer.flatMap(({ a, b }): Loop => {
    const dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy);
    const on = all.map((p) => ({ p, t: ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / long, off: Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / long }))
      .filter(({ t, off }) => off <= reach && t > reach && t < long - reach).sort((p, q) => p.t - q.t).map(({ p }) => p);
    return [a, ...on].map((p, i) => ({ k: "L", a: p, b: i < on.length ? on[i] : b }));
  })).flatMap((loop) => ringOf(loop, 1) ?? []));
}
