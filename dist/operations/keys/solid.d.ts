/**
 * 3D as plans carry it: note key `solid` and slate key `space3d` (the 3D plan's phase 0). Both take a change: a field left
 * out stays as it is, null puts it back to automatic, and null in place of the whole puts every field back. A read gives
 * the fields that are set, or null, so it can be sent back as it is. What is stored, and the limits: solidRules.ts.
 */
import type { SolidFields } from "../../solid/types";
import type { NodeKey } from "./node";
import type { SlateKey } from "./slate";
/** The words of `form`, at most one of each list: the body, what it is made of, whether it gets up. */
export declare const FORM_WORDS: string[];
/** The words of `value` in the order of their lists; null when one is unknown, or two are from one list. */
export declare const formInOrder: (value: any) => string | null;
/** What a slate stores for 3D, as slate key `space3d` takes it back. */
export declare const readSpace3d: (options: Record<string, any>) => Record<string, any> | null;
export declare const SOLID_KEY: NodeKey;
export declare const SPACE3D_KEY: SlateKey;
/** The live package of a `solid` change: only the options it names. */
export declare const solidPackages: (id: string, changes: Record<string, any>) => any[];
/**
 * The `solid` change that takes a note from one read of the key to another ({kind?, …} or null, as readNote gives them),
 * with null for a field that went away; null when nothing differs. Swap the two for the change that undoes it.
 */
export declare function solidDiff(before: SolidFields | null | undefined, after: SolidFields | null | undefined): SolidFields | null;
