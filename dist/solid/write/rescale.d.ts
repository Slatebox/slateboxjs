import type { SlateOperation, Space3d, StoredSlate } from "../types";
/**
 * The operations that give a slate a new real size. keep "thickness": every set thickness, depth and base is changed so
 * it measures the same in real life. "proportions": only the scale changes, so they grow with the drawing. Notes that
 * change alike share one operation. With a real size a drawing of a cylinder or a box is its outline again, so what stands
 * as one now is written down as chosen: a new size changes no body. Throws SolidRefusal when a length would leave the range that can be stored: it would
 * measure something else than it says.
 */
export declare function rescaleOperations(slate: StoredSlate, next: Space3d, { keep }: {
    keep: "thickness" | "proportions";
}): SlateOperation[];
