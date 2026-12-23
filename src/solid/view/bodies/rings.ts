/**
 * Outlines as rings of points, for the bodies of a presentation: what they are (round, straight, star, a rounded box),
 * and rings made from them. A ring's material is on its left: outlines run counter-clockwise, holes clockwise, y up. Pure.
 */
import type { P } from "../../types";
import type { Shape } from "../shape";

/** As ../shape.ts has them (EDGE, EDGE_SIZE): this file is apart from the view's and takes nothing from it. */
export const RIM = 0, INNER = 3, EDGE_SIZE = 9;

export type V = [number, number, number];

export const area = (ring: P[]): number => { let s = 0; for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };
export const boxOf = (points: P[]): [number, number, number, number] => {
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const p of points) { x = Math.min(x, p[0]); y = Math.min(y, p[1]); x2 = Math.max(x2, p[0]); y2 = Math.max(y2, p[1]); }
  return [x, y, x2, y2];
};
export const within = (ring: P[], [x, y]: P): boolean => {
  let odd = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) odd = !odd; }
  return odd;
};
/** Its center of mass. */
export const middleOf = (ring: P[]): P => {
  const [ox, oy] = ring[0];
  let x = 0, y = 0, a = 0;
  for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length], c = (p[0] - ox) * (q[1] - oy) - (q[0] - ox) * (p[1] - oy); a += c; x += (p[0] + q[0] - 2 * ox) * c; y += (p[1] + q[1] - 2 * oy) * c; }
  return a ? [ox + x / (3 * a), oy + y / (3 * a)] : [ox, oy];
};
/** How far a point is from the nearest side of any ring. */
export function nearest(rings: P[][], [x, y]: P): number {
  let best = Infinity;
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))), u = x - a[0] - t * dx, v = y - a[1] - t * dy;
    best = Math.min(best, u * u + v * v);
  }
  return Math.sqrt(best);
}
/** How much the way turns at each point, -180 to 180 degrees, to the left. */
export const bends = (ring: P[]): number[] => ring.map((p, i) => {
  const n = ring.length, a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], x = p[0] - a[0], y = p[1] - a[1], u = b[0] - p[0], v = b[1] - p[1];
  return (Math.atan2(x * v - y * u, x * u + y * v) * 180) / Math.PI;
});
/** Its corners: where it turns by more than 12 degrees. */
export const cornersOf = (ring: P[]): P[] => { const turn = bends(ring); return ring.filter((_, i) => Math.abs(turn[i]) > 12); };
/** Whether all of the outline is seen from `c`. */
export const starred = (ring: P[], c: P): boolean => { const least = (1e-6 * Math.abs(area(ring))) / ring.length; return ring.every((p, i) => { const q = ring[(i + 1) % ring.length]; return (p[0] - c[0]) * (q[1] - c[1]) - (p[1] - c[1]) * (q[0] - c[0]) > least; }); };
/** The share of the outline that runs in curves. */
export function curved(ring: P[]): number {
  const turn = bends(ring).map(Math.abs), soft = (t: number) => t > 0.1 && t < 12, n = ring.length;
  let all = 0, some = 0;
  ring.forEach((p, i) => { const q = ring[(i + 1) % n], long = Math.hypot(q[0] - p[0], q[1] - p[1]); all += long; if (soft(turn[i]) || soft(turn[(i + 1) % n])) some += long; });
  return some / all;
}
/** A box, its corners round or not. */
export const boxy = (ring: P[]): boolean => { const [a, b, c, d] = boxOf(ring); return area(ring) > 0.9 * (c - a) * (d - b); };

export const toward = (ring: P[], c: P, share: number): P[] => ring.map((p) => [c[0] + (p[0] - c[0]) * share, c[1] + (p[1] - c[1]) * share]);
/** With points no further apart than `most`. */
export const finer = (ring: P[], most: number): P[] => ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / most)); return Array.from({ length: n }, (_, k): P => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]); });

/** An open run of points without those that say nothing: none is left out that is further than `off` from what stays. */
export function thinned(points: P[], off: number): P[] {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length), todo: Array<[number, number]> = [[0, points.length - 1]];
  keep[0] = keep[points.length - 1] = 1;
  while (todo.length) {
    const [a, b] = todo.pop()!, p = points[a], q = points[b], dx = q[0] - p[0], dy = q[1] - p[1], long = Math.hypot(dx, dy);
    let far = off, at = -1;
    for (let i = a + 1; i < b; i++) { const x = points[i][0] - p[0], y = points[i][1] - p[1], d = long > 1e-9 ? Math.abs(x * dy - y * dx) / long : Math.hypot(x, y); if (d > far) { far = d; at = i; } }
    if (at > 0) { keep[at] = 1; todo.push([a, at], [at, b]); }
  }
  return points.filter((_, i) => keep[i]);
}
/** The same for a ring, with as few points as will do: from its sharpest corner on, each side as long as it may be. */
export function simpler(ring: P[], off: number): P[] {
  const n = ring.length;
  if (n < 5) return ring;
  const turn = bends(ring).map(Math.abs), first = turn.indexOf(Math.max(...turn)), at = (i: number) => ring[(first + i) % n], out: P[] = [];
  for (let i = 0; i < n;) {
    const p = at(i);
    out.push(p);
    let to = i + 1;
    // No side goes round more than a sixth of it, or a circle would lose its shape before it is far off.
    for (let j = i + 2; j <= n && j - i <= Math.max(2, n / 6); j++) {
      const q = at(j), dx = q[0] - p[0], dy = q[1] - p[1], long = Math.hypot(dx, dy);
      let fits = long > 1e-9;
      for (let k = i + 1; fits && k < j; k++) { const [x, y] = at(k), t = ((x - p[0]) * dx + (y - p[1]) * dy) / long; fits = Math.abs((x - p[0]) * dy - (y - p[1]) * dx) / long <= off && t > -off && t < long + off; }
      if (!fits) break;
      to = j;
    }
    i = to;
  }
  return out.length > 2 ? out : ring;
}

const waysOf = (ring: P[]) => ring.map((p, i): P => { const q = ring[(i + 1) % ring.length], s = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / s, (q[1] - p[1]) / s]; });

/** Every point moved in by so much, whatever becomes of the outline: enough to look up a color there, not to build on. */
export const shifted = (ring: P[], by: number, ways = waysOf(ring)) => ring.map((p, i): P => {
  const a = ways[(i + ring.length - 1) % ring.length], b = ways[i], x = -a[1] - b[1], y = a[0] + b[0], s = Math.max(0.35, (x * x + y * y) / 2);
  return [p[0] + (x / s) * by, p[1] + (y / s) * by];
});

/** A ring moved `by` into its material, point for point; null where it would fold over itself or meet its other side. */
export function inset(ring: P[], by: number, careful = true): P[] | null {
  if (!by) return ring;
  const n = ring.length, ways = waysOf(ring), out = shifted(ring, by, ways);
  for (let i = 0; i < n; i++) { const p = out[i], q = out[(i + 1) % n]; if ((q[0] - p[0]) * ways[i][0] + (q[1] - p[1]) * ways[i][1] < 0) return null; }
  // A narrow place: a point that comes nearer to a far side than half of what is left.
  if (careful && n < 400) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const apart = Math.abs(i - j);
    if (apart < 2 || apart > n - 2) continue;
    const a = ring[j], x = out[i][0] - a[0], y = out[i][1] - a[1], w = ways[j], d = -x * w[1] + y * w[0];
    if (d >= by * 0.98 || d <= -by * 3) continue;
    const q = ring[(j + 1) % n], t = x * w[0] + y * w[1];
    if (t > 0 && t < Math.hypot(q[0] - a[0], q[1] - a[1])) return null;
  }
  return out;
}

/** The outlines of an exact part, as its own mesh has them at its top. */
export function ringsOfShape({ edges: e, max }: Pick<Shape, "edges" | "max">): P[][] {
  const next = new Map<string, Array<[P, P]>>(), key = (x: number, y: number) => `${x.toFixed(4)},${y.toFixed(4)}`;
  for (let i = 0; i < e.length; i += EDGE_SIZE) if (e[i + 8] === RIM && e[i + 2] >= max[2] - 1e-3) { const k = key(e[i], e[i + 1]), side: [P, P] = [[e[i], e[i + 1]], [e[i + 3], e[i + 4]]]; const there = next.get(k); if (there) there.push(side); else next.set(k, [side]); }
  const out: P[][] = [];
  for (const first of next.keys()) while (next.get(first)?.length) {
    const ring: P[] = [];
    for (let at = first; next.get(at)?.length;) { const [a, b] = next.get(at)!.pop()!; ring.push(a); at = key(b[0], b[1]); }
    const clean = tidy(ring);
    if (clean.length > 2) out.push(clean);
  }
  return out.sort((a, b) => area(b) - area(a));
}
/** Without points that lie on the one after them. */
export const tidy = (ring: P[]): P[] => ring.filter((p, i) => { const q = ring[(i + 1) % ring.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02; });

/** a, b, c, d, e, f as SVG writes them. */
export type Matrix = [number, number, number, number, number, number];
/** A path as absolute commands: svg.js's PathArray, or what stands in for it (../../svgPath.ts). */
export type Commands = ReadonlyArray<ReadonlyArray<string | number>>;
/** A path's subpaths as points, `off` from the true curve at most. */
export function flatPath(commands: Commands, [a, b, c, e, f, g]: Matrix = [1, 0, 0, 1, 0, 0], off = 0.2): Array<{ points: P[]; closed: boolean }> {
  const out: Array<{ points: P[]; closed: boolean }> = [], place = (x: number, y: number): P => [a * x + c * y + f, b * x + e * y + g];
  let run: P[] = [], x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, last = "";
  const end = (closed: boolean) => { if (run.length > 1) out.push({ points: run, closed }); run = []; };
  const curve = (x1: number, y1: number, x2: number, y2: number, u: number, v: number) => {
    const [p, q, r, s] = [place(x, y), place(x1, y1), place(x2, y2), place(u, v)], bend = Math.max(Math.hypot(p[0] - 2 * q[0] + r[0], p[1] - 2 * q[1] + r[1]), Math.hypot(q[0] - 2 * r[0] + s[0], q[1] - 2 * r[1] + s[1])), n = Math.min(64, Math.max(1, Math.ceil(Math.sqrt((0.75 * bend) / off))));
    for (let i = 1; i <= n; i++) { const t = i / n, w = 1 - t, k = [w * w * w, 3 * w * w * t, 3 * w * t * t, t * t * t]; run.push([k[0] * p[0] + k[1] * q[0] + k[2] * r[0] + k[3] * s[0], k[0] * p[1] + k[1] * q[1] + k[2] * r[1] + k[3] * s[1]]); }
  };
  for (const [letter, ...rest] of commands) {
    const v = rest as number[];
    if (!run.length && letter !== "M" && letter !== "Z") run.push(place(x, y));
    if (letter === "M") { end(false); x = sx = v[0]; y = sy = v[1]; run.push(place(x, y)); }
    else if (letter === "Z") { end(true); x = sx; y = sy; }
    else if (letter === "A") { for (const [x1, y1, x2, y2, u, w] of arc(x, y, v)) { curve(x1, y1, x2, y2, u, w); x = u; y = w; } }
    else if (letter === "C" || letter === "S") {
      const [x1, y1, x2, y2, u, w] = letter === "C" ? v : [/[CS]/.test(last) ? 2 * x - cx : x, /[CS]/.test(last) ? 2 * y - cy : y, ...v];
      curve(x1, y1, x2, y2, u, w); cx = x2; cy = y2; x = u; y = w;
    } else if (letter === "Q" || letter === "T") {
      const [x1, y1, u, w] = letter === "Q" ? v : [/[QT]/.test(last) ? 2 * x - cx : x, /[QT]/.test(last) ? 2 * y - cy : y, ...v];
      curve(x + ((x1 - x) * 2) / 3, y + ((y1 - y) * 2) / 3, u + ((x1 - u) * 2) / 3, w + ((y1 - w) * 2) / 3, u, w); cx = x1; cy = y1; x = u; y = w;
    } else { if (letter !== "V") x = v[0]; if (letter !== "H") y = v[v.length - 1]; run.push(place(x, y)); }
    last = String(letter);
  }
  end(false);
  return out;
}
/** An SVG arc as curves of at most a quarter turn. */
function arc(x: number, y: number, [rx, ry, turned, large, sweep, u, v]: number[]): number[][] {
  rx = Math.abs(rx); ry = Math.abs(ry);
  if (!rx || !ry || (x === u && y === v)) return [[x, y, u, v, u, v]];
  const phi = (turned * Math.PI) / 180, cos = Math.cos(phi), sin = Math.sin(phi), dx = (x - u) / 2, dy = (y - v) / 2, px = cos * dx + sin * dy, py = -sin * dx + cos * dy;
  const over = (px * px) / (rx * rx) + (py * py) / (ry * ry), grow = over > 1 ? Math.sqrt(over) : 1; rx *= grow; ry *= grow;
  const root = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * py * py - ry * ry * px * px) / (rx * rx * py * py + ry * ry * px * px))) * (large === sweep ? -1 : 1), mx = (root * rx * py) / ry, my = (-root * ry * px) / rx, cx = cos * mx - sin * my + (x + u) / 2, cy = sin * mx + cos * my + (y + v) / 2;
  const from = Math.atan2((py - my) / ry, (px - mx) / rx), to = Math.atan2((-py - my) / ry, (-px - mx) / rx);
  let turn = to - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-9)), step = turn / n, k = (4 / 3) * Math.tan(step / 4), at = (p: number, q: number) => [cx + cos * rx * p - sin * ry * q, cy + sin * rx * p + cos * ry * q];
  return Array.from({ length: n }, (_, i) => { const s = from + i * step, t = s + step; return [...at(Math.cos(s) - k * Math.sin(s), Math.sin(s) + k * Math.cos(s)), ...at(Math.cos(t) + k * Math.sin(t), Math.sin(t) - k * Math.cos(t)), ...(i === n - 1 ? [u, v] : at(Math.cos(t), Math.sin(t)))]; });
}
