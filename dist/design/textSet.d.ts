import { type WordArea } from "./fit";
import type { MeasureWords, TextSet } from "./types";
type Options = Record<string, any>;
/** Whether the design part lays out a note's words: it is on a page, or says how its words fit. */
export declare const laysWords: (options: Options) => boolean;
/** The options an edit left to be written with it, or null when what is stored is still true (null in it takes the option off). */
export declare function wordsChange(options: Options, measure: MeasureWords, smallest?: number, area?: WordArea): {
    textSet: TextSet | null;
    height?: number;
} | null;
export {};
