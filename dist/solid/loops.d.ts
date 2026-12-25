import type { Loop, P, Region } from "./types";
export declare const TOUCH = 0.02;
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
export declare const boxOf: (regions: Region[]) => [number, number, number, number];
export declare const boxesMeet: (a: Sides["box"], b: Sides["box"], by?: number) => boolean;
/** How many times regions, taken together, wind round a point. */
export declare const windingAt: (regions: Region[], [x, y]: P) => number;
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
export declare function relation(a: Region[], b: Region[], reach: number): Relation;
export declare function relate(a: Region[], b: Region[]): Relation;
/** Whether they overlap, or come within TOUCH of each other. */
export declare const meets: (a: Region[], b: Region[]) => boolean;
/**
 * Whether `a`'s outline goes all the way round `b` (borders may touch) and b is on it, not wholly in one of its holes.
 * Something over a hole and wider than it still stands on the rim.
 */
export declare function holds(a: Region[], b: Region[]): boolean;
/** Whether outline `inner` lies inside outline `outer`, which it may touch within `reach` and does not cross. */
export declare const surrounds: (outer: Region[], inner: Region[], reach: number) => boolean;
/** Of its sides, or of what a curve stands between. */
export declare const loopLength: (loop: Loop) => number;
export declare const loopsOf: (regions: Region[]) => Loop[];
/**
 * What a and b cover together ("union"), a without b ("difference") or the place they share ("both"). null: outlines
 * cross or touch and there is no exact answer. Regions of one list do not overlap.
 */
export declare function combine(kind: "union" | "difference" | "both", a: Region[], b: Region[]): Region[] | null;
/** Regions taken together: exactly where that can be, and what cannot be joined beside them. By halves, so many take little longer than a few. */
export declare function together(lists: Region[][]): {
    whole: Region[];
    loose: Region[][];
};
/** Whether two outlines make one piece: they overlap or share a border, and are not just a hair apart. onlyOver: a shared border does not count. */
export declare function joins(a: Region[], b: Region[], onlyOver?: unknown): boolean;
/**
 * The area `plus` covers and `minus` does not, each of them regions that may overlap: on flattened sides, so exact only
 * for straight ones. over: more that takes from it, each some regions and what is taken out of those.
 */
export declare function flatArea(plus: Region[], minus: Region[], over?: Array<[on: Region[], off: Region[]]>): number;
/**
 * How far what `plus` covers and `minus` does not reaches each way, or null where nothing is left. A sliver no wider than
 * SPECKS counts as nothing, whichever way it lies. It looks from each end only until it finds something, and then once
 * more, closely, how far the tip of that goes on.
 */
export declare function reachOf(plus: Region[], minus: Region[]): {
    min: P;
    max: P;
} | null;
/**
 * A closed run of segments as loops that pass no point twice: cut in two wherever it comes back to a corner it had (two
 * parts that meet at a point; a hole drawn with a slit to the edge), without steps of no length and without a line run
 * out and straight back. None of it changes what is filled.
 */
export declare function simpleLoops(loop: Loop): Loop[];
/** A path that comes back over itself within this share of its size was meant to meet itself: drawing programs round. */
export declare const SPECK = 0.006;
/**
 * The regions a path's closed loops fill, or null when an outline crosses itself, or crosses another where a cut has no
 * exact answer. Loops that overlap and all run the same way round are joined, or left as regions that overlap. `size` is
 * the outline's longer side. `tidied`: specks were dropped, each shorter than SPECK of the size.
 */
export declare function fillLoops(drawn: Loop[], rule: "nonzero" | "evenodd", size: number): {
    regions: Region[];
    tidied: boolean;
} | null;
export {};
