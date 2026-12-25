/**
 * Typography keys (owner: engine builder Y; E3).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * NODE_KEYS (keys/node.ts) spreads TYPE_KEYS; SlateOperations.nodePackages calls typePackages.
 * The stored text never changes: textTransform changes only how the text is drawn.
 */
import type { NodeKey } from "./node";
import { readFontWeight } from "../fontWeight";
export { readFontWeight };
/** fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric. */
export declare const TYPE_KEYS: Record<string, NodeKey>;
/**
 * The live packages for a typography change: one onNodeTypeChanged
 * {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric} with the values
 * as stored (null when unset), only when a type key changed.
 */
export declare function typePackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[];
