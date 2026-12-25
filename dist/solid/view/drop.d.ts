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
/** `ids` are let go so far from where they are; `to`: the heights that a hand has given some of them. */
export declare function kept(slate: Slate, ids: string[], dx: number, dy: number, to?: Map<string, number>): Map<string, Kept>;
