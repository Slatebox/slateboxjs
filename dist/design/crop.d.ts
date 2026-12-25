/**
 * A picture inside a frame of any shape: which part of it the frame shows (options.imageCrop), where the whole of it lies
 * for that, and how a person moves, zooms, turns and flips it. Pure, so a server and an agent work out the same part.
 *
 * A crop is stored in fractions of the picture. Everything here works in the picture's own pixels, where the frame is a
 * rectangle that may be turned: it always stays wholly inside the picture, so no empty corner ever shows.
 */
import type { ImageCrop } from "./types";
export interface Size {
    width: number;
    height: number;
}
export interface Point {
    x: number;
    y: number;
}
/** The part a frame shows, in the picture's pixels: its middle, its width (the height follows the frame) and its turn. */
export interface View {
    x: number;
    y: number;
    width: number;
    rotate: number;
    flipX: boolean;
    flipY: boolean;
}
/** A part may be shown this much larger than the picture's own cover of the frame. */
export declare const MOST_ZOOM = 20;
/** Degrees from -180 to 180. */
export declare const turn: (degrees: number) => number;
/** The view moved, and made smaller only if it must be, so the whole frame lies inside the picture. */
export declare function hold(view: View, picture: Size, frame: Size): View;
/** The most of the picture that fills the frame, from its middle. */
export declare function coverView(picture: Size, frame: Size): View;
/**
 * The view a stored crop gives in this frame. A crop is written in its frame's proportions; when the frame has others now
 * (it was resized, by a program that knows nothing of crops), the same middle and as much of the picture is shown, never
 * stretched.
 */
export declare function viewOf(crop: ImageCrop, picture: Size, frame: Size): View;
/** What is stored for a view: fractions of the picture, inside it to the last digit. */
export declare function cropOf(view: View, picture: Size, frame: Size): ImageCrop;
/** The crop a new picture takes in a frame: it fills the frame from its middle. */
export declare const coverCrop: (picture: Size, frame: Size) => ImageCrop;
/** Whether a crop still has its frame's proportions, to half a percent. */
export declare const fits: (crop: ImageCrop, picture: Size, frame: Size) => boolean;
/** The crop as this frame shows it: itself while it has the frame's proportions, else the part nearest to it that has. */
export declare const cropIn: (crop: ImageCrop, picture: Size, frame: Size) => ImageCrop;
/** Where the whole picture lies for a frame to show the crop, in the frame's own units, and how it is turned and flipped there. */
export declare function placeOf(crop: ImageCrop, frame: Size): {
    x: number;
    y: number;
    width: number;
    height: number;
    transform: string;
};
/** The picture dragged by a distance: it follows the pointer. */
export declare function moveBy(view: View, picture: Size, frame: Size, by: Point): View;
/** The picture made `times` as large, with what is at `at` staying there. */
export declare function zoomBy(view: View, picture: Size, frame: Size, times: number, at?: Point): View;
/** The picture turned to an angle about the middle of the frame. It grows only as much as the frame's corners need. */
export declare const turnTo: (view: View, picture: Size, frame: Size, rotate: number) => View;
/** The picture as a mirror shows it, across or down, whatever its turn. */
export declare const flip: (view: View, across: boolean) => View;
