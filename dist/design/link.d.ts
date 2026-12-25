/**
 * What every page loads of the design part: the names of its fields, and the way to the rest (index.ts), a chunk of its
 * own that a slate with no page never fetches. A server has it from the start (operations/index.ts).
 */
type Design = Omit<typeof import("./index"), "UNITS_PER" | "NOTE_UNITS">;
/** The design part when it is here. */
export declare const designNow: () => Design | undefined;
export declare const installDesign: (part: Omit<Design, "loadContent">) => Design;
export declare const loadDesign: () => Promise<Design>;
/** The pictures and words of a design (content.ts) when they are here; loadContent fetches them, with the design part. */
export declare const contentNow: () => typeof import("./content") | undefined;
export declare const loadContent: () => Promise<typeof import("./content")>;
/** Fetch what draws pages and answers for them on the canvas (slate.pages). A host may fetch it sooner. */
export declare const loadPages: () => Promise<typeof import("./view")>;
/**
 * Fetch the design part for a note that is a page, a set or on a page, or whose picture or words a design lays out, and
 * draw it as one; `changed`: one that may just have stopped being one.
 */
export declare const meetNote: (node: any, changed?: boolean) => Promise<void | [any, void]> | undefined;
/** The new places of the notes an operation took along with their pages, but for the ones it names. */
export declare const movedAlong: (before: {
    nodes: any[];
}, after: {
    nodes: any[];
}, but: readonly string[]) => {
    id: string;
    x: number;
    y: number;
}[];
/** Lay out the words and crops a plan left to be, once it is drawn: of the notes there are now, not of the ones an undo may put in their place. */
export declare const settlePlan: (slate: any, packages: any[]) => void;
/**
 * The fields a package gives a note (null removes one). They are stored at once, so a save meanwhile holds them; one its
 * field cannot hold goes back to what was there, when the design part is here to say so (fields.ts checkFields).
 */
export declare function takeFields(node: any, sent: Record<string, any>): void;
export {};
