import type { Region, Rgba, StoredNode } from "./types";
/**
 * One filled path of an artwork note, where the note draws it (fit, align and turn applied), in the frame of types.ts.
 * Later paint is already taken out of `regions`; a path that is wholly covered is left out, but still counted in `n`.
 */
export interface ArtworkPiece {
    /** 1 for the first filled path in paint order: the solid is `<noteId>#<n>`. */
    n: number;
    color: Rgba;
    regions: Region[];
    /** false: curves took part where paint overlaps, so `regions` is the whole path and `under` must be taken off it. */
    exact: boolean;
    /** Later paint still to take off, when not exact. */
    under: Region[];
}
/** How many lines and curves some regions have. */
export declare const countOf: (regions: Region[]) => number;
/** The pieces of an artwork note (options.artwork and svgContent); [] when nothing in it is filled. Throws TOO_MUCH when too much of it overlaps. */
export declare function artworkPieces({ options }: Pick<StoredNode, "options">): ArtworkPiece[];
