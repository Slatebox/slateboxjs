import type { P, SolidLine } from "../types";
/** x, y, t (0 at the first end, 1 at the last), direction x, y, along, across, end (0: on the path; 1 and -1: in the frame of the last or first tip), line. */
export declare const RIBBON_SIZE = 9;
export interface Ribbons {
    vertices: Float32Array;
    indices: Uint32Array;
    lengths: number[];
}
/** Where the point `share` of the way along is, and that share of the height. */
export declare function alongPath(points: P[], share: number): P;
export declare function flatPath(line: SolidLine, tolerance?: number): P[];
export declare function makeRibbons(lines: SolidLine[]): Ribbons;
