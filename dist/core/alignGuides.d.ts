/** How close, in screen pixels, a dragged note snaps to (or shows) a guide. A finger gets a little more. */
export declare const GUIDE_TOLERANCE_PX = 6;
export declare const GUIDE_TOLERANCE_TOUCH_PX = 10;
/** An axis-aligned box: left, top, right, bottom, in world units. */
export interface GuideBox {
    l: number;
    t: number;
    r: number;
    b: number;
}
/** The stops along one axis (every box's start, center and end), sorted, with the box each came from. */
export interface GuideAxis {
    v: Float64Array;
    box: Int32Array;
}
export interface GuideIndex {
    boxes: GuideBox[];
    x: GuideAxis;
    y: GuideAxis;
}
/** One guide line in world units: vertical lines have x1 === x2, horizontal ones y1 === y2. */
export interface GuideLine {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}
/** The bounding box of a note drawn at (x, y), w by h, rotated `angle` degrees about its center. */
export declare function rotatedBox(x: number, y: number, w: number, h: number, angle?: number): GuideBox;
/** Index boxes for the guide search: each one's left, center and right (top, middle, bottom), sorted. */
export declare function buildGuideIndex(boxes: GuideBox[]): GuideIndex;
/** The first stop at or above `v` (binary search). */
export declare const lowerBound: (stops: Float64Array, v: number) => number;
/**
 * The nearest stop to any of `mine` (a moving box's three values on one axis) strictly within `tol`: the shift that
 * lines them up, or null when nothing is that close.
 */
export declare function nearestStop(ax: GuideAxis, mine: number[], tol: number): number | null;
/**
 * The guide lines for a box where it is: one per value of the box (start, center, end on each axis) that a stop meets
 * within `eps`, drawn on that nearest stop (the other note's own line) and reaching from the box to the farthest note
 * that lines up on it. At most three a direction.
 */
export declare function guideLines(index: GuideIndex, box: GuideBox, eps: number): GuideLine[];
/**
 * Where a box dragged to `box` goes: shifted on each axis to the nearest guide within `tol` (world units), and the
 * shift taken (0 where nothing was close). `snapped` says, per axis, whether a guide took it.
 */
export declare function snapBox(index: GuideIndex, box: GuideBox, tol: number): {
    dx: number;
    dy: number;
    snappedX: boolean;
    snappedY: boolean;
};
interface SnapRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
/**
 * Smart-align a rect to a set of neighbor rects: the position where the rect's nearest edge or center lines up with a
 * neighbor's, within `threshold` units; unchanged when nothing is close. (The drag's own snap is snapBox, in screen
 * pixels; this keeps the plain form.)
 */
export declare function snapRectToNeighbors(rect: SnapRect, others: SnapRect[], threshold?: number): {
    x: number;
    y: number;
};
/** Whether the slate's own color is a dark one. */
export declare const darkSlate: (slate: any) => boolean;
/** A guide reads on any background: magenta on a light slate (apart from the selection's blue), pink on a dark one. */
export declare const guideColor: (dark: boolean) => string;
/**
 * Where the dragged note goes for a pointer that would put it at (x, y): snapped to a guide on each axis that is within
 * a few screen pixels (when the slate snaps to objects), else to the grid (when it snaps to the grid), and the guides
 * within that reach of where it lands drawn (whether or not it snaps). A session starts with the first move of a drag and ends with end().
 */
export declare function place(node: any, x: number, y: number, event?: any): {
    x: number;
    y: number;
};
/** Hide the guides (a drag back within the click slop) without ending the drag. */
export declare function hide(node: any): void;
/** The drag is over: the guides go, and the next drag measures again. */
export declare function end(node: any): void;
export {};
