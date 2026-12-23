/** Plain measurements of segments and loops, in closed form. Pure; everything in the frame of types.ts. */
import type { Loop, P, Region, Seg } from "./types";
export declare const same: (a: P, b: P) => boolean;
/** An arc as an oval of equal radii: its start angle and how far it turns (positive: counter-clockwise). */
export declare function arcAngles(seg: Extract<Seg, {
    k: "A";
}>): {
    from: number;
    turn: number;
};
/** The point `t` (0 to 1) of the way along. The ends are a and b themselves, to the last bit. */
export declare function pointAt(seg: Seg, t: number): P;
export declare function reverseSeg(seg: Seg): Seg;
export declare const reverseLoop: (loop: Loop) => Loop;
/** Points in order as a loop of straight sides. */
export declare const sidesOf: (points: P[]) => Loop;
/** A box as a loop. */
export declare const boxLoop: (x0: number, y0: number, x1: number, y1: number) => Loop;
/** Area inside a closed loop: positive when it runs counter-clockwise. Exact for every kind of segment. */
export declare function loopArea(loop: Loop): number;
/** A region's area, its holes taken out. */
export declare const regionArea: (region: Region) => number;
/** The t (0 to 1) of every point where a segment turns back in x or y. */
export declare function turns(seg: Seg): number[];
/** The exact box of loops; null for none. */
export declare function loopBounds(loops: Loop[]): {
    min: P;
    max: P;
} | null;
/** How many straight pieces keep within `tolerance` of a segment. */
export declare function pieces(seg: Seg, tolerance: number): number;
/** A closed loop as a polygon within `tolerance` of it. The first point is not repeated at the end. */
export declare function flattenLoop(loop: Loop, tolerance: number): P[];
