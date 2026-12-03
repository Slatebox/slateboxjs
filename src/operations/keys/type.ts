/**
 * Typography keys (owner: engine builder Y; E3).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * Stub from the contract commit: no keys yet, so nothing changes until Y fills them in.
 * NODE_KEYS (keys/node.ts) spreads TYPE_KEYS; SlateOperations.nodePackages calls typePackages.
 */
import type { NodeKey } from "./node";

/** fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric. */
export const TYPE_KEYS: Record<string, NodeKey> = {};

/**
 * The live packages for a typography change: one onNodeTypeChanged
 * {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}.
 */
export function typePackages(_id: string, _changes: Record<string, any>, _options: Record<string, any>): any[] {
  return [];
}
