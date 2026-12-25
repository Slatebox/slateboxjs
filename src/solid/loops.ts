/**
 * Outlines as areas: which loops of a path are filled, whether loops cross, what lies inside what, and joins and cuts
 * between outlines that do not meet (exact for every kind of curve; the ones that meet are boolean2d's). Pure.
 *
 * Questions are answered on sides flattened within FLAT of the curve, and anything nearer than TOUCH counts as touching.
 * So a wrong answer can only be "these touch" for two outlines a fiftieth of a unit apart, and what touches is always
 * handed on to exact code or left uncut, never taken as clear of each other.
 */
import { wound } from "./arrange";
import { boolean2d } from "./boolean2d";
import { flattenLoop, loopArea, pieces, pointAt, reverseLoop, same } from "./geom";
import type { Loop, P, Region, Seg } from "./types";
import { spend, TOO_MUCH } from "./work";

const FLAT = 0.005;
/** What is left of an area and is no wider than this is none: two flattened curves are only this close to being one. */
const SPECKS = 0.002;
/** How far a tip is followed past where it is as thin as that. */
const TIP = 5;
export const TOUCH = 0.02;
/** A shared border shorter than this is a point, and an overlap shorter is none. */
const LONG = 0.05;
/** The most sides one outline is flattened into; a wilder one is flattened more coarsely. */
const SIDES_MAX = 20_000;

/** Flattened loops, with their sides sorted into bands of y so a question reads only the sides near it. */
interface Sides {
  count: number;
  /** ax, ay, bx, by of each side. */
  at: Float64Array;
  /** Which loop each side is of; a loop's sides stand in a row. */
  loop: Int32Array;
  /** The first side of each loop, and one past the last. */
  starts: number[];
  box: [number, number, number, number];
  bands: number[][];
  band: (y: number) => number;
}

/**
 * only: with x (0) or y (1) as the height, and without the sides that lie wholly under or over the first `first` loops;
 * or, close: without those under or over these two heights, and with every curve there on sides a hundred times closer.
 */
function sidesOf(loops: Loop[], flat = FLAT, only?: { up: number; first: number; close?: number[] }): Sides {
  let total = 0;
  for (const loop of loops) for (const seg of loop) total += pieces(seg, flat);
  if (total > SIDES_MAX) flat *= (total / SIDES_MAX) ** 2;
  const at: number[] = [], owner: number[] = [], starts = [0], box: Sides["box"] = [Infinity, only?.close?.[0] ?? Infinity, -Infinity, only?.close?.[1] ?? -Infinity];
  loops.forEach((loop, l) => {
    for (const seg of loop) {
      let a = seg.a;
      for (let i = 1, n = pieces(seg, flat); i <= n; i++) {
        const b = pointAt(seg, i / n);
        let [ax, ay, bx, by] = only?.up === 0 ? [a[1], a[0], b[1], b[0]] : [a[0], a[1], b[0], b[1]];
        a = b;
        if (only && l >= only.first) { if (Math.max(ay, by) <= box[1] || Math.min(ay, by) >= box[3]) continue; }
        else { box[0] = Math.min(box[0], bx); box[1] = Math.min(box[1], by); box[2] = Math.max(box[2], bx); box[3] = Math.max(box[3], by); }
        for (let k = 9; k >= 0; k--) {
          if (k && (!only?.close || seg.k === "L")) continue;
          const c = k ? pointAt(seg, (i - k / 10) / n) : b;
          [bx, by] = only?.up === 0 ? [c[1], c[0]] : c;
          at.push(ax, ay, bx, by);
          owner.push(l);
          [ax, ay] = [bx, by];
        }
      }
    }
    starts.push(owner.length);
  });
  const count = owner.length, height = box[3] - box[1];
  // As many bands as keep the list of sides per band short, and all lists together under about five times the sides.
  let spans = 0;
  for (let i = 0; i < count; i++) spans += Math.min(height, Math.abs(at[4 * i + 3] - at[4 * i + 1]));
  const n = height > 0 ? Math.max(1, Math.min(count, Math.ceil((4 * count * height) / Math.max(spans, height)))) : 1;
  const band = (y: number) => Math.max(0, Math.min(n - 1, Math.floor(((y - box[1]) / (height || 1)) * n)));
  const bands: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < count; i++) {
    const y = at[4 * i + 1], y2 = at[4 * i + 3];
    for (let k = band(Math.min(y, y2)), end = band(Math.max(y, y2)); k <= end; k++) bands[k].push(i);
  }
  return { count, at: Float64Array.from(at), loop: Int32Array.from(owner), starts, box, bands, band };
}

const kept = new WeakMap<Region[], Sides>();
/** The sides of regions taken together: a point's winding is how many of them hold it. */
function shape(regions: Region[]): Sides {
  let sides = kept.get(regions);
  if (!sides) kept.set(regions, (sides = sidesOf(regions.flatMap((region) => [region.outer, ...region.holes]))));
  return sides;
}
export const boxOf = (regions: Region[]) => shape(regions).box;
export const boxesMeet = (a: Sides["box"], b: Sides["box"], by = TOUCH) => a[0] <= b[2] + by && b[0] <= a[2] + by && a[1] <= b[3] + by && b[1] <= a[3] + by;

/** How many times `s` winds round a point (only loop `only`, if given), and its side within TOUCH of it (-1: none). */
function locate(s: Sides, x: number, y: number, reach = TOUCH, only = -1): { winding: number; side: number } {
  const { at, box } = s;
  let winding = 0, side = -1, best = reach;
  if (x < box[0] - reach || x > box[2] + reach || y < box[1] - reach || y > box[3] + reach) return { winding, side };
  const own = s.band(y);
  for (let k = s.band(y - reach), end = s.band(y + reach); k <= end; k++) for (const i of s.bands[k]) {
    if (only >= 0 && s.loop[i] !== only) continue;
    const ax = at[4 * i], ay = at[4 * i + 1], by = at[4 * i + 3], dx = at[4 * i + 2] - ax, dy = by - ay;
    // (`by` itself: ay + dy may be the next number to it, and two sides then differ on which side of y their corner is)
    if (k === own && ay <= y !== by <= y && dx * (y - ay) / dy + ax > x) winding += dy > 0 ? 1 : -1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const off = Math.hypot(ax + t * dx - x, ay + t * dy - y);
    if (off <= best) { best = off; side = i; }
  }
  return { winding, side };
}

/** How many times regions, taken together, wind round a point. */
export const windingAt = (regions: Region[], [x, y]: P): number => locate(shape(regions), x, y).winding;

/** How one outline's border runs over another area: the length inside it, outside it, and along its border. */
interface Border {
  inside: number;
  outside: number;
  /** Along its border with both areas on one side of it, and with one on each side. */
  same: number;
  against: number;
  /** They come within TOUCH of each other anywhere. */
  near: boolean;
}

function run(a: Sides, b: Sides, reach = TOUCH): Border {
  const out: Border = { inside: 0, outside: 0, same: 0, against: 0, near: false };
  for (let i = 0; i < a.count; i++) {
    const ax = a.at[4 * i], ay = a.at[4 * i + 1], dx = a.at[4 * i + 2] - ax, dy = a.at[4 * i + 3] - ay, long = Math.hypot(dx, dy);
    if (!long) continue;
    const top = Math.max(ay, ay + dy), low = Math.min(ay, ay + dy), right = Math.max(ax, ax + dx), left = Math.min(ax, ax + dx);
    if (!boxesMeet([left, low, right, top], b.box, reach)) { out.outside += long; continue; }
    const cuts = [0, 1];
    for (let k = b.band(low - reach), end = b.band(top + reach); k <= end; k++) for (const j of b.bands[k]) {
      const px = b.at[4 * j], py = b.at[4 * j + 1], ex = b.at[4 * j + 2] - px, ey = b.at[4 * j + 3] - py;
      if (Math.min(px, px + ex) > right + reach || Math.max(px, px + ex) < left - reach) continue;
      const cross = dx * ey - dy * ex, qx = px - ax, qy = py - ay;
      if (cross) {
        const t = (qx * ey - qy * ex) / cross, u = (qx * dy - qy * dx) / cross;
        if (t >= 0 && t <= 1 && u >= 0 && u <= 1) { cuts.push(t); out.near = true; }
      }
      // Where the other's corner stands on this side.
      const t = (qx * dx + qy * dy) / (long * long);
      if (t > 0 && t < 1 && Math.abs(qx * dy - qy * dx) <= reach * long) { cuts.push(t); out.near = true; }
    }
    cuts.sort((p, q) => p - q);
    for (let c = 1; c < cuts.length; c++) {
      const share = cuts[c] - cuts[c - 1];
      if (share * long < 1e-9) continue;
      const t = (cuts[c] + cuts[c - 1]) / 2, { winding, side } = locate(b, ax + t * dx, ay + t * dy, reach);
      if (side < 0) out[winding > 0 ? "inside" : "outside"] += share * long;
      else {
        out.near = true;
        const ex = b.at[4 * side + 2] - b.at[4 * side], ey = b.at[4 * side + 3] - b.at[4 * side + 1], along = (dx * ex + dy * ey) / (long * Math.hypot(ex, ey));
        if (Math.abs(along) > 0.7) out[along > 0 ? "same" : "against"] += share * long;
      }
    }
    out.near ||= locate(b, ax, ay, reach).side >= 0;
  }
  return out;
}

export interface Relation {
  /** They cover some of the same place. */
  overlap: boolean;
  /** They share a length of border, an area on each side. */
  touch: boolean;
  /** Their borders stay clear of each other. */
  clear: boolean;
  /** Set by joins: taken together they are fewer pieces. */
  one?: boolean;
}

/** The same for what counts as touching within `reach`. Not kept. */
export function relation(a: Region[], b: Region[], reach: number): Relation {
  spend(60 + 2 * (shape(a).count + shape(b).count));
  const p = run(shape(a), shape(b), reach), q = run(shape(b), shape(a), reach);
  const overlap = p.inside > LONG || q.inside > LONG || p.same > LONG;
  return { overlap, touch: !overlap && p.against > LONG, clear: !p.near && !q.near };
}
const APART: Relation = { overlap: false, touch: false, clear: true }, related = new WeakMap<Region[], WeakMap<Region[], Relation>>();
export function relate(a: Region[], b: Region[]): Relation {
  if (!boxesMeet(boxOf(a), boxOf(b))) return APART;
  let known = related.get(a), found = known?.get(b);
  if (found) return found;
  found = relation(a, b, TOUCH);
  if (!known) related.set(a, (known = new WeakMap()));
  known.set(b, found);
  return found;
}

/** Whether they overlap, or come within TOUCH of each other. */
export const meets = (a: Region[], b: Region[]): boolean => { const { overlap, clear } = relate(a, b); return overlap || !clear; };

const filled = new WeakMap<Region[], Region[]>();
const withoutHoles = (regions: Region[]): Region[] => {
  let whole = filled.get(regions);
  if (!whole) filled.set(regions, (whole = regions.some((r) => r.holes.length) ? regions.map(({ outer }) => ({ outer, holes: [] })) : regions));
  return whole;
};
/**
 * Whether `a`'s outline goes all the way round `b` (borders may touch) and b is on it, not wholly in one of its holes.
 * Something over a hole and wider than it still stands on the rim.
 */
export function holds(a: Region[], b: Region[]): boolean {
  const p = boxOf(a), q = boxOf(b);
  if (q[0] < p[0] - TOUCH || q[1] < p[1] - TOUCH || q[2] > p[2] + TOUCH || q[3] > p[3] + TOUCH) return false;
  return run(shape(b), shape(withoutHoles(a))).outside <= LONG && (withoutHoles(a) === a || relate(a, b).overlap);
}

/**
 * Whether a loop lies inside others (or inside loop `only` of them) that it may touch but never crosses. Asked at a place
 * on it that is clear of them: a point where they touch answers either way.
 */
function lies(loop: Loop, s: Sides, reach = TOUCH, only = -1): boolean {
  for (const near of [reach, reach / 1000]) for (const share of [0.5, 0, 0.2, 0.7]) for (const seg of loop) {
    const [x, y] = pointAt(seg, share), { winding, side } = locate(s, x, y, near, only);
    if (side < 0) return winding !== 0;
  }
  return false;
}

/** Whether outline `inner` lies inside outline `outer`, which it may touch within `reach` and does not cross. */
export const surrounds = (outer: Region[], inner: Region[], reach: number): boolean => lies(inner[0].outer, shape(outer), reach);

/**
 * Loops that touch at most, counter-clockwise ones as outlines and each clockwise one as a hole of the smallest around
 * it. null: a hole is in none of them, and none is ever just left out.
 */
function nest(loops: Loop[]): Region[] | null {
  const sized = loops.map((loop) => ({ loop, area: loopArea(loop) }));
  const outers = sized.filter(({ area }) => area > 0).map(({ loop, area }) => ({ area, region: { outer: loop, holes: [] as Loop[] }, rim: [{ outer: loop, holes: [] }] })).sort((a, b) => a.area - b.area);
  for (const { loop, area: own } of sized.filter(({ area }) => area < 0)) {
    const holder = outers.find(({ rim, area }) => area > -own && lies(loop, shape(rim)));
    if (!holder) return null;
    holder.region.holes.push(loop);
  }
  // In the order the loops came in.
  return outers.map(({ region }) => region).sort((a, b) => loops.indexOf(a.outer) - loops.indexOf(b.outer));
}

/** Of its sides, or of what a curve stands between. */
export const loopLength = (loop: Loop): number => loop.reduce((long, { a, b }) => long + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);

/** What a join or a cut costs before any side is looked at. */
const STEP = 1000;
export const loopsOf = (regions: Region[]) => regions.flatMap(({ outer, holes }) => [outer, ...holes]);
const joined = (kind: "union" | "difference" | "intersection", a: Region[], b: Region[]) => {
  spend(STEP + 50 * (shape(a).count + shape(b).count));
  // A drawing it cannot settle, however it says so, is left uncut.
  try { return boolean2d(kind, a, b); } catch (error) { if (error === TOO_MUCH) throw error; return null; }
};

/**
 * What a and b cover together ("union"), a without b ("difference") or the place they share ("both"). null: outlines
 * cross or touch and there is no exact answer. Regions of one list do not overlap.
 */
export function combine(kind: "union" | "difference" | "both", a: Region[], b: Region[]): Region[] | null {
  if (relate(a, b).clear) {
    spend(STEP);
    const within = (loop: Loop, regions: Region[]) => windingAt(regions, loop[0].a) > 0;
    const [mine, theirs] = [loopsOf(a), loopsOf(b)];
    const out = nest([
      ...mine.filter((loop) => within(loop, b) === (kind === "both")),
      ...theirs.filter((loop) => within(loop, a) === (kind !== "union")).map((loop) => (kind === "difference" ? reverseLoop(loop) : loop)),
    ]);
    if (out) return out;
  }
  return joined(kind === "both" ? "intersection" : kind, a, b);
}

/** Regions taken together: exactly where that can be, and what cannot be joined beside them. By halves, so many take little longer than a few. */
export function together(lists: Region[][]): { whole: Region[]; loose: Region[][] } {
  if (lists.length < 2) return { whole: lists[0] ?? [], loose: [] };
  const middle = lists.length > 8 ? lists.length >> 1 : lists.length - 1, [a, b] = [together(lists.slice(0, middle)), together(lists.slice(middle))];
  const whole = combine("union", a.whole, b.whole);
  return { whole: whole ?? a.whole, loose: [...a.loose, ...(whole ? [] : [b.whole]), ...b.loose] };
}

/** Whether two outlines make one piece: they overlap or share a border, and are not just a hair apart. onlyOver: a shared border does not count. */
export function joins(a: Region[], b: Region[], onlyOver?: unknown): boolean {
  const how = relate(a, b);
  if (how.clear || onlyOver) return how.overlap;
  if (how.one === undefined) { const both = combine("union", a, b); how.one = both ? both.length < a.length + b.length : how.overlap || how.touch; }
  return how.one;
}

/** Where a side is at a height. */
const across = ({ at }: Sides, i: number, y: number) => at[4 * i] + ((at[4 * i + 2] - at[4 * i]) * (y - at[4 * i + 1])) / (at[4 * i + 3] - at[4 * i + 1]);
/** The heights at which sides of a band end or cross. */
function heightsIn({ at }: Sides, band: number[]): number[] {
  const out: number[] = [];
  spend(band.length ** 2 / 2);
  for (let m = 0; m < band.length; m++) {
    const i = 4 * band[m], dx = at[i + 2] - at[i], dy = at[i + 3] - at[i + 1];
    out.push(at[i + 1], at[i + 3]);
    for (let n = m + 1; n < band.length; n++) {
      const j = 4 * band[n], ex = at[j + 2] - at[j], ey = at[j + 3] - at[j + 1];
      const cross = dx * ey - dy * ex, qx = at[j] - at[i], qy = at[j + 1] - at[i + 1];
      const t = (qx * ey - qy * ex) / cross, u = (qx * dy - qy * dx) / cross;
      if (t > 0 && t < 1 && u > 0 && u < 1) out.push(at[i + 1] + t * dy);
    }
  }
  return out;
}
/** The pairs of sides that what is left lies between at a height where none ends or crosses. set: of each loop; 0 gives, 1 takes, then pairs that take and give back. */
function spansAt(all: Sides, set: number[], y: number): Array<[from: number, to: number]> {
  const row: Array<[x: number, by: number, side: number]> = [], band = all.bands[all.band(y)], turns: number[] = Array(set[set.length - 1] + 2).fill(0);
  spend(10 * band.length);
  for (const i of band) {
    const ay = all.at[4 * i + 1], by = all.at[4 * i + 3];
    if (ay <= y !== by <= y) row.push([across(all, i, y), by > ay ? 1 : -1, i]);
  }
  row.sort((a, b) => a[0] - b[0]);
  return row.flatMap(([, by, side], i): Array<[number, number]> => {
    turns[set[all.loop[side]]] += by;
    if (!turns[0] || turns[1] || i + 1 === row.length) return [];
    for (let k = 2; k < turns.length; k += 2) if (turns[k] && !turns[k + 1]) return [];
    return [[side, row[i + 1][2]]];
  });
}
const setOf = (sets: Region[][]): [Loop[], number[]] => { const loops = sets.map(loopsOf); return [loops.flat(), loops.flatMap((some, i) => some.map(() => i))]; };
const inOrder = (values: Iterable<number>) => [...new Set(values)].sort((a, b) => a - b);

/**
 * The area `plus` covers and `minus` does not, each of them regions that may overlap: on flattened sides, so exact only
 * for straight ones. over: more that takes from it, each some regions and what is taken out of those.
 */
export function flatArea(plus: Region[], minus: Region[], over: Array<[on: Region[], off: Region[]]> = []): number {
  const [loops, set] = setOf([plus, minus, ...over.flat()]), all = sidesOf(loops), ys = inOrder(all.bands.flatMap((band) => heightsIn(all, band)));
  // Between two of these heights no side ends or crosses another, so the width half way up is the mean one.
  return ys.slice(1).reduce((area, high, k) => {
    const y = (high + ys[k]) / 2;
    return area + (high - ys[k]) * spansAt(all, set, y).reduce((sum, [from, to]) => sum + across(all, to, y) - across(all, from, y), 0);
  }, 0);
}

/** From one end to the other (way: 1 up, -1 down), the heights between which no side ends or crosses, and whether more than a sliver no wider than `speck` lies there. */
function* slices(all: Sides, set: number[], way: number, speck: number): Generator<[near: number, far: number, more: boolean]> {
  const { at, bands, box: [, low, , high] } = all;
  // How far a side stands up: across a sliver that lies down, a level look is long, and the sliver as thin as ever.
  const steep = (i: number) => { const dy = Math.abs(at[4 * i + 3] - at[4 * i + 1]); return dy / Math.hypot(at[4 * i + 2] - at[4 * i], dy); };
  for (let k = 0; k < bands.length; k++) {
    const n = way > 0 ? k : bands.length - 1 - k, [from, to] = [n, n + 1].map((i) => low + ((high - low) * i) / bands.length);
    const ys = inOrder([from, to, ...heightsIn(all, bands[n]).filter((y) => y > from && y < to)]);
    if (way < 0) ys.reverse();
    for (let i = 1; i < ys.length; i++) {
      const near = ys[i - 1], far = ys[i];
      yield [near, far, spansAt(all, set, (near + far) / 2).some(([a, b]) => [near, far].some((y) => (across(all, b, y) - across(all, a, y)) * Math.min(steep(a), steep(b)) > speck))];
    }
  }
}

/**
 * How far what `plus` covers and `minus` does not reaches each way, or null where nothing is left. A sliver no wider than
 * SPECKS counts as nothing, whichever way it lies. It looks from each end only until it finds something, and then once
 * more, closely, how far the tip of that goes on.
 */
export function reachOf(plus: Region[], minus: Region[]): { min: P; max: P } | null {
  const [loops, set] = setOf([plus, minus]);
  const ends = [0, 1].map((up) => {
    const all = sidesOf(loops, SPECKS / 2, { up, first: loopsOf(plus).length });
    return [1, -1].map((way) => {
      let run: number | undefined, found: number | undefined;
      for (const [near, far, more] of slices(all, set, way, SPECKS)) {
        if (!more) run = undefined;
        else if (Math.abs(far - (run ??= near)) > SPECKS) { found = run; break; }
      }
      if (found === undefined) return found;
      const close = way > 0 ? [Math.max(all.box[1], found - TIP), found] : [found, Math.min(all.box[3], found + TIP)];
      if (close[1] - close[0] > SPECKS) for (const [, far, more] of slices(sidesOf(loops, SPECKS / 2, { up, first: 0, close }), set, -way, SPECKS / 100)) {
        if (!more) break;
        found = far;
      }
      return found;
    });
  });
  const [[x, x2], [y, y2]] = ends;
  return x === undefined || y === undefined ? null : { min: [x, y], max: [x2!, y2!] };
}

// ─── A path's own loops ──────────────────────────────────────────────


/**
 * A closed run of segments as loops that pass no point twice: cut in two wherever it comes back to a corner it had (two
 * parts that meet at a point; a hole drawn with a slit to the edge), without steps of no length and without a line run
 * out and straight back. None of it changes what is filled.
 */
export function simpleLoops(loop: Loop): Loop[] {
  const out: Loop[] = [], open: Loop = [], seen = new Map<string, number>();
  const key = (p: P) => `${p[0]},${p[1]}`;
  for (let seg of loop) {
    if (same(seg.a, seg.b)) continue;
    const last = open[open.length - 1];
    if (last?.k === "L" && seg.k === "L" && folds(last, seg)) {
      seen.delete(key(last.a));
      open.pop();
      if (same(last.a, seg.b)) { continue; }
      seg = { k: "L", a: last.a, b: seg.b };
    }
    seen.set(key(seg.a), open.length);
    open.push(seg);
    const from = seen.get(key(seg.b));
    if (from === undefined) continue;
    const cut = open.splice(from);
    for (const each of cut) seen.delete(key(each.a));
    out.push(cut);
  }
  return out.map(unfold).filter((each) => each.length > 1);
}
/** Whether a loop is no wider than `eps` anywhere: a line drawn as one. Its area alone would also say so of an 8. */
function thin(loop: Loop, eps: number): boolean {
  const points = flattenLoop(loop, eps * 100), [o] = points, off = (p: P) => Math.hypot(p[0] - o[0], p[1] - o[1]);
  const far = points.reduce((best, p) => (off(p) > off(best) ? p : best), o), long = off(far);
  return long <= eps || points.every((p) => Math.abs((p[0] - o[0]) * (far[1] - o[1]) - (p[1] - o[1]) * (far[0] - o[0])) <= eps * long);
}
/** Whether b runs straight back over a. */
function folds(a: Seg, b: Seg): boolean {
  const ux = a.b[0] - a.a[0], uy = a.b[1] - a.a[1], vx = b.b[0] - b.a[0], vy = b.b[1] - b.a[1];
  return ux * vx + uy * vy < 0 && Math.abs(ux * vy - uy * vx) <= 1e-12 * Math.hypot(ux, uy) * Math.hypot(vx, vy);
}
/** The same where the loop's end meets its start. */
function unfold(loop: Loop): Loop {
  let out = loop;
  while (out.length > 2) {
    const first = out[0], last = out[out.length - 1];
    if (first.k !== "L" || last.k !== "L" || !folds(last, first)) break;
    out = same(last.a, first.b) ? out.slice(1, -1) : [{ k: "L", a: last.a, b: first.b }, ...out.slice(1, -1)];
  }
  return out;
}

/** The part of a segment from t to u of the way along it, between two points on it. */
function part(seg: Seg, t: number, u: number, a: P, b: P): Seg {
  if (seg.k === "E") return { ...seg, a, b, t0: seg.t0 + (seg.t1 - seg.t0) * t, t1: seg.t0 + (seg.t1 - seg.t0) * u };
  if (seg.k !== "C") return { ...seg, a, b };
  // Each control is the curve's blossom at (t, t, u) and (t, u, u).
  const at = (...by: number[]): P => {
    let row: P[] = [seg.a, seg.c1, seg.c2, seg.b];
    for (const s of by) row = row.slice(1).map(([x, y], i) => [row[i][0] * (1 - s) + x * s, row[i][1] * (1 - s) + y * s]);
    return row[0];
  };
  return { k: "C", a, c1: at(t, t, u), c2: at(t, u, u), b };
}

/** Where two segments cross, from a near guess. */
function meet(p: Seg, q: Seg, t: number, u: number, eps: number): { t: number; u: number; at: P } | null {
  const h = 1e-6, slope = (seg: Seg, s: number): P => {
    const lo = Math.max(0, s - h), hi = Math.min(1, s + h), a = pointAt(seg, lo), b = pointAt(seg, hi);
    return [(b[0] - a[0]) / (hi - lo), (b[1] - a[1]) / (hi - lo)];
  };
  for (let i = 0; i < 12; i++) {
    const a = pointAt(p, t), b = pointAt(q, u), x = b[0] - a[0], y = b[1] - a[1];
    if (Math.hypot(x, y) <= eps) return { t, u, at: a };
    const d = slope(p, t), e = slope(q, u), cross = d[0] * e[1] - d[1] * e[0];
    if (!cross) return null;
    t = Math.max(0, Math.min(1, t + (x * e[1] - y * e[0]) / cross));
    u = Math.max(0, Math.min(1, u + (x * d[1] - y * d[0]) / cross));
  }
  return null;
}

/**
 * A loop without the specks a drawing program's rounding leaves: where it crosses itself and comes back within `reach`,
 * the bit between is dropped. Bigger crossings stay, for the caller to refuse.
 */
function withoutSpecks(loop: Loop, reach: number, flat: number): Loop {
  for (let round = 0; round < 60; round++) {
    const sides = loop.flatMap((seg, s) => { const n = pieces(seg, flat); return Array.from({ length: n }, (_, i) => ({ s, t: i / n, u: (i + 1) / n, a: pointAt(seg, i / n), b: pointAt(seg, (i + 1) / n) })); });
    let cut: Loop | null = null;
    for (let i = 0; i < sides.length && !cut; i++) for (let k = 2, long = 0; k < sides.length - 1; k++) {
      const p = sides[i], q = sides[(i + k) % sides.length], over = sides[(i + k - 1) % sides.length];
      long += Math.hypot(over.b[0] - over.a[0], over.b[1] - over.a[1]);
      if (long > reach) break;
      const dx = p.b[0] - p.a[0], dy = p.b[1] - p.a[1], ex = q.b[0] - q.a[0], ey = q.b[1] - q.a[1], cross = dx * ey - dy * ex, x = q.a[0] - p.a[0], y = q.a[1] - p.a[1];
      const t = (x * ey - y * ex) / cross, u = (x * dy - y * dx) / cross;
      if (!(t >= 0 && t <= 1 && u >= 0 && u <= 1) || p.s === q.s) continue;
      const found = meet(loop[p.s], loop[q.s], p.t + (p.u - p.t) * t, q.t + (q.u - q.t) * u, flat * 1e-6);
      if (!found) continue;
      // From the crossing on, all the way round to it again.
      const from = part(loop[q.s], found.u, 1, found.at, loop[q.s].b), to = part(loop[p.s], 0, found.t, loop[p.s].a, found.at), rest: Loop = [];
      for (let s = (q.s + 1) % loop.length; s !== p.s; s = (s + 1) % loop.length) rest.push(loop[s]);
      cut = [from, ...rest, to].filter((seg) => !same(seg.a, seg.b));
      break;
    }
    if (!cut) return loop;
    loop = cut;
  }
  return loop;
}

/** Whether any two sides cross, or run along each other: within one loop ("self"), or only between loops ("apart"). */
function crossing(s: Sides, eps: number): "none" | "apart" | "self" {
  let found: "none" | "apart" = "none";
  const { at, loop, starts } = s;
  const side = (i: number, x: number, y: number) => {
    const dx = at[i + 2] - at[i], dy = at[i + 3] - at[i + 1];
    return (dx * (y - at[i + 1]) - dy * (x - at[i])) / Math.hypot(dx, dy);
  };
  const next = (i: number) => (i + 1 === starts[loop[i] + 1] ? starts[loop[i]] : i + 1), before = (i: number) => (i === starts[loop[i]] ? starts[loop[i] + 1] - 1 : i - 1);
  for (const band of s.bands) for (let m = 0; m < band.length; m++) {
    const e = band[m], i = 4 * e, x = Math.min(at[i], at[i + 2]), x2 = Math.max(at[i], at[i + 2]);
    for (let n = m + 1; n < band.length; n++) {
      const f = band[n], j = 4 * f;
      if (Math.min(at[j], at[j + 2]) > x2 + eps || Math.max(at[j], at[j + 2]) < x - eps) continue;
      const own = loop[e] === loop[f];
      if (own ? next(e) === f || next(f) === e : found === "apart") continue;
      const a = side(i, at[j], at[j + 1]), b = side(i, at[j + 2], at[j + 3]), c = side(j, at[i], at[i + 1]), d = side(j, at[i + 2], at[i + 3]);
      let hit = false;
      if (Math.abs(a) <= eps && Math.abs(b) <= eps) {
        // On one line: they meet along it when they share more than a point.
        const dx = at[i + 2] - at[i], dy = at[i + 3] - at[i + 1], long = Math.hypot(dx, dy);
        const t = ((at[j] - at[i]) * dx + (at[j + 1] - at[i + 1]) * dy) / long, u = ((at[j + 2] - at[i]) * dx + (at[j + 3] - at[i + 1]) * dy) / long;
        hit = Math.min(long, Math.max(t, u)) - Math.max(0, Math.min(t, u)) > eps;
      } else if (Math.min(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d)) > eps) hit = a > 0 !== b > 0 && c > 0 !== d > 0;
      else {
        // A corner of one stands on the other: a crossing when the sides at that corner leave on both sides.
        const over = (corner: number, line: number) => {
          const v = 4 * corner, l = 4 * line, dx = at[l + 2] - at[l], dy = at[l + 3] - at[l + 1], t = ((at[v] - at[l]) * dx + (at[v + 1] - at[l + 1]) * dy) / (dx * dx + dy * dy);
          if (Math.abs(side(l, at[v], at[v + 1])) > eps || t <= 0 || t >= 1) return false;
          const p = 4 * before(corner), q = side(l, at[p], at[p + 1]), r = side(l, at[v + 2], at[v + 3]);
          return Math.min(Math.abs(q), Math.abs(r)) > eps && q > 0 !== r > 0;
        };
        hit = over(e, f) || over(next(e), f) || over(f, e) || over(next(f), e);
      }
      if (hit && own) return "self";
      if (hit) found = "apart";
    }
  }
  return found;
}

/** What loops that meet each other fill, or null when a cut among them has no exact answer. */
function cutLoops(loops: Loop[], rule: "nonzero" | "evenodd"): Region[] | null {
  const all = wound(loops, rule);
  if (all || rule === "evenodd") return all;
  // Those that run one way are regions, which may overlap; joined where that can be.
  const main = loops.reduce((sum, loop) => sum + loopArea(loop), 0) < 0 ? -1 : 1, sorted: [Region[][], Region[][]] = [[], []];
  for (const loop of loops) sorted[loopArea(loop) * main > 0 ? 0 : 1].push([{ outer: loopArea(loop) > 0 ? loop : reverseLoop(loop), holes: [] }]);
  // One that lies in another and shares its border (a database's lid, drawn over its body) adds nothing to fill. Left
  // beside it, it is an overlap that only the mesh kernel can take. Not with holes about: one may be over the first alone.
  const outlines = sorted[1].length ? sorted[0] : sorted[0].filter((one, i) => !sorted[0].some((other, k) => k !== i && holds(other, one) && (k < i || !holds(one, other))));
  const { whole, loose } = together(outlines), out = [...whole, ...loose.flat()];
  // Holes that are clear of everything, each in one outline, are still that outline's.
  for (const hole of sorted[1]) {
    const met = out.filter((region) => meets([region], hole));
    if (met.length !== 1 || !relate(met, hole).clear) return null;
    met[0].holes.push(reverseLoop(hole[0].outer));
  }
  return out;
}

/** A path that comes back over itself within this share of its size was meant to meet itself: drawing programs round. */
export const SPECK = 0.006;

/**
 * The regions a path's closed loops fill, or null when an outline crosses itself, or crosses another where a cut has no
 * exact answer. Loops that overlap and all run the same way round are joined, or left as regions that overlap. `size` is
 * the outline's longer side. `tidied`: specks were dropped, each shorter than SPECK of the size.
 */
export function fillLoops(drawn: Loop[], rule: "nonzero" | "evenodd", size: number): { regions: Region[]; tidied: boolean } | null {
  const plain = (some: Loop[]) => some.flatMap(simpleLoops).filter((loop) => !thin(loop, size * 1e-7));
  let loops = plain(drawn), tidied = false;
  if (!loops.length) return { regions: [], tidied };
  const look = () => { const sides = sidesOf(loops, size * 1e-5); return { sides, meets: crossing(sides, size * 1e-7) }; };
  let { sides, meets } = look();
  if (meets === "self") {
    loops = plain(loops.map((loop) => withoutSpecks(loop, size * SPECK, size * 1e-4)));
    tidied = true;
    ({ sides, meets } = look());
  }
  if (meets === "self") return null;
  if (meets === "apart") { const regions = cutLoops(loops, rule); return regions && { regions, tidied }; }
  const ways = loops.map((loop) => Math.sign(loopArea(loop)));
  const parts: Loop[] = [];
  loops.forEach((loop, l) => {
    let around = 0, depth = 0;
    loops.forEach((_, k) => {
      if (k === l || !lies(loop, sides, size * 1e-7, k)) return;
      around += ways[k];
      depth++;
    });
    const [outside, inside] = rule === "evenodd" ? [depth % 2 === 1, depth % 2 === 0] : [around !== 0, around + ways[l] !== 0];
    if (inside !== outside) parts.push(inside === ways[l] > 0 ? loop : reverseLoop(loop));
  });
  const regions = nest(parts);
  return regions && { regions, tidied };
}
