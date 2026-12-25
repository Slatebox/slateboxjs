/**
 * Which page a note is on, on a canvas. No DOM. `pageId` is the truth, never where a note lies: a person's drop changes it
 * (homesOf), and what goes along with a page is what names it (along.ts).
 */
import type { Point } from "./along";
type Options = Record<string, any>;
type Note = {
    options: Options;
};
/** The page a note is on, when it is there. One whose page is gone is an ordinary note. */
export declare function pageOf<T extends Note>({ pageId }: Options, notes: readonly T[]): T | undefined;
/** The page this note lies on, by its middle (or the middle of what it is grouped with): the one on top, where two overlap. */
export declare function pageUnder(options: Options, notes: readonly Note[], middle?: Point): string | undefined;
/**
 * Where notes that a person has just put down belong: the page for each one that is now on another, or undefined for one
 * that is on none any more. Notes that came with their page stay on it, and notes grouped together go together.
 */
export declare function homesOf(moved: readonly Note[], notes: readonly Note[]): Map<string, string | undefined>;
export {};
