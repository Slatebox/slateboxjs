import { type StoredArtwork } from "../operations/infographic";
/** True when a value is a StoredArtwork this renderer can draw (and every token is a color). */
export declare function isStoredArtwork(value: unknown): value is StoredArtwork;
/** The preserveAspectRatio value for a fit and an alignment. */
export declare function aspectFor(stored: Pick<StoredArtwork, "fit" | "align">): string;
/**
 * The markup a note draws for its artwork: ids rewritten to sbart-<scope>-<noteId>-<id> (with every #id and
 * url(#id) that points at them; <scope> is its slate's, defsScope.ts, left out when there is none), token slots
 * painted from stored.tokens (a missing token keeps the markup's own color), and the root sized to fill its note with
 * the fit's preserveAspectRatio.
 * Pure: no DOM. Returns null when the markup is not acceptable artwork.
 */
export declare function artworkMarkup(svg: string, noteId: string, stored: StoredArtwork, scope?: string): string | null;
/**
 * Draw (or redraw) a note's artwork into its nested <svg>, in the place the old one held.
 * Returns false (drawing nothing) when the note has no artwork this renderer accepts.
 */
export declare function drawArtwork(node: any): boolean;
/**
 * onNodeArtworkChanged's work, once the part is here: the markup is sanitized again (a package can
 * come from anyone in the room), stored, and drawn. (Artwork.applyArtworkPackage handles null.)
 */
export declare function applyArtworkData(node: any, data: Record<string, any>): void;
