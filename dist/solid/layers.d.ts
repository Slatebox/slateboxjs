import { GROUND_LAYER } from "./ground";
import type { SolidLayer, SolidModel } from "./types";
export { GROUND_LAYER };
/** A stable order for text: the same everywhere, whatever the reader's language. */
/** The order of two names. */
export declare const before: (a: string, b: string) => -1 | 0 | 1;
/**
 * The layers, from the bottom up. A layer is a note that holds other solids and that nothing holds, with everything that
 * stands on it. Everything else is the ground layer, always the lowest; it is left out when it is empty. What is linked
 * to stands below what links to it (most of the links between two layers decide); between layers that no link orders, the
 * one higher on the slate stands higher. The order of the notes changes nothing.
 */
export declare function solidLayers(model: SolidModel): SolidLayer[];
