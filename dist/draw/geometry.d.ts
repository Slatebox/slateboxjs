/**
 * Where a drawing's parts are, without a DOM: enough to tell a picture that fills its frame from a speck in a corner.
 * A curve is measured by its control points, so a box is never too small and is sometimes a little large.
 */
import type { ArtworkElement } from "../operations/artwork-sanitize";
export interface Box {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}
/**
 * The points a path passes through or is pulled toward; null when the path cannot be read. Arc flags may be written
 * without spaces ("a5 5 0 015 5"), as SVG allows.
 */
export declare function pathPoints(path: string): Array<[number, number]> | null;
export interface Measured {
    /** What is drawn inside the frame, or null when nothing is. */
    box: Box | null;
    /** Shapes that show. */
    shown: number;
    /** Shapes whose geometry could not be read. */
    unreadable: number;
}
/** Measure what a parsed drawing shows inside `frame` (its viewBox). */
export declare function measure(root: ArtworkElement, frame: Box): Measured;
