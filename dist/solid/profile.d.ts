import { loopBounds } from "./geom";
import { type Picture } from "./pictured";
import type { Loop, Region } from "./types";
export type OutlineProblem = "no_outline" | "outline_crosses" | "too_complex";
export interface Outline {
    regions: Region[];
    /** Solid.outlineError's part of this outline. */
    error: number;
    segments: number;
    /** An open end was joined to its start with a straight line, as the canvas fills it. */
    closed: boolean;
    problem?: OutlineProblem;
    /** The body its drawing shows. */
    picture?: Picture;
}
/** x' = a x + c y + e, y' = b x + d y + f */
export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];
/** Regions moved by a matrix. One that turns y round makes every loop turn the other way, so it is run backwards. */
export declare const placeAll: (regions: Region[], m: Matrix) => Region[];
/** gap: the longest line that had to be added to close a subpath. */
interface Drawn {
    loops: Loop[];
    segments: number;
    gap: number;
    box: NonNullable<ReturnType<typeof loopBounds>> | null;
}
/** A path's subpaths, each closed as a fill closes it. */
export declare function readPath(path: string): Drawn;
/** A path sorted out. error: how far tidying may have moved its outline. */
interface Read {
    picture?: Picture; /** How many of its units one of the path's own is. */
    scale: number;
    error: number;
    problem?: OutlineProblem;
    regions: Region[];
    segments: number;
    closed: boolean;
    box: [x: number, y: number, width: number, height: number];
}
export declare function regionsOf(path: string, rule: "nonzero" | "evenodd"): Read;
/** A note's box and turn as the canvas reads them (its defaults: 100 x 60). */
export declare function noteBox(options: Record<string, any>): {
    x: number;
    y: number;
    width: number;
    height: number;
    turn: number;
};
/** From a note's own box (0, 0 at its top left, y down) to its place, turned clockwise about its middle, y up. */
export declare function noteMatrix(options: Record<string, any>): Matrix;
/** The path a note's shape is given as, when it is one of its own and not a built-in's name. */
export declare const ownPath: ({ shape, vectorPath }: Record<string, any>) => string | null;
/** The outline a note is drawn with. `plain`: its box, for a picture or a drawing made solid as a whole. */
export declare function noteOutline(options: Record<string, any>, plain?: boolean): Outline;
export declare const regionsArea: (regions: Region[]) => number;
export {};
