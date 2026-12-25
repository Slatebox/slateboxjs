/**
 * Note keys `page` and `design` as every page has them: names in the key table (operations/keys/node.ts) that ask the
 * design part for the rest (operations/keys/page.ts, design.ts).
 */
import type { NodeKey } from "../operations/keys/node";
export declare const DESIGN_KEYS: {
    page: NodeKey;
    design: NodeKey;
};
/** Resolves when a plan can be applied: at once, unless it names a page or a design and the design part is not here yet. */
export declare function designReady(plan?: {
    operations?: any[];
}): Promise<void>;
