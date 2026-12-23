type XY = {
    x: number;
    y: number;
};
type Move = {
    kind: 'move';
    end: XY;
};
type Cubic = {
    kind: 'cubic';
    start: XY;
    first: XY;
    second: XY;
    end: XY;
};
type Arc = {
    kind: 'arc';
    start: XY;
    end: XY;
    center: XY;
    axisX: XY;
    axisY: XY;
    angle: number;
    sweep: number;
};
type Segment = Move | Cubic | Arc;
/** A path as moves, cubics (a straight line is one with its controls at its ends) and arcs about their middles. */
export declare function readSegments(path: string): Segment[];
export declare function pathBBox(path: string): {
    x: number;
    y: number;
    x2: number;
    y2: number;
    width: number;
    height: number;
    cx: number;
    cy: number;
};
export declare function transformPath(path: string, transform: string): string;
/**
 * Points along a path's outline (`perSegment` + 1 per drawn segment, ends included), with how many
 * subpaths it has. For recognising an outline's form, not for drawing.
 */
export declare function outlineSamples(path: string, perSegment?: number): {
    subpaths: number;
    points: XY[];
};
/** Points a drawn segment of a shape's outline gives to the lines' edge search. */
export declare const EDGE_POINTS_PER_SEGMENT = 48;
/** The most outline points the lines' edge search keeps (detailed artwork is thinned evenly). */
export declare const EDGE_POINTS_MAX = 2048;
/**
 * The outline points where a line may meet a shape, in the path's own space: the path's data flattened in script,
 * `EDGE_POINTS_PER_SEGMENT` a segment, thinned evenly to at most `EDGE_POINTS_MAX`. The canvas
 * (svg-connectable utils/geometry.js) and slateboxjs/lines (core/slateLines.ts, what the export, the presenter and
 * a published presentation draw) both take these, so every picture of a slate ends its lines at the same points.
 */
export declare function edgeSamples(path: string | null | undefined): XY[];
export {};
