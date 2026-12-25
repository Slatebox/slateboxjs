import type { StoredNode } from "../types";
export interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
}
export interface WordLine {
    text: string;
    x: number;
    y: number;
    font: string;
    color: string;
    spacing: number;
}
export interface Words {
    /** Where the words are, in the note's own box (from its top left, y down). */
    box: Box;
    lines: WordLine[];
    align: CanvasTextAlign;
    opacity: number;
}
export interface NoteLook extends Box {
    id: string;
    /** Degrees clockwise, as on the slate. */
    angle: number;
    text: string;
    fill: string;
    ink: string;
    border: {
        color: string;
        opacity: number;
        inside: number;
        outside: number;
    } | null;
    /** The fill is more than one color: a gradient or a picture. */
    rich: boolean;
    options: Record<string, any>;
    /** Its box has been made as high as its words. */
    grown?: boolean;
}
/** The outline a note stores, read as the solids have it (profile.ts): what is there may be anything, and nothing of it throws. */
export declare const shapeOf: (o: Record<string, any>) => import("../..").ShapeDefinition | undefined;
export declare function readNote(node: StoredNode): NoteLook;
/** Node.isCustomShape's test. */
export declare const isCustom: (o: Record<string, any>) => boolean;
type Pen = Pick<CanvasRenderingContext2D, "measureText"> & {
    font: string;
};
/** A note's words, laid out as the canvas lays them out; null when it has none to show. `within`: in this place of its box, not the one its shape leaves. */
export declare function layWords(note: NoteLook, pen: Pen | null, within?: Box): Words | null;
export declare function drawWords(pen: CanvasRenderingContext2D, words: Words): void;
/** The note's outline in its own box, for a note that is drawn flat. */
export declare function outlineOf(note: NoteLook): Path2D;
export {};
