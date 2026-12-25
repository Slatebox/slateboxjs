/**
 * What a drop would change by itself, and the numbers that keep it as it was seen. What a note stands on, and how thick
 * one is that nobody gave a thickness, follow from which note lies inside which (resolve.ts, THE RULES), so letting one go
 * may turn others into something else. Pure.
 */
import type { Flat, P } from "../types";
import type { Part } from "./content";
import type { NoteLook } from "./notes";
/** For one note: the numbers it is to have from now on; null takes its own height away. */
export interface Kept {
    base?: number | null;
    thickness?: number; /** The body that stands there, now by choice: by itself it would be its outline again. */
    form?: string;
}
export interface Slate {
    parts: Iterable<Part>;
    flats: Flat[];
    /** Each hole's note and its outlines. */
    cuts?: Array<[string, P[][]]>;
    noteOf(id: string): NoteLook | undefined;
    /** Whether a line begins or ends at a note. */
    linked: Set<string>;
    /** The slate gives a thickness to every note without its own. */
    even: boolean;
}
/** A body where it stands: the outline of its top, and how high that is. */
export interface Lid {
    id: string;
    foot: P[];
    top: number;
    area: number;
}
export declare function lidOf(part: Part): Lid;
/** The outline of a part on the slate: of a body, the one it has in 2D. */
export declare const outlineOf: ({ body, shape, origin: [x, y] }: Part) => P[][];
/** Whether an outline moved so far shares a place with a body's top. */
export declare const touches: ({ foot }: Lid, outline: P[][], dx: number, dy: number) => boolean;
/** A note as it is brought over a body: its outline, how much that holds, and whether anything stands on it. */
export interface Plan {
    outline: P[][];
    area: number;
    frame: boolean;
}
/** The highest body a note would be inside: any part of one no larger than that, and the middle of a larger one. A larger one that things stand on is a frame: it goes round a body, or under it. */
export declare function under(lids: Lid[], { outline, area, frame }: Plan, dx: number, dy: number): Lid | undefined;
/** How far to move an outline that is brought onto a body's top by (dx, dy): all of it is on it, if it is small enough; else the place it is held by (`grip`) is. */
export declare function settled({ foot }: Lid, outline: P[][], [dx, dy]: P, grip: P): P;
/** The body a hand brings a note onto, whatever its size: the one it points at. None when it only leaves one. */
export interface Aim {
    id: string;
    on?: string;
}
/** `ids` are let go so far from where they are; `to`: the heights that a hand has given some of them. `feet` is told how high those of them stand then that stand elsewhere, where there are bodies. */
export declare function kept(slate: Slate, ids: string[], dx: number, dy: number, to?: Map<string, number>, aim?: Aim, feet?: Map<string, number>): Map<string, Kept>;
