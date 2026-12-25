/** Looks: the changes that put one on. Pure: they return ordinary plan changes, and a page draws nothing until those are applied. */
import type { SlateOperation } from "../operations/contract";
import type { Look, StyleRefs } from "./types";
type Note = {
    options: Record<string, any>;
};
type Slate = {
    nodes: ReadonlyArray<Note>;
};
type Part = keyof StyleRefs;
/** The changes that make a note wear a look: these tokens, or those it already names. A token the look does not have changes nothing. */
export declare function wear(note: Note, look: Pick<Look, "tokens">, tokens?: StyleRefs): Record<string, any>;
export interface Restyle {
    /** The look on the set, then one change per color and font: at most 18, however many notes there are. Empty when nothing changes. */
    operations: SlateOperation[];
    /** What stays as it is: someone gave the note another value by hand, or it is locked. */
    kept: Array<{
        noteId: string;
        part: Part;
        why: "changed" | "locked";
    }>;
}
/**
 * Put a look on a set. Every note on its pages (and each page and the set itself) that wears a token takes the new value,
 * unless what it has is not what the old look gave it: then a person chose it, and it stays.
 */
export declare function restyle(slate: Slate, setId: string, look: Omit<Look, "v">): Restyle;
export {};
