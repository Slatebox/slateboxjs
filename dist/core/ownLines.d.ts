/**
 * ownLines.ts: how tall the words of a note that carries its own line height (options.lineHeight) are, fetched once
 * such a note is drawn (noteSettle.ts), so no first load carries it. Node.fitHeightToText grows a note to them and
 * fitTextToNode shrinks words that need more than the note: as it loads, this wraps both so that, for such a note, they
 * read its text's box as that tall. Every other note is measured by its text's box, as before.
 *
 * Its lines as that line height sets them (the last one lineHeight x size high, as CSS sets
 * a line, where the text's box gives it its face's full ascent and descent), and never less than where the ink of its
 * letters reaches for its alignment (a descender or an accent reaches past a tight line), with 2 of room; never more
 * than the text's box and 14. Infinity, so it measures by its text's box as ever: a line height out of
 * range, a text inset, words shrunk to fit a long one, or letters' ink that cannot be measured (no canvas metrics:
 * NaN, which the wrapper below reads as Infinity).
 */
import { Node } from "./Node";
export declare function wordsNeed(node: Node): number;
/**
 * Fit the notes drawn before this code came, from the height each was drawn from: they grew by their text's box then
 * (`_fitted`: what that gave, and gave again in its web font), and are measured as above now. A note sized by anyone since
 * keeps that size. Together, a slate's notes at a time: the change is nobody's step, so the undo records are given the
 * new height.
 */
export declare function fitOwnLines(node: Node, from?: number): Promise<void>;
