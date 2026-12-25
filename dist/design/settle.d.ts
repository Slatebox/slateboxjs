import { type Lists } from "../operations/keys/values";
import type { DesignChange, Look, PageChange, StyleRefs } from "./types";
type Options = Record<string, any>;
type Notes = ReadonlyArray<{
    options: Options;
}>;
/** The plan key each worn token is seen in. */
export declare const WORN_IN: Record<keyof StyleRefs, string>;
/** The look a note's page wears: its set's, or the page's own when it is in no set. */
export declare function lookOf(options: Options, notes: Notes): Look | undefined;
/** The size a new note takes from the page it is to be, given the size it would have had. */
export declare function sizeOf(change: PageChange | null | undefined, width: number, height: number): {
    width: number;
    height: number;
};
/** What else changes on a note once `changes` are stored on it, as more keys of the same kind. */
export declare function settle(options: Options, changes: Record<string, any>, notes: Notes, lists: Lists): Record<string, any>;
/** The live package of a `page` or `design` change: the options it writes, as they are now (null: gone). */
export declare function designPackages(id: string, changes: Record<string, any>, options: Options): any[];
/**
 * The `page` (or `design`) change that takes a note from one read of the key to another, with null for a field that went
 * away; null when nothing differs. Swap the two for the change that undoes it.
 */
export declare function designDiff<T extends PageChange | DesignChange>(before: T | null | undefined, after: T | null | undefined): T | null;
export {};
