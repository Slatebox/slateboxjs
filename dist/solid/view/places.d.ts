/**
 * Where words and names can be: words on a part of their note that is still there, and a name where it stands on its own
 * part and not in front of another. Pure.
 */
import type { P } from "../types";
import type { V3 } from "./camera";
/** A box by its middle and half its sides, in a note's own frame (from the note's middle, y down). */
interface Half {
    x: number;
    y: number;
    w: number;
    h: number;
}
/**
 * Where a note's words lie clear of what is cut from it (and of what stands on it): where they are, else the nearest
 * place on the note at the largest size that fits. null: nowhere.
 * size: the note's; holes, standing: outlines; solid: whether the note's top is there at a point. All in the note's frame.
 */
export declare function wordsPlace(words: Half, size: {
    w: number;
    h: number;
}, holes: P[][], standing: P[][], solid: (x: number, y: number) => boolean): {
    x: number;
    y: number;
    k: number;
} | null;
/**
 * Boxes for words on a round top of radius `r` about (0, 0) that something lies on already (`taken`, each left, top, right,
 * bottom; y down): beside it on each side, the side first where the words are in 2D (`x`, `y`: their middle). With nothing
 * on it, about its middle: wide for a few long lines, or high for more short ones.
 */
export declare function lidRooms(r: number, taken: Side[], x: number, y: number): Side[][];
type Side = [number, number, number, number];
/** A place a name may stand at. under: it hangs below, from the part's foot. */
export interface Place {
    at: V3;
    under?: boolean;
}
/**
 * The places for a part's name, the first the one it has by default: over the middle, or for a part that holds others at
 * its back; then round its top, and last hung from the foot of the side that faces the reader.
 * low, high: the part's box; eye: the way to the reader, in plan.
 */
export declare function namePlaces(low: V3, high: V3, holds: boolean, eye: P): Place[];
export {};
