import type { P, Solid } from "./types";
/** Whether some regions of one solid cover each other, or may: a group whose notes could not be joined exactly. */
export declare function isLoose(solid: Solid): boolean;
/**
 * Its volume without what `over` takes: exact for an outline worked out exactly, and for any with straight sides.
 * slices: counted slice by slice, whatever its outlines promise about each other.
 */
export declare function volumeOf(solid: Solid, over?: Solid[], slices?: boolean): number;
/**
 * How far what is left of a solid reaches, its holes and pockets taken out: the one answer to "how big is it" (the check,
 * every file's size and the view's all come from here). high: its top above its own underside. null: nothing is left.
 * Worked out once for a solid; where that would take too much (hundreds of curves through one part), its outline and
 * thickness stand for it.
 */
export declare function extentOf(solid: Solid): Extent | null;
interface Extent {
    min: P;
    max: P;
    high: number;
}
/** The same as its length each way. */
export declare function sizeOf(solid: Solid): [x: number, y: number, z: number];
export {};
