/**
 * Artwork, role and part keys (owner: engine builder Y; E4, plus the role groups E5 exports).
 * See docs/infographics-engine-contract.md for the keys, their values and their live packages.
 *
 * NODE_KEYS (keys/node.ts) spreads ARTWORK_KEYS; SlateOperations.nodePackages calls artworkPackages.
 */
import type { NodeKey } from "./node";
import { checkPart, isNotePart } from "./part";
import { checkCite, isNoteCite } from "./cite";
export { checkPart, isNotePart, checkCite, isNoteCite };
/** The error sentence for an artwork value (null is allowed: it takes the artwork off), or null. */
export declare const checkArtwork: (value: unknown, label: string) => string | null;
/** artwork, role, part, cite. */
export declare const ARTWORK_KEYS: Record<string, NodeKey>;
/**
 * The live packages: onNodeArtworkChanged {id, svgContent, artwork} for artwork, and
 * onNodeOptionsChanged {id, options: {sbRole} | {sbPart}} for role and part.
 */
export declare function artworkPackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[];
