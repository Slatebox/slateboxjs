/**
 * What goes along with a page, and where notes lie. Pure: no DOM, the same rules on the canvas and where a plan is applied.
 *
 * `pageId` says which page a note is on, never where it lies. A page that moves, is copied or is deleted takes the notes
 * that name it, locked ones too: a lock holds a note still on its page. Which page a dropped note joins is pages.ts, which
 * only a canvas asks.
 */
import { field } from "./fields";
import type { PageSize } from "./types";
export { field };
export { fromUnits, keepIn, tidy, toUnits, UNITS_PER } from "./size";
export { pageFromBox } from "../operations/keys/page";
/**
 * The size of a note that is a page, or undefined for one that is not: also for one whose `page` cannot be read, since a
 * file or an agent may hold anything there. The record is always written whole, so each is looked at once.
 */
export declare const pageIn: ({ page }: Options) => PageSize | undefined;
export type Point = readonly [number, number];
type Options = Record<string, any>;
type Note = {
    options: Options;
};
export interface Frame {
    x: number;
    y: number;
    width: number;
    height: number;
    angle: number;
}
/** A note's box as it is drawn: its place before it is turned, its size, and its turn about its middle. */
export declare const frameOf: (options: Options) => Frame;
/** A point of the slate in the frame's own space: from its top left corner, before it is turned. */
export declare const into: (frame: Frame, [x, y]: Point) => Point;
/** And back. */
export declare const outOf: (frame: Frame, point: Point) => Point;
/** The four corners on the slate, of the box grown by `by` on every side. */
export declare const cornersOf: (frame: Frame, by?: number) => Point[];
export declare const boundsOf: (points: readonly Point[]) => {
    l: number;
    t: number;
    r: number;
    b: number;
};
/** These notes, and the ones on the pages among them, in the order they are stacked in. */
export declare function withParts<T extends Note>(chosen: readonly T[], notes: readonly T[]): T[];
/**
 * What goes along when pages move: call it before they do, and what it returns once they have. That gives each note on
 * them with the place it now belongs in.
 */
export declare function followers<T extends Note>(notes: readonly T[]): () => Array<{
    note: T;
    x: number;
    y: number;
}>;
/**
 * How far from these notes their copies go when pages are among them: beside them, clear of every other page. Nothing
 * for notes with no page.
 */
export declare function beside(sources: readonly Options[], notes: readonly Note[]): {
    x: number;
    y: number;
} | undefined;
/**
 * Copies made with their pages (`copied` knows those): where the notes they are from were a group, they are one of their
 * own, which `name` gives its id. Call what this returns with each copy, while it still says which page it is from.
 */
export declare function regroup(copied: {
    has(id: string): boolean;
}, name: (options: Options) => string): (options: Options) => Options;
/** Copies made together: each is on the copy of its page, and each page in the copy of its set, where those were copied too. */
export declare function rejoin(options: Options, copyOf: Map<string, string>): void;
/** What a note made from another by its connection handles takes: not which page, set or part the other one is. */
export declare function withoutOwn<T extends Options>(options: T): T;
/** "Cover", or "Page" with no name; and "1080 × 1350 px". */
export declare const labelWords: (options: Options) => [name: string, size: string];
/** Whether white reads better than black on a slate's background; one that says no plain color is light. */
export declare function isDark(color: unknown): boolean;
/** The new places of the notes that came along with their pages, from before to after: the ones on a page that are not in `but`. */
export declare function moves(before: readonly Note[], after: readonly Note[], but: readonly string[]): Array<{
    id: string;
    x: number;
    y: number;
}>;
