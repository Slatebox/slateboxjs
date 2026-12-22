/**
 * Outlines laid over each other: every line and arc cut where another meets it, pieces that lie on each other made one,
 * and for each piece what covers its left and its right side. boolean2d, the STEP writer (heights) and the flat files
 * are read off that.
 *
 * It never guesses. Two places are the same within NEAR and apart past CLEAR; what falls between is not settled, and
 * the answer is null. Noise from turned notes is a thousand times under NEAR; what people draw is far over CLEAR.
 * Ovals and Bezier curves pass through whole; where one meets another note's outline the answer is null too.
 */
import { arcAngles, boxLoop, loopArea, loopBounds, pointAt, reverseSeg, turns } from "./geom";
import { spend } from "./work";
import type { Loop, P, Region, Seg } from "./types";

/** Slate units. */
export const NEAR = 1e-7;
export const CLEAR = 1e-5;
const TAU = 2 * Math.PI;
/** Past these the work could stall a page, so there is no answer. */
const MOST_PIECES = 40_000, MOST_PAIRS = 4_000_000, MOST_POINTS = 50_000;

type Arc = Extract<Seg, { k: "A" }>;
type Line = Extract<Seg, { k: "L" }>;
type Box = [x0: number, y0: number, x1: number, y1: number];

/** One piece, from vertex u to vertex v. left and right: how many times each operand covers that side. */
export interface Edge {
  seg: Seg;
  u: number;
  v: number;
  left: number[];
  right: number[];
}
export interface Arrangement {
  points: P[];
  edges: Edge[];
}

/** Thrown inside only: the case is not settled. */
const UNSETTLED = Symbol("unsettled");
const unsettled = (): never => { throw UNSETTLED; };
/** What `work` gives, or null when it met a case it cannot settle. */
export function settled<T>(work: () => T): T | null {
  try { return work(); } catch (error) { if (error === UNSETTLED) return null; throw error; }
}

export const far = (a: P, b: P): number => Math.hypot(a[0] - b[0], a[1] - b[1]);
const isCurve = (seg: Seg) => seg.k === "E" || seg.k === "C";
/** `span` as a turn from 0 to a whole one, the way the arc goes. */
const ahead = (arc: Arc, span: number) => ((arc.ccw ? span : -span) % TAU + TAU) % TAU;
const angleOf = (c: P, p: P) => Math.atan2(p[1] - c[1], p[0] - c[0]);

/** How far along (0 to 1) `p`, which is on the line or arc or beside it, falls; under 0 or over 1 is past an end. */
function along(seg: Line | Arc, p: P): number {
  if (seg.k === "L") {
    const x = seg.b[0] - seg.a[0], y = seg.b[1] - seg.a[1];
    return ((p[0] - seg.a[0]) * x + (p[1] - seg.a[1]) * y) / (x * x + y * y);
  }
  const from = angleOf(seg.c, seg.a), whole = ahead(seg, angleOf(seg.c, seg.b) - from), t = ahead(seg, angleOf(seg.c, p) - from);
  // Outside: the nearer end decides which side of the arc it is past.
  return t <= whole ? t / whole : t - whole < TAU - t ? 1 + (t - whole) : t - TAU;
}
/** From `p` to the line or circle that the piece lies on. */
function off(seg: Line | Arc, p: P): number {
  if (seg.k === "A") return Math.abs(far(p, seg.c) - seg.r);
  const x = seg.b[0] - seg.a[0], y = seg.b[1] - seg.a[1];
  return Math.abs((p[0] - seg.a[0]) * y - (p[1] - seg.a[1]) * x) / Math.hypot(x, y);
}

const middle = (seg: Seg): P => pointAt(seg, 0.5);
function boxOf(seg: Seg): Box {
  const points = [seg.a, seg.b, ...turns(seg).map((t) => pointAt(seg, t))];
  const x = points.map((p) => p[0]), y = points.map((p) => p[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
}
const meet = (a: Box, b: Box) => a[0] <= b[2] + CLEAR && b[0] <= a[2] + CLEAR && a[1] <= b[3] + CLEAR && b[1] <= a[3] + CLEAR;

/** Points that are kept once: a point within NEAR of one that is there already is that one. */
class Points {
  readonly list: P[] = [];
  private cells = new Map<string, number[]>();
  add(p: P): number {
    const size = 0.01, x = Math.floor(p[0] / size), y = Math.floor(p[1] / size);
    let found = -1;
    for (let i = Math.floor((p[0] - CLEAR) / size); i <= Math.floor((p[0] + CLEAR) / size); i++) {
      for (let j = Math.floor((p[1] - CLEAR) / size); j <= Math.floor((p[1] + CLEAR) / size); j++) {
        for (const at of this.cells.get(`${i},${j}`) ?? []) {
          const d = far(this.list[at], p);
          if (d <= NEAR) found = at;
          else if (d < CLEAR) unsettled();
        }
      }
    }
    if (found !== -1) return found;
    const key = `${x},${y}`, cell = this.cells.get(key);
    if (cell) cell.push(this.list.length); else this.cells.set(key, [this.list.length]);
    if (this.list.length === MOST_POINTS) unsettled();
    return this.list.push(p) - 1;
  }
}

/** A loop with pieces too short to matter taken out: a line beside one is drawn to where the short one ended. */
function tidy(loop: Loop): Loop {
  const out: Loop = loop.map((seg) => ({ ...seg }));
  for (let i = 0; i < out.length && out.length > 1;) {
    const seg = out[i];
    if (far(seg.a, seg.b) >= 2 * CLEAR || (seg.k !== "L" && far(seg.a, middle(seg)) >= 2 * CLEAR)) { i++; continue; }
    const next = out[(i + 1) % out.length], last = out[(i + out.length - 1) % out.length];
    if (far(seg.a, seg.b) > NEAR && next.k !== "L" && last.k !== "L") unsettled();
    if (next.k === "L" || last.k !== "L") next.a = seg.a; else last.b = seg.b;
    out.splice(i, 1);
  }
  return out;
}

/** An arc cut at its highest and lowest points, so each piece only climbs or only falls. */
function climbs(arc: Arc): Seg[] {
  const { from, turn } = arcAngles(arc);
  const stops: P[] = [];
  const first = Math.ceil(((arc.ccw ? from : from + turn) - Math.PI / 2) / Math.PI), low = arc.ccw ? from : from + turn;
  for (let n = first; n * Math.PI + Math.PI / 2 < low + Math.abs(turn); n++) stops.push([arc.c[0], arc.c[1] + (n % 2 ? -arc.r : arc.r)]);
  if (!arc.ccw) stops.reverse();
  const points = [arc.a, ...stops.filter((p) => far(p, arc.a) > CLEAR && far(p, arc.b) > CLEAR), arc.b];
  return points.slice(1).map((b, i) => ({ ...arc, a: points[i], b }));
}

interface Piece {
  seg: Seg;
  op: number;
  /** Which region it came from: a region's own curves are taken to be sound. */
  region: number;
  box: Box;
  ends: [number, number];
  cuts: Set<number>;
}

/** Whether two pieces, one of them an oval's or a Bezier curve's, are clearly apart. */
function apart(a: Seg, b: Seg): boolean {
  const parts = (seg: Seg): [Seg, number, number] => [seg, 0, 1];
  /** A box round the piece from t0 to t1, by the points of a flat curve through it. */
  const around = ([seg, t0, t1]: [Seg, number, number]): Box => {
    const p = pointAt(seg, t0), q = pointAt(seg, t1);
    let by = 0;
    if (seg.k === "C") {
      const bend = Math.max(Math.hypot(seg.a[0] - 2 * seg.c1[0] + seg.c2[0], seg.a[1] - 2 * seg.c1[1] + seg.c2[1]), Math.hypot(seg.c1[0] - 2 * seg.c2[0] + seg.b[0], seg.c1[1] - 2 * seg.c2[1] + seg.b[1]));
      by = 0.75 * bend * (t1 - t0) ** 2;
    } else if (seg.k !== "L") {
      const turn = Math.abs(seg.k === "A" ? arcAngles(seg).turn : seg.t1 - seg.t0) * (t1 - t0), r = seg.k === "A" ? seg.r : Math.max(seg.rx, seg.ry);
      by = r * (1 - Math.cos(Math.min(Math.PI, turn / 2)));
    }
    return [Math.min(p[0], q[0]) - by, Math.min(p[1], q[1]) - by, Math.max(p[0], q[0]) + by, Math.max(p[1], q[1]) + by];
  };
  const stack: Array<[[Seg, number, number], [Seg, number, number]]> = [[parts(a), parts(b)]];
  for (let steps = 0; stack.length; steps++) {
    const [p, q] = stack.pop()!, x = around(p), y = around(q);
    if (!meet(x, y)) continue;
    const wide = Math.max(x[2] - x[0], x[3] - x[1]), other = Math.max(y[2] - y[0], y[3] - y[1]);
    if (steps > 20_000 || (wide < CLEAR && other < CLEAR)) return false;
    const [cut, rest] = wide >= other ? [p, q] : [q, p], mid = (cut[1] + cut[2]) / 2;
    stack.push([[cut[0], cut[1], mid], rest], [[cut[0], mid, cut[2]], rest]);
  }
  return true;
}

/** Both circles' (or a line's and a circle's) common points; `known` are the vertices already found on both pieces. */
function crossings(e: Line | Arc, f: Line | Arc, known: P[]): P[] {
  const noise = 8 * Number.EPSILON * Math.max(1, Math.abs(e.a[0]), Math.abs(e.a[1]), Math.abs(f.a[0]), Math.abs(f.a[1]));
  if (e.k === "L" && f.k === "L") {
    if (known.length) return [];
    const ux = e.b[0] - e.a[0], uy = e.b[1] - e.a[1], vx = f.b[0] - f.a[0], vy = f.b[1] - f.a[1], down = ux * vy - uy * vx;
    const sine = Math.abs(down) / (Math.hypot(ux, uy) * Math.hypot(vx, vy));
    if (sine < 1e-14) return [];
    const wx = f.a[0] - e.a[0], wy = f.a[1] - e.a[1], t = (wx * vy - wy * vx) / down, s = (wx * uy - wy * ux) / down;
    if (t <= 0 || t >= 1 || s <= 0 || s >= 1) return [];
    if (noise > (sine * NEAR) / 4) unsettled();
    return [[e.a[0] + ux * t, e.a[1] + uy * t]];
  }
  if (known.length > 1) return [];
  // The line through both common points, by its nearest point to a circle's middle, and half the way between them.
  let foot: P, way: P, half: number, inside: number;
  const arc = (e.k === "A" ? e : f) as Arc;
  if (e.k === "L" || f.k === "L") {
    const line = (e.k === "L" ? e : f) as Line, long = far(line.a, line.b);
    way = [(line.b[0] - line.a[0]) / long, (line.b[1] - line.a[1]) / long];
    const t = (arc.c[0] - line.a[0]) * way[0] + (arc.c[1] - line.a[1]) * way[1];
    foot = [line.a[0] + way[0] * t, line.a[1] + way[1] * t];
    const h = Math.abs((arc.c[0] - line.a[0]) * way[1] - (arc.c[1] - line.a[1]) * way[0]);
    inside = arc.r - h;
    half = inside > 0 ? Math.sqrt(inside * (arc.r + h)) : 0;
  } else {
    const other = (e.k === "A" && arc === e ? f : e) as Arc, d = far(arc.c, other.c), r = arc.r, s = other.r;
    if (d <= NEAR && Math.abs(r - s) <= NEAR) return [];
    if (d < CLEAR && Math.abs(r - s) < CLEAR) return unsettled();
    inside = Math.min(r + s - d, d - Math.abs(r - s));
    if (d < NEAR) return [];
    const x = (d * d + (r - s) * (r + s)) / (2 * d), to: P = [(other.c[0] - arc.c[0]) / d, (other.c[1] - arc.c[1]) / d];
    way = [-to[1], to[0]];
    foot = [arc.c[0] + to[0] * x, arc.c[1] + to[1] * x];
    half = inside > 0 ? Math.sqrt(Math.max(0, (r - x) * (r + x))) : 0;
  }
  if (inside <= -CLEAR) return [];
  const within = (p: P) => [e, f].every((seg) => { const t = along(seg, p); return t > 0 && t < 1; });
  if (inside < CLEAR) {
    // They touch, and only there; or nearly do, which is not settled.
    const near = [e, f].every((seg) => { const t = along(seg, foot); return (t > 0 && t < 1) || Math.min(far(foot, seg.a), far(foot, seg.b)) < CLEAR; });
    if (Math.abs(inside) > NEAR) return known.length || near ? unsettled() : [];
    return known.length || !within(foot) ? [] : [foot];
  }
  const both: P[] = [[foot[0] + way[0] * half, foot[1] + way[1] * half], [foot[0] - way[0] * half, foot[1] - way[1] * half]];
  if (known.length) both.splice(far(both[0], known[0]) < far(both[1], known[0]) ? 0 : 1, 1);
  return both.filter(within);
}

/** A rising or falling run of an edge, for counting what a level line crosses. */
interface Run { edge: number; y0: number; y1: number; x0: number; x1: number; xAt(y: number): number; sign: number }

function runsOf(edge: number, seg: Seg, a: P, b: P): Run[] {
  const box = boxOf(seg);
  if (!isCurve(seg)) {
    const right = seg.k === "A" && middle(seg)[0] > seg.c[0];
    return a[1] === b[1] ? [] : [{
      edge, y0: Math.min(a[1], b[1]), y1: Math.max(a[1], b[1]), x0: Math.min(box[0], a[0], b[0]), x1: Math.max(box[2], a[0], b[0]), sign: b[1] > a[1] ? 1 : -1,
      xAt: (y) => {
        if (seg.k === "A") return seg.c[0] + (right ? 1 : -1) * Math.sqrt(Math.max(0, seg.r * seg.r - (y - seg.c[1]) ** 2));
        return a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]);
      },
    }];
  }
  const stops = [0, ...turns(seg).sort((p, q) => p - q), 1], out: Run[] = [];
  for (let i = 1; i < stops.length; i++) {
    const p = stops[i - 1] ? pointAt(seg, stops[i - 1]) : a, q = stops[i] < 1 ? pointAt(seg, stops[i]) : b;
    if (p[1] === q[1]) continue;
    const up = q[1] > p[1];
    out.push({
      edge, y0: Math.min(p[1], q[1]), y1: Math.max(p[1], q[1]), x0: Math.min(p[0], q[0]), x1: Math.max(p[0], q[0]), sign: up ? 1 : -1,
      xAt: (y) => {
        let low = stops[i - 1], high = stops[i];
        for (let n = 0; n < 60; n++) { const t = (low + high) / 2; if ((pointAt(seg, t)[1] < y) === up) low = t; else high = t; }
        return pointAt(seg, (low + high) / 2)[0];
      },
    });
  }
  return out;
}

/** The pieces of all operands laid over each other, or null. Regions of one operand may overlap. */
export function arrange(operands: Region[][]): Arrangement | null {
  return settled(() => {
    const points = new Points(), pieces: Piece[] = [];
    let region = 0;
    operands.forEach((regions, op) => regions.forEach((one) => {
      region++;
      [one.outer, ...one.holes].forEach((given, i) => {
        const loop = tidy(given);
        loop.forEach((seg, n) => {
          for (const p of [seg.a, seg.b]) if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || Math.abs(p[0]) > 1e7 || Math.abs(p[1]) > 1e7) unsettled();
          if (far(seg.b, loop[(n + 1) % loop.length].a) > CLEAR) unsettled();
        });
        if (!loop.length || !(i ? loopArea(loop) < 0 : loopArea(loop) > 0)) unsettled();
        for (const seg of loop) for (const part of seg.k === "A" ? climbs(seg) : [seg]) pieces.push({ seg: part, op, region, box: boxOf(part), ends: [0, 0], cuts: new Set() });
      });
    }));
    if (pieces.length > MOST_PIECES) unsettled();
    for (const piece of pieces) piece.ends = [points.add(piece.seg.a), points.add(piece.seg.b)];

    const order = pieces.slice().sort((a, b) => a.box[0] - b.box[0]);
    let pairs = 0, open: Piece[] = [];
    for (const e of order) {
      open = open.filter((f) => f.box[2] + CLEAR >= e.box[0]);
      spend(open.length);
      for (const f of open) {
        if (++pairs > MOST_PAIRS) unsettled();
        if (!meet(e.box, f.box)) continue;
        if (isCurve(e.seg) || isCurve(f.seg)) {
          if (e.region !== f.region && !apart(e.seg, f.seg)) unsettled();
          continue;
        }
        const a = e.seg as Line | Arc, b = f.seg as Line | Arc, known = new Set<number>();
        for (const [on, at] of [[e, f], [f, e]] as const) {
          for (const end of at.ends) {
            if (on.ends.includes(end)) { known.add(end); continue; }
            const p = points.list[end], seg = on.seg as Line | Arc, t = along(seg, p);
            if (t <= 0 || t >= 1) continue;
            const d = off(seg, p);
            if (d >= CLEAR) continue;
            if (d > NEAR) unsettled();
            on.cuts.add(end);
            known.add(end);
          }
        }
        for (const p of crossings(a, b, [...known].map((id) => points.list[id]))) {
          const id = points.add(p);
          for (const one of [e, f]) if (!one.ends.includes(id)) one.cuts.add(id);
        }
      }
      open.push(e);
    }

    // Cut, and one edge for all that lie on each other.
    const at = new Map<string, number[]>(), edges: Array<{ seg: Seg; u: number; v: number; net: number[] }> = [];
    for (const { seg, op, ends, cuts } of pieces) {
      const stops = [ends[0], ...[...cuts].map((id) => ({ id, t: along(seg as Line | Arc, points.list[id]) })).sort((p, q) => p.t - q.t).map((p) => p.id), ends[1]];
      for (let i = 1; i < stops.length; i++) {
        const u = stops[i - 1], v = stops[i];
        if (u === v) { if (isCurve(seg)) unsettled(); continue; }
        const part = { ...seg, a: points.list[u], b: points.list[v] }, key = u < v ? `${u},${v}` : `${v},${u}`;
        let same = -1;
        for (const n of at.get(key) ?? []) {
          const d = far(middle(edges[n].seg), middle(part));
          if (d <= NEAR && !isCurve(part) && !isCurve(edges[n].seg)) same = n;
          else if (d < CLEAR) unsettled();
        }
        if (same === -1) {
          same = edges.push({ seg: part, u, v, net: operands.map(() => 0) }) - 1;
          const list = at.get(key);
          if (list) list.push(same); else at.set(key, [same]);
        }
        edges[same].net[op] += edges[same].u === u ? 1 : -1;
      }
    }

    const kept = edges.filter((edge) => edge.net.some(Boolean));
    return { points: points.list, edges: covered(kept, points.list) };
  });
}

/** What covers each side of each edge: a level line from its middle to the right, counting what it crosses. */
function covered(edges: Array<{ seg: Seg; u: number; v: number; net: number[] }>, points: P[]): Edge[] {
  const runs = edges.map((edge, i) => runsOf(i, edge.seg, points[edge.u], points[edge.v])), all = runs.flat();
  let low = Infinity, high = -Infinity;
  for (const run of all) { low = Math.min(low, run.y0); high = Math.max(high, run.y1); }
  const rows = Math.max(1, Math.min(256, all.length)), row = (y: number) => Math.min(rows - 1, Math.max(0, Math.floor(((y - low) / (high - low || 1)) * rows)));
  const table: Run[][] = Array.from({ length: rows }, () => []);
  for (const run of all) for (let i = row(run.y0), end = row(run.y1); i <= end; i++) table[i].push(run);

  return edges.map((edge, i) => {
    // The middle of the edge, or for a curve that turns back, of its tallest run.
    const own = runs[i].reduce<Run | null>((best, run) => (!best || run.y1 - run.y0 > best.y1 - best.y0 ? run : best), null);
    let m = middle(edge.seg);
    if (isCurve(edge.seg)) {
      if (!own) return unsettled();
      const y = (own.y0 + own.y1) / 2;
      m = [own.xAt(y), y];
    }
    const [x, y] = m, sum = edge.net.map(() => 0);
    let crossed = 0;
    spend(table[row(y)].length);
    for (const run of table[row(y)]) {
      if (run.y0 >= y || run.y1 < y) continue;
      if (run === own) { crossed = run.sign; continue; }
      if (run.x1 < x - CLEAR) continue;
      let sideways = run.x0 - x;
      if (sideways < CLEAR) sideways = run.xAt(y) - x;
      if (Math.abs(sideways) < NEAR) unsettled();
      if (sideways > 0) edges[run.edge].net.forEach((net, op) => { sum[op] += run.sign * net; });
    }
    // The count is of the side the line sets off to; a level edge is seen from just below.
    const onRight = crossed ? crossed > 0 : points[edge.v][0] > points[edge.u][0];
    const left = onRight ? sum.map((n, op) => n + edge.net[op]) : sum, right = onRight ? sum : sum.map((n, op) => n - edge.net[op]);
    if ([...left, ...right].some((n) => n < 0)) unsettled();
    return { seg: edge.seg, u: edge.u, v: edge.v, left, right };
  });
}

/** An edge the way round that a use of it needs. */
export interface Directed { seg: Seg; u: number; v: number }
export const turnRound = <T extends Directed>(edge: T): T => ({ ...edge, seg: reverseSeg(edge.seg), u: edge.v, v: edge.u });

/** The edges at one vertex by angle, counter-clockwise, read a little way out: none crosses another before that. */
export function fan(at: number, edges: Directed[]): Directed[] {
  const reach = Math.min(...edges.map((edge) => far(edge.seg.a, edge.seg.b))) / 2;
  const placed = edges.map((edge) => {
    const { seg } = edge.u === at ? edge : turnRound(edge);
    if (isCurve(seg)) return unsettled();
    if (seg.k !== "A") return { edge, angle: angleOf(seg.a, seg.b) };
    const start = angleOf(seg.c, seg.a), step = 2 * Math.asin(Math.min(1, reach / (2 * seg.r))), angle = start + (seg.ccw ? step : -step);
    return { edge, angle: angleOf(seg.a, [seg.c[0] + seg.r * Math.cos(angle), seg.c[1] + seg.r * Math.sin(angle)]) };
  }).sort((p, q) => p.angle - q.angle);
  placed.forEach((one, i) => {
    const next = placed[(i + 1) % placed.length], gap = i + 1 < placed.length ? next.angle - one.angle : next.angle + TAU - one.angle;
    if (gap * reach < NEAR) unsettled();
  });
  return placed.map((one) => one.edge);
}

/** Directed edges with the kept side on their left, as closed loops that visit no vertex twice. */
export function trace<T extends Directed>(edges: T[]): T[][] {
  const at = new Map<number, T[]>();
  for (const edge of edges) for (const v of [edge.u, edge.v]) { const list = at.get(v); if (list) list.push(edge); else at.set(v, [edge]); }
  const next = new Map<T, T>();
  for (const [v, list] of at) {
    // Round the vertex, clockwise from an edge that comes in is the kept side, and the edge that ends it goes out.
    const round = list.length === 2 ? list : fan(v, list) as T[];
    round.forEach((edge, i) => {
      if (edge.v !== v) return;
      const out = round[(i + round.length - 1) % round.length];
      if (out.u !== v) unsettled();
      next.set(edge, out);
    });
  }
  const loops: T[][] = [], used = new Set<T>();
  for (const first of edges) {
    if (used.has(first)) continue;
    let path: T[] = [];
    const seen = new Map<number, number>();
    for (let edge = first; !used.has(edge); edge = next.get(edge) ?? unsettled()) {
      used.add(edge);
      seen.set(edge.u, path.length);
      path.push(edge);
      const back = seen.get(edge.v);
      if (back === undefined) continue;
      const loop = path.slice(back);
      path = path.slice(0, back);
      for (const one of loop) seen.delete(one.u);
      loops.push(loop);
    }
    if (path.length) unsettled();
  }
  return loops;
}

/** Two pieces that follow each other as one, when they lie on one line or one circle and turn at most `most` in all. */
export function join(s: Seg, t: Seg, most: number, dropped: P[] = [s.b]): Seg | null {
  if (s.k === "L" && t.k === "L") {
    const one: Line = { k: "L", a: s.a, b: t.b };
    if (far(one.a, one.b) < CLEAR || dropped.some((p) => off(one, p) > NEAR)) return null;
    return (s.b[0] - s.a[0]) * (t.b[0] - t.a[0]) + (s.b[1] - s.a[1]) * (t.b[1] - t.a[1]) > 0 ? one : null;
  }
  if (s.k !== "A" || t.k !== "A" || s.ccw !== t.ccw || far(s.c, t.c) > NEAR || Math.abs(s.r - t.r) > NEAR) return null;
  return Math.abs(arcAngles(s).turn) + Math.abs(arcAngles(t).turn) <= most + 1e-9 ? { ...s, b: t.b } : null;
}

/** A loop with lines on one line and arcs of one circle joined; a whole circle is two halves. */
export function joined(loop: Loop): Loop {
  const out = loop.map((seg) => ({ seg, dropped: [] as P[] }));
  const first = loop[0];
  if (first.k === "A" && loop.every((seg) => seg.k === "A" && seg.ccw === first.ccw && far(seg.c, first.c) <= NEAR && Math.abs(seg.r - first.r) <= NEAR)) {
    const { c, r, ccw } = first, east: P = [c[0] + r, c[1]], west: P = [c[0] - r, c[1]];
    return [{ k: "A", a: east, b: west, c, r, ccw }, { k: "A", a: west, b: east, c, r, ccw }];
  }
  for (let i = 0; out.length > 2 && i < out.length;) {
    const n = (i + 1) % out.length, dropped = [...out[i].dropped, out[i].seg.b, ...out[n].dropped];
    const one = join(out[i].seg, out[n].seg, TAU - 1e-6, dropped);
    if (!one) { i++; continue; }
    out[i] = { seg: one, dropped };
    out.splice(n, 1);
    if (n < i) i--;
  }
  return out.map((piece) => piece.seg);
}

/** How often a loop goes round a point that is not on it, counter-clockwise. */
function winding(loop: Loop, [x, y]: P): number {
  let count = 0;
  for (const seg of loop) for (const part of seg.k === "A" ? climbs(seg) : [seg]) for (const run of runsOf(0, part, part.a, part.b)) {
    if (run.y0 < y && run.y1 >= y && run.x1 >= x && (run.x0 > x || run.xAt(y) > x)) count += run.sign;
  }
  return count;
}

/** Closed runs of edges with the kept side on their left, sorted out: each hole goes to the smallest outline round it. */
export function nest<T extends Directed>(paths: T[][]): Array<{ outer: T[]; holes: T[][] }> {
  const sized = paths.map((path) => {
    const loop = path.map((edge) => edge.seg);
    return { path, loop, area: loopArea(loop), holes: [] as T[][] };
  });
  const outers = sized.filter((one) => one.area > 0).map((one) => ({ ...one, box: around(one.loop) })), byArea = outers.slice().sort((a, b) => a.area - b.area);
  for (const { path, loop, area } of sized) {
    if (area > 0) continue;
    if (area === 0) unsettled();
    // The middle of an edge as it was cut, not an end: a hole may touch the outline at a vertex, and nowhere else.
    const p = middle(loop[0]);
    const holder = byArea.find((o) => o.area > -area && p[0] >= o.box[0] && p[0] <= o.box[2] && p[1] >= o.box[1] && p[1] <= o.box[3] && winding(o.loop, p) > 0);
    (holder ?? unsettled()).holes.push(path);
  }
  return outers.map(({ path, holes }) => ({ outer: path, holes }));
}
const around = (loop: Loop): Box => loop.map(boxOf).reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);

/** The edges that bound where `inside` says a side is kept, that side on their left. */
export function boundary(edges: Edge[], inside: (cover: number[]) => boolean): Directed[] {
  return edges.flatMap((edge): Directed[] => {
    const left = inside(edge.left);
    return left === inside(edge.right) ? [] : [left ? edge : turnRound<Directed>(edge)];
  });
}
const asLoop = (path: Directed[]) => joined(path.map((edge) => edge.seg));
export const regionsOf = (edges: Directed[]): Region[] => nest(trace(edges)).map(({ outer, holes }) => ({ outer: asLoop(outer), holes: holes.map(asLoop) }));

/** How many boxes are laid round some loops, so that no place among them is gone round less than no times. */
const ROUND = 64;
/** What loops fill that may cross themselves and each other, by how often they go round each place; or null. */
export function wound(loops: Loop[], rule: "nonzero" | "evenodd"): Region[] | null {
  const box = loopBounds(loops);
  if (!box) return [];
  const round = boxLoop(box.min[0] - 1, box.min[1] - 1, box.max[0] + 1, box.max[1] + 1);
  const laid = arrange([[
    ...Array.from({ length: ROUND }, (_, i) => ({ outer: round, holes: i ? [] : loops.filter((loop) => loopArea(loop) < 0) })),
    ...loops.filter((loop) => loopArea(loop) > 0).map((outer) => ({ outer, holes: [] })),
  ]]);
  const filled = ([times]: number[]) => times > 0 && (rule === "nonzero" ? times !== ROUND : (times - ROUND) % 2 !== 0);
  return laid && settled(() => regionsOf(boundary(laid.edges, filled)));
}
