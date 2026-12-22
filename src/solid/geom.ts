/** Plain measurements of segments and loops, in closed form. Pure; everything in the frame of types.ts. */
import type { Loop, P, Region, Seg } from "./types";

const TAU = 2 * Math.PI;
const cross = (a: P, b: P) => a[0] * b[1] - a[1] * b[0];
export const same = (a: P, b: P) => a[0] === b[0] && a[1] === b[1];

/** An arc as an oval of equal radii: its start angle and how far it turns (positive: counter-clockwise). */
export function arcAngles(seg: Extract<Seg, { k: "A" }>): { from: number; turn: number } {
  const from = Math.atan2(seg.a[1] - seg.c[1], seg.a[0] - seg.c[0]);
  const to = Math.atan2(seg.b[1] - seg.c[1], seg.b[0] - seg.c[0]);
  let turn = to - from;
  if (seg.ccw && turn <= 0) turn += TAU;
  if (!seg.ccw && turn >= 0) turn -= TAU;
  return { from, turn };
}

/** The point `t` (0 to 1) of the way along. The ends are a and b themselves, to the last bit. */
export function pointAt(seg: Seg, t: number): P {
  if (t <= 0) return seg.a;
  if (t >= 1) return seg.b;
  const u = 1 - t;
  switch (seg.k) {
    case "L": return [seg.a[0] * u + seg.b[0] * t, seg.a[1] * u + seg.b[1] * t];
    case "A": {
      const { from, turn } = arcAngles(seg), angle = from + turn * t;
      return [seg.c[0] + seg.r * Math.cos(angle), seg.c[1] + seg.r * Math.sin(angle)];
    }
    case "E": {
      const angle = seg.t0 + (seg.t1 - seg.t0) * t, x = seg.rx * Math.cos(angle), y = seg.ry * Math.sin(angle);
      const cos = Math.cos(seg.phi), sin = Math.sin(seg.phi);
      return [seg.c[0] + cos * x - sin * y, seg.c[1] + sin * x + cos * y];
    }
    case "C": {
      const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      return [a * seg.a[0] + b * seg.c1[0] + c * seg.c2[0] + d * seg.b[0], a * seg.a[1] + b * seg.c1[1] + c * seg.c2[1] + d * seg.b[1]];
    }
  }
}

export function reverseSeg(seg: Seg): Seg {
  switch (seg.k) {
    case "L": return { k: "L", a: seg.b, b: seg.a };
    case "A": return { ...seg, a: seg.b, b: seg.a, ccw: !seg.ccw };
    case "E": return { ...seg, a: seg.b, b: seg.a, t0: seg.t1, t1: seg.t0 };
    case "C": return { k: "C", a: seg.b, c1: seg.c2, c2: seg.c1, b: seg.a };
  }
}
export const reverseLoop = (loop: Loop): Loop => loop.map(reverseSeg).reverse();
/** Points in order as a loop of straight sides. */
export const sidesOf = (points: P[]): Loop => points.map((a, i) => ({ k: "L", a, b: points[(i + 1) % points.length] }));
/** A box as a loop. */
export const boxLoop = (x0: number, y0: number, x1: number, y1: number): Loop => sidesOf([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);

/** Area inside a closed loop: positive when it runs counter-clockwise. Exact for every kind of segment. */
export function loopArea(loop: Loop): number {
  if (!loop.length) return 0;
  // About the loop's own first point, so a slate far from 0, 0 loses no digits.
  const o = loop[0].a, at = (p: P): P => [p[0] - o[0], p[1] - o[1]];
  let twice = 0;
  for (const seg of loop) {
    const a = at(seg.a), b = at(seg.b);
    if (seg.k === "L") twice += cross(a, b);
    else if (seg.k === "A") twice += cross(at(seg.c), [b[0] - a[0], b[1] - a[1]]) + seg.r * seg.r * arcAngles(seg).turn;
    else if (seg.k === "E") twice += cross(at(seg.c), [b[0] - a[0], b[1] - a[1]]) + seg.rx * seg.ry * (seg.t1 - seg.t0);
    else {
      const c1 = at(seg.c1), c2 = at(seg.c2);
      twice += (6 * cross(a, c1) + 3 * cross(a, c2) + cross(a, b) + 3 * cross(c1, c2) + 3 * cross(c1, b) + 6 * cross(c2, b)) / 10;
    }
  }
  return twice / 2;
}

/** A region's area, its holes taken out. */
export const regionArea = (region: Region): number => region.holes.reduce((sum, hole) => sum + loopArea(hole), loopArea(region.outer));

/** The t (0 to 1) of every point where a segment turns back in x or y. */
export function turns(seg: Seg): number[] {
  if (seg.k === "L") return [];
  const found: number[] = [];
  if (seg.k === "C") {
    for (const i of [0, 1]) {
      const a = -seg.a[i] + 3 * seg.c1[i] - 3 * seg.c2[i] + seg.b[i], b = 2 * (seg.a[i] - 2 * seg.c1[i] + seg.c2[i]), c = seg.c1[i] - seg.a[i];
      if (Math.abs(a) < 1e-12 * (Math.abs(b) + Math.abs(c))) { if (b) found.push(-c / b); continue; }
      const under = b * b - 4 * a * c;
      if (under >= 0) for (const root of [Math.sqrt(under), -Math.sqrt(under)]) found.push((-b + root) / (2 * a));
    }
  } else {
    const { from, turn, rx, ry, phi } = seg.k === "A"
      ? { ...arcAngles(seg), rx: seg.r, ry: seg.r, phi: 0 }
      : { from: seg.t0, turn: seg.t1 - seg.t0, rx: seg.rx, ry: seg.ry, phi: seg.phi };
    for (const top of [Math.atan2(-ry * Math.sin(phi), rx * Math.cos(phi)), Math.atan2(ry * Math.cos(phi), rx * Math.sin(phi))]) {
      for (const angle of [top, top + Math.PI]) {
        const ahead = (((angle - from) * Math.sign(turn)) % TAU + TAU) % TAU;
        found.push(ahead / Math.abs(turn));
      }
    }
  }
  return found.filter((t) => t > 0 && t < 1);
}

/** The exact box of loops; null for none. */
export function loopBounds(loops: Loop[]): { min: P; max: P } | null {
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const loop of loops) for (const seg of loop) {
    for (const p of [seg.a, seg.b, ...turns(seg).map((t) => pointAt(seg, t))]) {
      x = Math.min(x, p[0]); x2 = Math.max(x2, p[0]);
      y = Math.min(y, p[1]); y2 = Math.max(y2, p[1]);
    }
  }
  return x <= x2 ? { min: [x, y], max: [x2, y2] } : null;
}

/** How many straight pieces keep within `tolerance` of a segment. */
export function pieces(seg: Seg, tolerance: number): number {
  if (seg.k === "L") return 1;
  if (!(tolerance > 0)) throw new RangeError("A tolerance is more than 0.");
  if (seg.k === "C") {
    // The second difference bounds how far a cubic is from its chords.
    const bend = Math.max(Math.hypot(seg.a[0] - 2 * seg.c1[0] + seg.c2[0], seg.a[1] - 2 * seg.c1[1] + seg.c2[1]),
      Math.hypot(seg.c1[0] - 2 * seg.c2[0] + seg.b[0], seg.c1[1] - 2 * seg.c2[1] + seg.b[1]));
    return Math.max(1, Math.ceil(Math.sqrt((0.75 * bend) / tolerance) - 1e-9));
  }
  const turn = Math.abs(seg.k === "A" ? arcAngles(seg).turn : seg.t1 - seg.t0);
  const radius = seg.k === "A" ? seg.r : Math.max(seg.rx, seg.ry);
  const step = 2 * Math.acos(Math.max(0, 1 - tolerance / radius));
  return Math.max(1, Math.ceil(turn / Math.min(step, Math.PI / 4) - 1e-9));
}

/** A closed loop as a polygon within `tolerance` of it. The first point is not repeated at the end. */
export function flattenLoop(loop: Loop, tolerance: number): P[] {
  const out: P[] = [];
  for (const seg of loop) for (let i = 0, n = pieces(seg, tolerance); i < n; i++) out.push(pointAt(seg, i / n));
  return out;
}
