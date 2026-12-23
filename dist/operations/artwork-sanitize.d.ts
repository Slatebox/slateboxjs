export type ArtworkViewBox = [number, number, number, number];
/** drawn: what the drawing comes to (svg-parts.ts), when that is why it is refused. */
export type SanitizeResult = {
    ok: true;
    svg: string;
    viewBox: ArtworkViewBox;
} | {
    ok: false;
    message: string;
    drawn?: number;
};
/** One parsed element. Attribute values are decoded (entities resolved). */
export interface ArtworkElement {
    name: string;
    attrs: Array<[string, string]>;
    children: ArtworkChild[];
}
export type ArtworkChild = ArtworkElement | {
    text: string;
};
/** Write a tree back out as markup. */
export declare function serializeArtwork(element: ArtworkElement): string;
/**
 * Parse already-sanitized markup back into its tree (the renderer and the exporters read it this
 * way). Returns null when the markup is not acceptable artwork.
 */
export declare function parseArtwork(svg: string): ArtworkElement | null;
/**
 * Check and normalize artwork markup. On success: the canonical markup (the root carries the SVG
 * namespace, and the XLink namespace when it links with xlink:href) and its viewBox. On failure:
 * the sentence naming the first problem.
 */
export declare function sanitizeArtwork(svg: string): SanitizeResult;
