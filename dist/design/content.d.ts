import { type Size } from "./crop";
import type { ImageCrop, MeasureWords } from "./types";
import type { CropSession } from "./cropTool";
export * from "./crop";
export { layWords, linesOf, smallestWords, wordArea } from "./fit";
export type { LaidWords, DrawnLine, WordArea } from "./fit";
export { wordsChange, laysWords } from "./textSet";
export type { CropSession } from "./cropTool";
type Options = Record<string, any>;
/** How wide a line is as the canvas draws it (check.ts and layWords take it as `measure`). */
export declare const measureWords: MeasureWords;
/** Whether a note's words can be measured in its own font: it is on this machine, or it has loaded. */
export declare function fontReady(options: Options): boolean;
/** Draw a note's words from their stored layout while it is true of them, else laid out here (nothing is written). Node.centerText calls it last. */
export declare function drawWords(node: any): void;
/** The box a person types in, with the words as large and as far apart as they are drawn, and fitted again as they type. */
export declare function matchEditor(node: any, box: HTMLElement): void;
/** The packages a person's own change sends, with what it left to be written (Collab.send): one step for them, for the room and for a save. */
export declare function withContent(slate: any, packages: any[]): any[];
/**
 * Lay out the words and crops a plan left to be, once it is drawn (core/SlateOperations.ts): of the notes its packages
 * name. `notes` are the ones there were then, not the ones an undo may have put in their place.
 */
export declare function settleNotes(slate: any, packages: any[], notes: any[]): void;
export declare const frameOf: (options: Options) => Size;
/** The picture's own size: as it loaded, or as the note says until it has. */
export declare function pictureSize(node: any): Size;
/** Draw a crop without storing it (the crop tool); undefined goes back to the stored one. */
export declare function preview(node: any, crop?: ImageCrop): void;
/** Lay a picture in its pattern's box as its crop says (Images.fit, after it has laid it out whole). */
export declare function drawPicture(node: any, image: any, box: [number, number]): void;
/** Draw a note again after its design `changed`, or for the first time as a design's (link.ts); an ordinary note is drawn already. */
export declare function redraw(node: any, changed?: boolean): void;
export declare const mayEdit: (node: any) => boolean;
/** The crop in progress on a slate, for the host's own controls. events.onPictureCrop(session | null) says when it changes. */
export declare const cropSession: (slate: any) => CropSession | null;
/** Open the crop of a picture note. False when there is none to open here. */
export declare function openCrop(node: any): boolean;
/** A double-click or Enter on a picture of a design opens its crop (Node.handleDoubleClickEdit, Keyboard); words over a picture are edited as ever. */
export declare const opensCrop: (node: any) => boolean;
/** Change a note as this person's own step: drawn here, sent to the room and to a save, one undo. */
export declare function write(node: any, packages: any[]): void;
export declare const writeCrop: (node: any, crop: ImageCrop) => void;
/** The topmost picture frame, filled or empty, under a place on the screen: where a picture let go there belongs. Words laid over a picture are looked through; a filled shape is not. */
export declare function pictureFrameAt(slate: any, client: {
    x: number;
    y: number;
}): any | null;
/** Put another picture in a frame. The frame, its shape and its place in the order stay; the picture fills it from its middle. */
export declare function swapPicture(slate: any, id: string, picture: {
    url: string;
    width: number;
    height: number;
    alt?: string;
}): boolean;
