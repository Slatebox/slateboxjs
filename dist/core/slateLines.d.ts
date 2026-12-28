type Pt = [number, number];
export interface LineBox {
    x: number;
    y: number;
    width: number;
    height: number;
}
/** A note as the lines read it. */
export interface LineNote extends LineBox {
    id: string;
    groupId?: string;
    /** Turned this many degrees about its middle. */
    rotate: number;
    /** Left out of the obstacles (a comment, a hidden note). */
    ignored: boolean;
    /** The outline the canvas draws it with (its path's edge points, in the path's own space), or null for a plain box. */
    outline: Pt[][] | null;
    /** The outline's own box (what the canvas's nested <svg> maps onto the note's box). */
    outlineBox: LineBox | null;
    /** The path data the canvas draws the outline with, which its lines' edge points come from. */
    outlinePath?: string | null;
    /** A circle keeps its aspect (the canvas's preserveAspectRatio meet). */
    keepAspect: boolean;
    /** Its words when they sit at its top (a frame's title), which the router measures and lines go around. */
    words?: {
        text: string;
        fontSize?: unknown;
        lineHeight?: unknown;
        textXAlign?: unknown;
        textYAlign: "top";
    };
}
/** One line, drawn. Points are in canvas units. */
export interface SlateLine {
    id: string;
    from: string;
    to: string;
    type: "curved" | "orthogonal" | "straight";
    /** The path data, exactly as the canvas draws it (stopped at each arrowhead's base). */
    d: string;
    /** The path's commands ([["M", x, y], ["L", x, y] | ["C", …] | ["Q", …]]). */
    commands: Array<[string, ...number[]]>;
    /** Each arrowhead: its tip (on the note's edge), its length and the direction it points (radians). */
    arrowStart: {
        tip: Pt;
        size: number;
        angle: number;
    } | null;
    arrowEnd: {
        tip: Pt;
        size: number;
        angle: number;
    } | null;
    /** The line's width, and its label with the point it is centred on (the canvas's Arial chip). */
    width: number;
    label: string | null;
    labelAt: Pt | null;
    /** The label's size in px, as the canvas draws it: the line's labelFontSize (8 to 72) or 13. */
    labelSize: number;
}
export interface SlateLineLayout {
    /** The notes painted under the lines (the frames at the back), in paint order. Every other note paints over them. */
    under: string[];
    lines: SlateLine[];
}
/** A line's label size in px: the canvas's rule (vendor svg.connectable labelFontSizeOf), its labelFontSize (8 to 72) or 13. */
export declare const labelFontSizeOf: (size: unknown) => number;
export declare const lineTypeOf: (association: any) => SlateLine["type"];
/** The notes of a stored slate (or of a canvas's options), in the order the canvas paints them. */
export declare function lineNotesOf(slate: any): LineNote[];
/** Every line a stored slate holds (each note's associations, each once). One that doesn't name the note it starts at starts at the note that holds it, as the canvas reads it. */
export declare function associationsOf(slate: any): any[];
/** A note's box on the canvas (turned: the box around its turned corners). */
export declare function turnedBox(n: LineNote): LineBox;
/**
 * Where a line from the note's middle toward `target` meets the note's edge (utils/geometry.js
 * getClosestPointOnEdge): on its drawn outline, else on its box.
 */
export declare function edgeToward(n: LineNote, target: Pt): Pt;
export declare const pathData: (commands: Array<[string, ...number[]]>) => string;
/** The notes painted under the lines (lineLayer.ts firstNoteOverLines), given the notes in paint order. */
export declare function notesUnderLines(notes: LineNote[], linked: Set<string>): string[];
/**
 * The lines of a stored slate, as the canvas draws them, and the notes painted under them. `slate` is a
 * slate's JSON (or anything with `nodes`: [{ options, relationships: { associations } }]); `only`: draw
 * just these lines (association ids, or "parent->child").
 */
export declare function slateLineLayout(slate: any, { only }?: {
    only?: Iterable<string>;
}): SlateLineLayout;
export {};
