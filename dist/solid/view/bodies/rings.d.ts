/**
 * Outlines as rings of points, for the bodies of a presentation: what they are (round, straight, star, a rounded box),
 * and rings made from them. A ring's material is on its left: outlines run counter-clockwise, holes clockwise, y up. Pure.
 */
import type { P } from "../../types";
import type { Shape } from "../shape";
/** As ../shape.ts has them (EDGE, EDGE_SIZE): this file is apart from the view's and takes nothing from it. */
export declare const RIM = 0, INNER = 3, EDGE_SIZE = 9;
export type V = [number, number, number];
export declare const area: (ring: P[]) => number;
export declare const boxOf: (points: P[]) => [number, number, number, number];
export declare const within: (ring: P[], [x, y]: P) => boolean;
/** Its center of mass. */
export declare const middleOf: (ring: P[]) => P;
/** How far a point is from the nearest side of any ring. */
export declare function nearest(rings: P[][], [x, y]: P): number;
/** How much the way turns at each point, -180 to 180 degrees, to the left. */
export declare const bends: (ring: P[]) => number[];
/** Its corners: where it turns by more than 12 degrees. */
export declare const cornersOf: (ring: P[]) => P[];
/** Whether all of the outline is seen from `c`. */
export declare const starred: (ring: P[], c: P) => boolean;
/** The share of the outline that runs in curves. */
export declare function curved(ring: P[]): number;
/** A box, its corners round or not. */
export declare const boxy: (ring: P[]) => boolean;
export declare const toward: (ring: P[], c: P, share: number) => P[];
/** With points no further apart than `most`. */
export declare const finer: (ring: P[], most: number) => P[];
/** An open run of points without those that say nothing: none is left out that is further than `off` from what stays. */
export declare function thinned(points: P[], off: number): P[];
/** The same for a ring, with as few points as will do: from its sharpest corner on, each side as long as it may be. */
export declare function simpler(ring: P[], off: number): P[];
/** Every point moved in by so much, whatever becomes of the outline: enough to look up a color there, not to build on. */
export declare const shifted: (ring: P[], by: number, ways?: P[]) => P[];
/** A ring moved `by` into its material, point for point; null where it would fold over itself or meet its other side. */
export declare function inset(ring: P[], by: number, careful?: boolean): P[] | null;
/** The outlines of an exact part, as its own mesh has them at its top. */
export declare function ringsOfShape({ edges: e, max }: Pick<Shape, "edges" | "max">): P[][];
/** Without points that lie on the one after them. */
export declare const tidy: (ring: P[]) => P[];
/** a, b, c, d, e, f as SVG writes them. */
export type Matrix = [number, number, number, number, number, number];
/** A path as absolute commands: svg.js's PathArray, or what stands in for it (../../svgPath.ts). */
export type Commands = ReadonlyArray<ReadonlyArray<string | number>>;
/** A path's subpaths as points, `off` from the true curve at most. */
export declare function flatPath(commands: Commands, [a, b, c, e, f, g]?: Matrix, off?: number): Array<{
    points: P[];
    closed: boolean;
}>;
