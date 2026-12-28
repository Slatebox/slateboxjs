/**
 * Where the view is looked at from, and the way from one place to another. Plain numbers and no graphics library, so it
 * is tested without a screen. Lengths are slate units in the frame of ../types.ts, angles are degrees.
 *
 * turn 0 and tilt 0 look straight down with the slate's top at the top: exactly the 2D canvas. The target is the point in
 * the middle of the screen. `lens` 0 has no perspective; a stronger lens keeps everything on the target's plane the same
 * size, so changing it never zooms.
 */
import type { Margins, SolidShot, ViewBox } from "../types";

export type V3 = [number, number, number];

export interface CameraState {
  x: number;
  y: number;
  z: number;
  /** Half of the height of what is seen, on the target's plane. */
  half: number;
  turn: number;
  tilt: number;
  lens: number;
  /** 0 flat to 1 full height. */
  rise: number;
  /** 0 the colors as drawn in 2D, 1 light, shade and shadow. */
  light: number;
  /** 0 as drawn, 1 layers apart. */
  spread: number;
  /** While presenting: what a shadow takes away, in place of the look's (stage/looks.ts). */
  share?: number;
}

export const FLAT: CameraState = { x: 0, y: 0, z: 0, half: 400, turn: 0, tilt: 0, lens: 0, rise: 1, light: 0, spread: 0 };
export const TILT_MAX = 86;
/** Screen pixels to a slate unit, as the 2D canvas allows. */
export const ZOOM = { min: 0.02, max: 20 };
const RAD = Math.PI / 180;
/** tan of half the view angle at lens 1: 35 degrees in all. */
const WIDE = Math.tan(17.5 * RAD);
/** The strongest: a page that shows a picture made for a wide screen on a tall one keeps the eye where it is, so it sees that much higher. */
export const LENS_MOST = 4;
/** Weaker than this no pixel differs from no lens at all (measured), so the camera changes kind there unseen. */
export const LENS_NONE = 0.01;

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The camera's own directions: to the right and up on the screen, and from the target to the eye. */
export function axes(s: Pick<CameraState, "turn" | "tilt">): { right: V3; up: V3; eye: V3 } {
  const t = s.turn * RAD, k = s.tilt * RAD, st = Math.sin(t), ct = Math.cos(t), sk = Math.sin(k), ck = Math.cos(k);
  return { right: [ct, st, 0], up: [-st * ck, ct * ck, sk], eye: [st * sk, -ct * sk, ck] };
}

/** How far the eye is from the target; Infinity with no lens. */
export const eyeDistance = (s: Pick<CameraState, "lens" | "half">) => (s.lens < LENS_NONE ? Infinity : s.half / (WIDE * s.lens));

export interface Screen { width: number; height: number }

/** Slate units under one screen pixel, on the target's plane. */
export const unitsPerPixel = (s: CameraState, screen: Screen) => (2 * s.half) / Math.max(1, screen.height);

/** A point of the slate on the screen, in pixels from its top left; `depth` is how far towards the eye it is. */
export function project(s: CameraState, screen: Screen, p: V3): { x: number; y: number; depth: number } {
  const { right, up, eye } = axes(s), v: V3 = [p[0] - s.x, p[1] - s.y, p[2] - s.z], depth = dot(v, eye);
  const far = eyeDistance(s), grow = far === Infinity ? 1 : far / Math.max(1e-6, far - depth), k = grow / unitsPerPixel(s, screen);
  return { x: screen.width / 2 + dot(v, right) * k, y: screen.height / 2 - dot(v, up) * k, depth };
}

/** The line of sight through a screen point: a point on it and its direction, away from the eye. */
export function ray(s: CameraState, screen: Screen, x: number, y: number): { from: V3; way: V3 } {
  const { right, up, eye } = axes(s), k = unitsPerPixel(s, screen);
  const on = add(add([s.x, s.y, s.z], right, (x - screen.width / 2) * k), up, (screen.height / 2 - y) * k);
  const far = eyeDistance(s);
  // Far enough back to start outside any slate (1,000,000 units is the furthest a note may be).
  if (far === Infinity) return { from: add(on, eye, 4e6), way: [-eye[0], -eye[1], -eye[2]] };
  const from = add([s.x, s.y, s.z], eye, far), way: V3 = [on[0] - from[0], on[1] - from[1], on[2] - from[2]], size = Math.hypot(...way);
  return { from, way: [way[0] / size, way[1] / size, way[2] / size] };
}

/** Where a line of sight meets the level z, or null when it runs along it or away from it. */
export function onLevel(sight: { from: V3; way: V3 }, z: number): V3 | null {
  if (Math.abs(sight.way[2]) < 1e-3) return null;
  const t = (z - sight.from[2]) / sight.way[2];
  return t > 0 ? [sight.from[0] + sight.way[0] * t, sight.from[1] + sight.way[1] * t, z] : null;
}

/** From this tilt on the slate turns about what is looked at and not about the floor behind it: every name stands (View.draw), and the floor under the middle of the screen is far away. */
export const SIDE_TILT = 66;
/** From this tilt on the floor is seen nearly edge-on, and a pixel up the screen is five units over it and more: there a hand that goes up raises what it holds. */
export const EDGE_TILT = 78;

/** Where a line of sight meets the wall that stands on `along` (a way over the floor) and holds the point `held`: how far that is along it, and how far up. Null when it looks along the wall. */
export function onWall(sight: { from: V3; way: V3 }, held: V3, along: V3): { across: number; up: number } | null {
  const { from, way } = sight, [x, y] = along, toward = way[1] * x - way[0] * y;
  if (Math.abs(toward) < 1e-3) return null;
  const t = ((held[1] - from[1]) * x - (held[0] - from[0]) * y) / toward;
  return t > 0 ? { across: (from[0] + way[0] * t - held[0]) * x + (from[1] + way[1] * t - held[1]) * y, up: from[2] + way[2] * t - held[2] } : null;
}

/** A hand that goes almost straight goes straight: of two ways the smaller one has `slack`, or an eighth of the larger if that is more. It gives way evenly, so that nothing jumps, and a slant has none. */
export function straight(a: number, b: number, slack: number): [number, number] {
  const less = (v: number, other: number) => { const size = Math.abs(v), most = Math.abs(other); return size >= most ? v : Math.sign(v) * Math.max(0, size - Math.max(slack, most / 8) * (1 - size / most)); };
  return [less(a, b), less(b, a)];
}

/** The target moved along the line of sight to as near to a point as that comes. With no lens the picture does not change. */
export function pivotBy(s: CameraState, p: V3): CameraState {
  const { eye } = axes(s), t = dot([p[0] - s.x, p[1] - s.y, p[2] - s.z], eye);
  return { ...s, x: s.x + eye[0] * t, y: s.y + eye[1] * t, z: s.z + eye[2] * t };
}

/** The picture moves with the hand: dx, dy in pixels. */
export function pan(s: CameraState, screen: Screen, dx: number, dy: number): CameraState {
  const { right, up } = axes(s), k = unitsPerPixel(s, screen), at = add(add([s.x, s.y, s.z], right, -dx * k), up, dy * k);
  return { ...s, x: at[0], y: at[1], z: at[2] };
}

/** `factor` over 1 comes nearer. What is at the pixel x, y (on the target's plane) stays there. */
export function zoomAt(s: CameraState, screen: Screen, x: number, y: number, factor: number): CameraState {
  const half = clamp(s.half / factor, screen.height / 2 / ZOOM.max, screen.height / 2 / ZOOM.min), k = 1 - half / s.half;
  return { ...pan(s, screen, (screen.width / 2 - x) * k, (screen.height / 2 - y) * k), half };
}

/** The target moved along the line of sight to the level z, so that the camera turns about something that can be seen. With no lens the picture does not change. */
export function pivotOn(s: CameraState, z: number): CameraState {
  const { eye } = axes(s), up = eye[2];
  if (up < 0.08) return s;
  const t = (z - s.z) / up;
  return { ...s, x: s.x + eye[0] * t, y: s.y + eye[1] * t, z };
}

export const orbit = (s: CameraState, dx: number, dy: number): CameraState =>
  ({ ...s, turn: s.turn - dx * 0.35, tilt: clamp(s.tilt - dy * 0.35, 0, TILT_MAX) });

/** The 2D view box that shows the same place, as wide as the screen. */
export function frameOf(s: CameraState, screen: Screen): ViewBox {
  const at = pivotOn(s, 0), height = 2 * s.half, width = (height * screen.width) / Math.max(1, screen.height);
  return { x: at.x - width / 2, y: -at.y - height / 2, width, height };
}

/** Looking at a 2D view box, all of it in sight and as large as fits, as an <svg> shows it. */
export function lookAt(frame: ViewBox, screen: Screen): Pick<CameraState, "x" | "y" | "z" | "half"> {
  const shape = screen.width / Math.max(1, screen.height);
  return { x: frame.x + frame.width / 2, y: -(frame.y + frame.height / 2), z: 0, half: Math.max(frame.height, frame.width / shape, 1e-3) / 2 };
}

/** The same angle, with every point in sight inside the margins (pixels). */
export function fitPoints(s: CameraState, screen: Screen, points: V3[], margin: Margins): CameraState {
  if (!points.length) return s;
  const { right, up } = axes(s);
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const p of points) {
    const a = dot(p, right), b = dot(p, up);
    x = Math.min(x, a); x2 = Math.max(x2, a); y = Math.min(y, b); y2 = Math.max(y2, b);
  }
  const wide = Math.max(1, screen.width - margin.left - margin.right), tall = Math.max(1, screen.height - margin.top - margin.bottom);
  const k = Math.max((x2 - x) / wide, (y2 - y) / tall, 1 / 2);
  const middle: V3 = [0, 1, 2].map((i) => {
    const values = points.map((p) => p[i]);
    return (values.reduce((a, b) => Math.min(a, b), Infinity) + values.reduce((a, b) => Math.max(a, b), -Infinity)) / 2;
  }) as V3;
  // From the middle of the box to the point the screen's middle must show, along the screen.
  const across = (x + x2) / 2 + ((margin.right - margin.left) / 2) * k - dot(middle, right);
  const along = (y + y2) / 2 + ((margin.top - margin.bottom) / 2) * k - dot(middle, up);
  const at = add(add(middle, right, across), up, along);
  return { ...s, x: at[0], y: at[1], z: at[2], half: (k * screen.height) / 2 };
}

/** How a shot looks at its frame, each number inside its limits. */
export function angleOf(to: Omit<SolidShot, "frame">): Omit<CameraState, "x" | "y" | "z" | "half"> {
  const share = (v: number | undefined, otherwise = 0) => clamp(v ?? otherwise, 0, 1), rise = share(to.rise, 1);
  return { turn: to.turn ?? 0, tilt: clamp(to.tilt ?? 0, 0, TILT_MAX), lens: clamp(to.lens ?? 0, 0, LENS_MOST), rise, light: rise > 0 ? 1 : 0, spread: share(to.spread) };
}

/** Slow at both ends. */
export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** Quick to start, soft to land. */
export const easeOut = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 3;

/** The turn nearest to `from` that looks the same as `to`. */
export const nearestTurn = (from: number, to: number) => to + Math.round((from - to) / 360) * 360;

/**
 * Part of the way (0 to 1) from a to b. The size on screen changes evenly to the eye (by ratio), light comes before
 * height is seen, and leaves after it.
 */
export function between(a: CameraState, b: CameraState, t: number): CameraState {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const k = ease(t), mix = (from: number, to: number, at = k) => from + (to - from) * at;
  const half = a.half * (b.half / a.half) ** k;
  // The place glides in step with the zoom, so the target does not swing out of the picture on the way.
  const zoomed = Math.abs(b.half - a.half) > 1e-6 * a.half ? (half - a.half) / (b.half - a.half) : k;
  const light = b.light >= a.light ? ease(Math.min(1, t * 1.6)) : ease(Math.max(0, t * 1.6 - 0.6));
  return {
    x: mix(a.x, b.x, zoomed), y: mix(a.y, b.y, zoomed), z: mix(a.z, b.z, zoomed), half,
    turn: mix(a.turn, nearestTurn(a.turn, b.turn)), tilt: mix(a.tilt, b.tilt), lens: mix(a.lens, b.lens),
    rise: mix(a.rise, b.rise), light: mix(a.light, b.light, light), spread: mix(a.spread, b.spread),
  };
}
