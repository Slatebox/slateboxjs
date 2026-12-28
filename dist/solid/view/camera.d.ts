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
export declare const FLAT: CameraState;
export declare const TILT_MAX = 86;
/** Screen pixels to a slate unit, as the 2D canvas allows. */
export declare const ZOOM: {
    min: number;
    max: number;
};
/** The strongest: a page that shows a picture made for a wide screen on a tall one keeps the eye where it is, so it sees that much higher. */
export declare const LENS_MOST = 4;
/** Weaker than this no pixel differs from no lens at all (measured), so the camera changes kind there unseen. */
export declare const LENS_NONE = 0.01;
export declare const dot: (a: V3, b: V3) => number;
/** The camera's own directions: to the right and up on the screen, and from the target to the eye. */
export declare function axes(s: Pick<CameraState, "turn" | "tilt">): {
    right: V3;
    up: V3;
    eye: V3;
};
/** How far the eye is from the target; Infinity with no lens. */
export declare const eyeDistance: (s: Pick<CameraState, "lens" | "half">) => number;
export interface Screen {
    width: number;
    height: number;
}
/** Slate units under one screen pixel, on the target's plane. */
export declare const unitsPerPixel: (s: CameraState, screen: Screen) => number;
/** A point of the slate on the screen, in pixels from its top left; `depth` is how far towards the eye it is. */
export declare function project(s: CameraState, screen: Screen, p: V3): {
    x: number;
    y: number;
    depth: number;
};
/** The line of sight through a screen point: a point on it and its direction, away from the eye. */
export declare function ray(s: CameraState, screen: Screen, x: number, y: number): {
    from: V3;
    way: V3;
};
/** Where a line of sight meets the level z, or null when it runs along it or away from it. */
export declare function onLevel(sight: {
    from: V3;
    way: V3;
}, z: number): V3 | null;
/** From this tilt on the slate turns about what is looked at and not about the floor behind it: every name stands (View.draw), and the floor under the middle of the screen is far away. */
export declare const SIDE_TILT = 66;
/** From this tilt on the floor is seen nearly edge-on, and a pixel up the screen is five units over it and more: there a hand that goes up raises what it holds. */
export declare const EDGE_TILT = 78;
/** Where a line of sight meets the wall that stands on `along` (a way over the floor) and holds the point `held`: how far that is along it, and how far up. Null when it looks along the wall. */
export declare function onWall(sight: {
    from: V3;
    way: V3;
}, held: V3, along: V3): {
    across: number;
    up: number;
} | null;
/** A hand that goes almost straight goes straight: of two ways the smaller one has `slack`, or an eighth of the larger if that is more. It gives way evenly, so that nothing jumps, and a slant has none. */
export declare function straight(a: number, b: number, slack: number): [number, number];
/** The target moved along the line of sight to as near to a point as that comes. With no lens the picture does not change. */
export declare function pivotBy(s: CameraState, p: V3): CameraState;
/** The picture moves with the hand: dx, dy in pixels. */
export declare function pan(s: CameraState, screen: Screen, dx: number, dy: number): CameraState;
/** `factor` over 1 comes nearer. What is at the pixel x, y (on the target's plane) stays there. */
export declare function zoomAt(s: CameraState, screen: Screen, x: number, y: number, factor: number): CameraState;
/** The target moved along the line of sight to the level z, so that the camera turns about something that can be seen. With no lens the picture does not change. */
export declare function pivotOn(s: CameraState, z: number): CameraState;
export declare const orbit: (s: CameraState, dx: number, dy: number) => CameraState;
/** The 2D view box that shows the same place, as wide as the screen. */
export declare function frameOf(s: CameraState, screen: Screen): ViewBox;
/** Looking at a 2D view box, all of it in sight and as large as fits, as an <svg> shows it. */
export declare function lookAt(frame: ViewBox, screen: Screen): Pick<CameraState, "x" | "y" | "z" | "half">;
/** The same angle, with every point in sight inside the margins (pixels). */
export declare function fitPoints(s: CameraState, screen: Screen, points: V3[], margin: Margins): CameraState;
/** How a shot looks at its frame, each number inside its limits. */
export declare function angleOf(to: Omit<SolidShot, "frame">): Omit<CameraState, "x" | "y" | "z" | "half">;
/** Slow at both ends. */
export declare const ease: (t: number) => number;
/** Quick to start, soft to land. */
export declare const easeOut: (t: number) => number;
/** The turn nearest to `from` that looks the same as `to`. */
export declare const nearestTurn: (from: number, to: number) => number;
/**
 * Part of the way (0 to 1) from a to b. The size on screen changes evenly to the eye (by ratio), light comes before
 * height is seen, and leaves after it.
 */
export declare function between(a: CameraState, b: CameraState, t: number): CameraState;
