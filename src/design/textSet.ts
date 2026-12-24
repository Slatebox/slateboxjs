/**
 * What is written with an edit to a note's words: where they broke and the size they were drawn at (options.textSet), so
 * they break in the same places after a reload, on another machine and in an export. The editor writes it in the same step
 * as the edit; a server does with fonts of its own. Opening or looking at a slate never writes it.
 */
import { fieldTakes } from "./fields";
import { layWords, wordArea, type WordArea } from "./fit";
import type { MeasureWords, TextSet } from "./types";
import { freshTextSet, wordsKey } from "./wordsKey";

type Options = Record<string, any>;

/** Whether the design part lays out a note's words: it is on a page, or says how its words fit. */
export const laysWords = (options: Options) => Boolean(options.pageId || options.textFit) && !options.svgContent;

/** The options an edit left to be written with it, or null when what is stored is still true (null in it takes the option off). */
export function wordsChange(options: Options, measure: MeasureWords, smallest?: number, area: WordArea = wordArea(options)): { textSet: TextSet | null; height?: number } | null {
  if (!laysWords(options) || freshTextSet(options)) return null;
  const gone = options.textSet === undefined ? null : { textSet: null };
  if (!`${options.text ?? ""}`.trim()) return gone;
  const { size, lines, height } = layWords(options, measure, smallest, area);
  const grown = height && !options.page && !options.set ? { height } : {};
  const textSet = { k: wordsKey({ ...options, ...grown }), size: Math.round(size * 100) / 100, lines };
  // More lines than a note may store: they are measured each time instead.
  return fieldTakes("textSet", textSet) ? { textSet, ...grown } : gone;
}
