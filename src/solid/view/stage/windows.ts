/**
 * How everything moves while presenting: one curve, which part of a move each kind of number moves in, and a list of
 * numbers on their way. The shaders work the same curve out for every note (glsl.ts), so a move sends them nothing.
 * Pure.
 */

/** From flat into 3D, from one place in 3D to the next, and back to flat. */
export type Kind = "lift" | "move" | "settle";
/** How long each takes when nobody says, in milliseconds. */
export const LENGTH: Record<Kind, number> = { lift: 1450, move: 1400, settle: 1250 };

export type Moving = "shadow" | "room" | "pool" | "notes" | "height" | "travel" | "angle" | "links";
/** The part of the move, 0 to 1, in which each moves: light first, then height, then travel; on the way back the other way round. */
export const WINDOWS: Record<Kind, Record<Moving, readonly [from: number, to: number]>> = {
  lift: { shadow: [0.03, 0.4], room: [0.04, 0.56], pool: [0.04, 0.6], notes: [0.08, 0.52], height: [0.12, 0.7], travel: [0.14, 0.76], angle: [0.14, 0.76], links: [0.5, 1] },
  move: { shadow: [0.04, 0.45], room: [0.04, 0.45], pool: [0, 0.5], notes: [0.04, 0.45], height: [0, 0.76], travel: [0, 0.76], angle: [0, 0.76], links: [0.44, 1] },
  settle: { shadow: [0.3, 0.92], room: [0.06, 0.82], pool: [0.14, 0.88], notes: [0.14, 0.88], height: [0.2, 0.9], travel: [0, 0.86], angle: [0, 0.86], links: [0, 0.3] },
};
/** The longest a note waits for the lit ones to rise first, in milliseconds. */
export const STAGGER = 180;
/** What a note the light has yet to reach along a link is lit until then, and when in its hop the light reaches it. */
export const WAITING_LIGHT = 0.2, REACHED = 0.8;
/** The most hops the light makes; more links share the last. */
export const HOPS = 4;

/** The curve, from a to b: it sets out at the speed `v` (what it would cover in the whole time) and lands with none. */
export const place = (a: number, b: number, v: number, u: number) => (u <= 0 ? a : u >= 1 ? b : a + (b - a) * u ** 3 * (10 - 15 * u + 6 * u * u) + v * u * (1 - u) ** 3 * (1 + 3 * u));
/** Its speed at u, in the same measure as `v`. */
export const speed = (a: number, b: number, v: number, u: number) => (u < 0 || u >= 1 ? 0 : (1 - u) ** 2 * ((b - a) * 30 * u * u + v * (1 + 2 * u - 15 * u * u)));

/** How a move feels: what its clock says once a share of its time has gone, and how fast that clock runs. Soft sets out quickly and lands slowly. */
export type Feel = "smooth" | "soft" | "swoop";
const SOFT = 1.8;
export const pace = (feel: Feel | undefined, u: number) => (feel === "soft" ? 1 - Math.max(0, 1 - u) ** SOFT : u);
export const rate = (feel: Feel | undefined, u: number) => (feel === "soft" ? SOFT * Math.max(0, 1 - u) ** (SOFT - 1) : 1);
/** A swoop goes back on the way and comes in again: none of it at both ends, all of it in the middle; and its speed. */
export const back = (u: number) => (u <= 0 || u >= 1 ? 0 : 16 * u * u * (1 - u) ** 2);
export const backSpeed = (u: number) => (u <= 0 || u >= 1 ? 0 : 32 * u * (1 - u) * (1 - 2 * u));

/** Numbers that move by the curve, each in its own time. The time is in milliseconds since the last press. */
export class Tracks {
  readonly a: Float64Array; readonly b: Float64Array; readonly v: Float64Array; readonly from: Float64Array; readonly long: Float64Array;
  constructor(readonly count: number) { [this.a, this.b, this.v, this.from, this.long] = [0, 0, 0, 0, 0].map(() => new Float64Array(count)); this.long.fill(1); }

  at(i: number, t: number) { return place(this.a[i], this.b[i], this.v[i], (t - this.from[i]) / this.long[i]); }
  /** How fast the clock they are on runs, against the one they go on to. */
  pace = 1;
  /** What it covers in a millisecond now. */
  speedAt(i: number, t: number) { return this.pace * speed(this.a[i], this.b[i], this.v[i], (t - this.from[i]) / this.long[i]) / this.long[i]; }

  /** There at once. */
  set(i: number, value: number) { this.a[i] = this.b[i] = value; this.v[i] = 0; this.from[i] = 0; this.long[i] = 1; }
  /** On to `b` from a place and a speed, between two times. What moves already does not wait. */
  go(i: number, a: number, v: number, b: number, from: number, to: number) {
    const start = Math.abs(v) * (to - from) > 1e-4 * Math.abs(b - a) + 1e-9 ? 0 : from, long = Math.max(1, to - start);
    this.a[i] = a; this.b[i] = b; this.v[i] = v * long; this.from[i] = start; this.long[i] = long;
  }
  /** From wherever it is at `t` on to `b`; the clock starts again at 0. */
  bend(i: number, t: number, b: number, from: number, to: number) { this.go(i, this.at(i, t), this.speedAt(i, t), b, from, to); }
}
