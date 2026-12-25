export interface Piece {
    /** The drawing's markup, and the note it stands in. */
    svg: string;
    width: number;
    height: number;
}
export interface Hand {
    /** Drawings read. */
    pieces: number;
    /** The usual outline, in slate units, when most shapes with a fill have one. */
    outline: number | null;
    outlineColor: string | null;
    /** The usual weight of the lines that are drawn as lines. */
    line: number | null;
    caps: "round" | "square";
    /** flat: one color a shape. soft: gradients or blurs do the shading. */
    shading: "flat" | "soft";
    /** Shapes in a drawing, as a rule. */
    shapes: number;
}
/** Read the hand of some drawings that belong together. Null when there is none to read. */
export declare function handOf(pieces: Piece[]): Hand | null;
/**
 * The hand in words, for a drawing whose frame is `frame` units across and lands `width` slate units wide, so a line of 6
 * on the page is asked for as a line of 6 there.
 */
export declare function handText(hand: Hand | null, { frame, width }?: {
    frame?: number;
    width?: number;
}): string;
/** One of the design's drawings to look at, whole and short, its own colors in it: the smallest that is a real drawing. Null when none fits. */
export declare function sampleOf(pieces: Piece[], most?: number): string | null;
