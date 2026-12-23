import type { Loop, P, Region } from "./types";
export interface Ring {
    points: P[];
    /** Whether the outline turns at the point: not where a curve was cut into sides. */
    corners: boolean[];
    /** x, y, x2, y2 */
    box: [number, number, number, number];
}
export declare const snap: (value: number) => number;
/** A loop as a ring within `tolerance` of it; null when nothing is left of it. */
export declare function ringOf(loop: Loop, tolerance: number): Ring | null;
export declare const ringsOf: (region: Region, tolerance: number) => Ring[];
export declare function turned({ points, corners, box }: Ring): Ring;
/** A ring as an outline of straight sides. */
export declare function outlineOf(ring: Ring): Region[];
/** Counter-clockwise: more than 0. */
export declare const areaOf: (ring: Ring) => number;
/** Whether a point is inside the outline and the holes of a region. */
export declare const inside: (rings: Ring[], at: P) => boolean;
/** Rings of one shape that meet at points, cut so that each such point is a corner of both, and none passes a point twice. */
export declare function noded(rings: Ring[], reach: number): Ring[];
