/**
 * Paint keys (owner: engine builder X; E1 gradients, E2 elevation and glow).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * Stub from the contract commit: no keys yet, so nothing changes until X fills them in.
 * NODE_KEYS (keys/node.ts) spreads PAINT_KEYS; SlateOperations.nodePackages calls paintPackages.
 */
import type { NodeKey } from "./node";

/** fillGradient, elevation, shadowColor, glow. */
export const PAINT_KEYS: Record<string, NodeKey> = {};

/**
 * The live packages for a paint change: one onNodePaintChanged
 * {id, fillGradient, elevation, shadowColor, glow} when any paint key changed.
 */
export function paintPackages(_id: string, _changes: Record<string, any>, _options: Record<string, any>): any[] {
  return [];
}
