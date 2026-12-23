/**
 * The side of a body nobody sees from straight above. Bodies are height fields (../bodies/sheet.ts), open or plain
 * underneath; seen from behind or below each gets a flat back in its own outline, painted as its top is, and a drum the
 * other half of its wall. Lying flat, all of it is under what was there before. Pure.
 */
import type { Body } from "../bodies/forms";
export declare function closed(body: Body): Body;
/**
 * Whether what a body covers is the same when it is turned over left for right, and top for bottom: then its words and its
 * picture may be turned over with it, about the note's middle. Looked at in a grid, whatever pieces it is made of.
 */
export declare function even({ positions: at, indices, min, max, kind, raw }: Body): {
    across: boolean;
    down: boolean;
};
