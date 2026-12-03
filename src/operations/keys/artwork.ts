/**
 * Artwork, role and part keys (owner: engine builder Y; E4, plus the role groups E5 exports).
 * See docs/infographics-engine-contract.md for the keys, their values and their live packages.
 *
 * Stub from the contract commit: no keys yet, so nothing changes until Y fills them in.
 * NODE_KEYS (keys/node.ts) spreads ARTWORK_KEYS; SlateOperations.nodePackages calls artworkPackages.
 */
import type { NodeKey } from "./node";

/** artwork, role, part. */
export const ARTWORK_KEYS: Record<string, NodeKey> = {};

/**
 * The live packages: onNodeArtworkChanged {id, svgContent, artwork} for artwork, and
 * onNodeOptionsChanged {id, options: {sbRole} | {sbPart}} for role and part.
 */
export function artworkPackages(_id: string, _changes: Record<string, any>, _options: Record<string, any>): any[] {
  return [];
}
