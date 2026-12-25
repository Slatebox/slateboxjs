/**
 * The key a note's laid-out words are stored under (options.textSet.k): everything that decides where the words break and
 * how large they are drawn. The page, the server and a second machine must all make the same one, so it reads each option
 * the way the canvas does, whether it comes from a live note or a stored one.
 */
import type { TextSet } from "./types";
/** A change to this list or its order makes every stored layout out of date: raise the number in front instead of editing in silence. */
export declare function wordsKey(options: Record<string, any>): string;
/** The note's laid-out words while they are still true of it, or undefined. Lines that are not its own words are never true of it. */
export declare function freshTextSet(options: Record<string, any>): TextSet | undefined;
