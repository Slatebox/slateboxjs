/** What the readers of a note's content share (media, photo, ink): a value's fields, its text and its sizes. */
/** Why a value is not an object with these fields alone, or "". what: "the photo's url, width and height". */
export declare function fieldsProblem(value: unknown, what: string, allowed: readonly string[]): string;
/** A value as one line of text, at most max long; undefined for anything else. */
export declare const cleanText: (value: unknown, max: number) => string | undefined;
/** A picture's width or height as a whole number; undefined for anything else. */
export declare const dimension: (value: unknown) => number | undefined;
