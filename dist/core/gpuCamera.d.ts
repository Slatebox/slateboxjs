/**
 * gpuCamera.ts - a composited camera for a slate that is only looked at (a presenter, a course, a view-only page).
 *
 * Every viewbox write makes the browser lay out and paint the whole visible SVG again, and Chromium re-shapes every SVG
 * text when the zoom changes (course-perf 2026-12-07, gpt-from-scratch at 4x CPU: about 7 ms of layout, 4 ms of paint and
 * 3.7 ms of pre-paint a frame with the view cull on; flights between stops at 19-31 fps). While the view moves (a camera
 * flight, a wheel or touch pan, a pinch, a mouse pan) this keeps the viewBox where it was and moves one HTML layer
 * around the <svg> with a CSS transform (translate3d + scale, `will-change: transform`): the compositor moves the picture
 * it already has, nothing is laid out or painted again, and SVG text keeps its shaping (its scale is read inside the
 * SVG, never from an HTML ancestor's transform). Measured against an SVG transform on one root group with the viewBox
 * fixed (the other way to try): that one still re-shapes every text on each zoom frame (30 fps against 55, 4x CPU).
 *
 * - A move: the first write while a flight runs or a gesture is under way (wheel, pointer, touch on the canvas). A lone
 *   write (a fit, a cut, a resize, the camera's bounds) goes straight to the viewBox, as before.
 * - Settle: a flight's end (the next frame, so a flight of several legs moves as one), or `settle` ms after a gesture's
 *   last write that moved the view. The viewBox takes the view, the transform is cleared, and the text is drawn sharp at
 *   its new size. A write that changes nothing (a wheel held at the camera's bounds, a pan of 0) and a wheel event that
 *   writes nothing never put the settle off: a trackpad's momentum sends wheel events for 1-3 s after the fingers lift,
 *   and each used to restart the timer, so a flight that landed under them stayed stretched by the layer (blurry) for
 *   as long (camera-sharpen 2026-12-08).
 * - The zoom between the drawn view and the view shown is held within `maxScale` either way: past it the view is drawn
 *   again where it is (one layout), so the picture is never stretched far (blurry text) or shrunk far (a huge layer).
 * - The view cull (core/viewCull.ts) keeps laid out, from the start of a move, what the move will show: a flight's whole
 *   path (sampled from its arc), a gesture's view and margin as it goes. Nothing pops in mid-flight; it culls again at
 *   settle. Through the cull's pin, joined with the host's own pin, which is kept and given back.
 * - Reads of the viewbox answer the view shown (a flight starts where the view is, a pan adds to it). Pointer maths
 *   stays right: the browser maps events and getScreenCTM through the transform; the canvas's own
 *   getBoundingClientRect answers its untransformed box while moving (the pan and zoom handlers scale by it).
 *
 * It is a host's choice (`gpuCamera(slate)` from the main entry fetches this module): a slate that never asks is
 * untouched and loads none of it. Attach it before the slate loads (it moves the <svg> into its layer).
 */
import { type CameraArc, type CameraState, type CameraViewport } from "./Camera";
export interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface LayerTransform {
    s: number;
    tx: number;
    ty: number;
}
export interface GpuCameraOptions {
    /** Ms after a gesture's last write before the view is committed to the viewBox. Default 120. */
    settle?: number;
    /** The most the shown view may be zoomed from the drawn one, either way, before it is drawn again. Default 4. */
    maxScale?: number;
}
export interface GpuCamera {
    /** Whether a move is under way (the layer is transformed). */
    moving(): boolean;
    /** Commit the move now (the viewBox takes the view shown). */
    settle(): void;
    /** Counts for hosts and tests: moves, frames moved on the compositor, redraws mid-move, commits. */
    stats(): {
        moves: number;
        frames: number;
        redraws: number;
        commits: number;
    };
    /** Put everything back as it was (the <svg> where it was, the viewBox at the view shown). */
    destroy(): void;
}
/**
 * The CSS transform (origin at the element's top left) that shows `logical` on an element `w` x `h` drawn at the
 * viewBox `base` (preserveAspectRatio xMidYMid, `slice` or meet): screen = t + s * (the base's own mapping).
 */
export declare function layerTransform(base: Box, logical: Box, w: number, h: number, slice?: boolean): LayerTransform;
/** Where world point `p` shows (element pixels) with the viewBox at `base` and the layer at `t`. */
export declare function shownAt(p: {
    x: number;
    y: number;
}, base: Box, t: LayerTransform, w: number, h: number, slice?: boolean): {
    x: number;
    y: number;
};
export declare const unionBox: (a: Box, b: Box) => Box;
export declare const growBox: (b: Box, f: number) => Box;
export declare const insideBox: (outer: Box, inner: Box) => boolean;
/** Every view a flight from `from` to `to` shows (its arc sampled `samples` times), as one box. */
export declare function flightCover(from: CameraState, to: CameraState, view: CameraViewport, arc: CameraArc, ease?: (t: number) => number, side?: number, samples?: number): Box;
export interface MoveIO {
    /** Write the viewBox (the real one). */
    draw(b: Box): void;
    /** Read the viewBox (the real one). */
    drawn(): Box | null;
    /** Show `logical` with the viewBox at `base` (transform the layer). */
    show(base: Box, logical: Box): LayerTransform;
    /** Clear the layer's transform. */
    clear(): void;
    /** Keep `box` laid out (the cull's cover), or let go (null). */
    cover(box: Box | null): void;
}
/**
 * The move as a state machine, without the page (tested on its own): idle, then moving from the first write in a
 * motion (the viewBox stays at `base`, the layer shows `logical`), then committed on settle.
 */
export declare class Move {
    private io;
    private maxScale;
    base: Box | null;
    logical: Box | null;
    counts: {
        moves: number;
        frames: number;
        redraws: number;
        commits: number;
    };
    private covered;
    constructor(io: MoveIO, maxScale?: number);
    get moving(): boolean;
    /** What a read of the viewbox answers: the view shown. */
    read(): Box | null;
    /** A write: a move's (motion) is shown by the layer, anything else goes to the viewBox. */
    write(b: Box, motion: boolean): void;
    /** Keep `box` laid out for this move (a flight's path) from now until it settles. */
    coverWith(box: Box, also?: Box): void;
    /** Commit: the viewBox takes the view shown, the layer is cleared, the cover let go. */
    settle(): void;
}
/** Attach the composited camera to `slate` (a v2 Slate). Attaching twice returns the first. */
export declare function attachGpuCamera(slate: any, options?: GpuCameraOptions): GpuCamera;
