/**
 * Drawings in relief. Every filled piece stands on what it is drawn over and out from it by its own size, lines run over
 * them as rounded ribs, and all of it wears the one picture the flat slate shows. What cannot be read piece by piece (a
 * reused symbol, a mask, words in a drawing), a pen stroke, an outline that crosses itself: those are cut out of their
 * own picture and rise as one crisp piece. The heights are worked out on a grid of numbers. Pure but for cutOut's canvas.
 */
import type { P } from "../../types";
import { type Commands } from "./rings";
import { Sheet } from "./sheet";
/** Heights over a note, in its own frame. */
export declare class Ground {
    readonly w: number;
    readonly h: number;
    readonly cell: number;
    readonly wide: number;
    readonly tall: number;
    readonly at: Float32Array;
    constructor(w: number, h: number, cell?: number);
    /** Every cell inside a ring. */
    each(ring: P[], what: (i: number) => void): void;
    /** The height that at least `share` of a ring lies on. */
    under(ring: P[], share?: number): number;
    /** The height round most of a ring. What it lies on may have been cut away right where it lies (../../resolve.ts), and is then only beside it. */
    round(ring: P[]): number;
    high([x, y]: P): number;
    raise(ring: P[], to: number): void;
}
export interface Rib {
    points: P[];
    closed: boolean;
    wide: number;
}
/**
 * The lines of a drawing: their middles in the note's frame, and how wide each is. Read from the drawing's own text and
 * never put on the page. Lines in a part that is masked, clipped, reused or styled by rules are left to the picture.
 */
export declare function linesOf(svg: Element, w: number, h: number, read: (d: string) => Commands): Rib[];
export interface Relief {
    pieces: P[][][];
    ribs: Rib[]; /** Cut from the picture: what holds it all together. */
    base: P[][];
    w: number;
    h: number; /** How high it may get. */
    most: number;
    steps: number; /** Triangles it may have. */
    cap: number;
}
/** Works in turns, a piece at a time. */
export declare function relief(sheet: Sheet, { pieces, ribs, base, w, h, most, steps, cap }: Relief): Generator<void>;
/** How much of a drawing's pieces its picture shows, 0 to 1. */
export declare function coverOf(pieces: P[][][], base: P[][], w: number, h: number): number;
/**
 * The outlines of what is drawn on a grid of alpha (0 to 255), as rings in the grid's own places, y down: outer ones and
 * holes told apart by what is round them. `off`: how far a point may be from the true edge.
 */
export declare function traced(alpha: ArrayLike<number>, wide: number, tall: number, off?: number): P[][];
/**
 * What a picture shows, as outlines in the note's frame. `paint` draws the note with its top left at 0, 0; `pad` is how
 * far round it is drawn. null: nothing is there, or the page may not read it (a picture from a site that keeps it).
 */
export declare function cutOut(paint: (pen: CanvasRenderingContext2D) => void, w: number, h: number, pad?: number, thin?: boolean): P[][] | null;
