import type { MeasureWords, PageSize } from "./types";
type Options = Record<string, any>;
export interface LaidWords {
    /** The size they are drawn at. */
    size: number;
    /** As they are stored in textSet.lines: a line ends with "\n" where the words themselves break. */
    lines: string[];
    /** They do not fit: at this size, or at the smallest they may have. */
    tooLong: boolean;
    /** The height a note that grows with its words needs, when it is more than it has. */
    height?: number;
}
/** The room the canvas keeps around words in their box. */
export declare const ROOM = 14;
/** The smallest size words shrink to on a page, in slate units: 28 on one 1080 wide, 8 points on a printed one. */
export declare const smallestWords: (page: PageSize) => number;
/** The area words are set in, and whether the note is an outline of its own, which never grows. */
export interface WordArea {
    w: number;
    h: number;
    custom: boolean;
}
/** The area words are set in, from the note's own corner (core/Node.ts textArea). */
export declare function wordArea(options: Options): WordArea & {
    x: number;
    y: number;
};
/** Lay a note's words out in its box. `smallest` is the least size words that fit themselves may take, in slate units. */
export declare function layWords(options: Options, measure: MeasureWords, smallest?: number, area?: WordArea): LaidWords;
/** One drawn line: its characters after textTransform, its size and height in slate units, and its paragraph's own color and weight. */
export interface DrawnLine {
    text: string;
    size: number;
    height: number;
    share: number;
    color?: string;
    weight?: any;
}
/** The lines of a layout as they are drawn. */
export declare function linesOf(options: Options, { size, lines }: {
    size: number;
    lines: string[];
}): DrawnLine[];
export {};
