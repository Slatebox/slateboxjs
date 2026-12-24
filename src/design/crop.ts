/**
 * A picture inside a frame of any shape: which part of it the frame shows (options.imageCrop), where the whole of it lies
 * for that, and how a person moves, zooms, turns and flips it. Pure, so a server and an agent work out the same part.
 *
 * A crop is stored in fractions of the picture. Everything here works in the picture's own pixels, where the frame is a
 * rectangle that may be turned: it always stays wholly inside the picture, so no empty corner ever shows.
 */
import type { ImageCrop } from "./types";

export interface Size { width: number; height: number }
export interface Point { x: number; y: number }

/** The part a frame shows, in the picture's pixels: its middle, its width (the height follows the frame) and its turn. */
export interface View { x: number; y: number; width: number; rotate: number; flipX: boolean; flipY: boolean }

/** A part may be shown this much larger than the picture's own cover of the frame. */
export const MOST_ZOOM = 20;

const usable = (size: Size): Size => ({ width: size.width > 0 ? size.width : 1, height: size.height > 0 ? size.height : 1 });
const ratio = (size: Size) => usable(size).width / usable(size).height;
const within = (n: number, low: number, high: number) => (low > high ? (low + high) / 2 : Math.min(high, Math.max(low, n)));
/** Degrees from -180 to 180. */
export const turn = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;

/** The half width and height of the frame, turned, for a part one pixel wide; never less than the part unturned, which is what is stored. */
function reach(frame: Size, rotate: number): Point {
  const angle = (rotate * Math.PI) / 180, cos = Math.abs(Math.cos(angle)), sin = Math.abs(Math.sin(angle)), tall = 1 / ratio(frame);
  return { x: Math.max(1, cos + tall * sin) / 2, y: Math.max(tall, sin + tall * cos) / 2 };
}

/** The view moved, and made smaller only if it must be, so the whole frame lies inside the picture. */
export function hold(view: View, picture: Size, frame: Size): View {
  const { width, height } = usable(picture), half = reach(frame, view.rotate);
  const most = Math.min(width / (2 * half.x), height / (2 * half.y));
  const cover = Math.min(width, height * ratio(frame));
  // (nor less than a note may store: a thousandth of a side)
  const w = within(view.width, Math.min(most, Math.max(cover / MOST_ZOOM, width / 1000, (height / 1000) * ratio(frame))), most);
  return { ...view, width: w, x: within(view.x, half.x * w, width - half.x * w), y: within(view.y, half.y * w, height - half.y * w) };
}

/** The most of the picture that fills the frame, from its middle. */
export function coverView(picture: Size, frame: Size): View {
  const { width, height } = usable(picture);
  return { x: width / 2, y: height / 2, width: Math.min(width, height * ratio(frame)), rotate: 0, flipX: false, flipY: false };
}

/**
 * The view a stored crop gives in this frame. A crop is written in its frame's proportions; when the frame has others now
 * (it was resized, by a program that knows nothing of crops), the same middle and as much of the picture is shown, never
 * stretched.
 */
export function viewOf(crop: ImageCrop, picture: Size, frame: Size): View {
  const { width, height } = usable(picture), w = crop.w * width, h = crop.h * height;
  return hold({ x: (crop.x + crop.w / 2) * width, y: (crop.y + crop.h / 2) * height, width: Math.sqrt(w * h * ratio(frame)), rotate: crop.rotate ?? 0, flipX: Boolean(crop.flipX), flipY: Boolean(crop.flipY) }, picture, frame);
}

const fraction = (n: number) => Math.round(n * 1e6) / 1e6;

/** What is stored for a view: fractions of the picture, inside it to the last digit. */
export function cropOf(view: View, picture: Size, frame: Size): ImageCrop {
  const { width, height } = usable(picture), rotate = Math.round(turn(view.rotate) * 100) / 100;
  const w = Math.min(1, Math.max(0.001, fraction(view.width / width))), h = Math.min(1, Math.max(0.001, fraction(view.width / ratio(frame) / height)));
  return {
    x: fraction(within(view.x / width - w / 2, 0, 1 - w)), y: fraction(within(view.y / height - h / 2, 0, 1 - h)), w, h,
    ...(rotate && { rotate }), ...(view.flipX && { flipX: true }), ...(view.flipY && { flipY: true }),
  };
}

/** The crop a new picture takes in a frame: it fills the frame from its middle. */
export const coverCrop = (picture: Size, frame: Size): ImageCrop => cropOf(coverView(picture, frame), picture, frame);

/** Whether a crop still has its frame's proportions, to half a percent. */
export const fits = (crop: ImageCrop, picture: Size, frame: Size) => Math.abs((crop.w * usable(picture).width) / (crop.h * usable(picture).height) / ratio(frame) - 1) < 0.005;

/** The crop as this frame shows it: itself while it has the frame's proportions, else the part nearest to it that has. */
export const cropIn = (crop: ImageCrop, picture: Size, frame: Size): ImageCrop => (fits(crop, picture, frame) ? crop : cropOf(viewOf(crop, picture, frame), picture, frame));

/** Where the whole picture lies for a frame to show the crop, in the frame's own units, and how it is turned and flipped there. */
export function placeOf(crop: ImageCrop, frame: Size): { x: number; y: number; width: number; height: number; transform: string } {
  const width = frame.width / crop.w, height = frame.height / crop.h, cx = frame.width / 2, cy = frame.height / 2;
  const turned = crop.rotate || crop.flipX || crop.flipY;
  return {
    x: -crop.x * width, y: -crop.y * height, width, height,
    transform: turned ? `translate(${cx} ${cy}) rotate(${crop.rotate ?? 0}) scale(${crop.flipX ? -1 : 1} ${crop.flipY ? -1 : 1}) translate(${-cx} ${-cy})` : "",
  };
}

// ─── A hand on the picture. Distances are in the frame's units, from its middle. ───

/** A distance on the screen as a distance in the picture: turned back, flipped back, and in its pixels. */
function inPicture(view: View, frame: Size, by: Point): Point {
  const angle = (-view.rotate * Math.PI) / 180, scale = view.width / usable(frame).width;
  const x = by.x * Math.cos(angle) - by.y * Math.sin(angle), y = by.x * Math.sin(angle) + by.y * Math.cos(angle);
  return { x: x * scale * (view.flipX ? -1 : 1), y: y * scale * (view.flipY ? -1 : 1) };
}

/** The picture dragged by a distance: it follows the pointer. */
export function moveBy(view: View, picture: Size, frame: Size, by: Point): View {
  const { x, y } = inPicture(view, frame, by);
  return hold({ ...view, x: view.x - x, y: view.y - y }, picture, frame);
}

/** The picture made `times` as large, with what is at `at` staying there. */
export function zoomBy(view: View, picture: Size, frame: Size, times: number, at: Point = { x: 0, y: 0 }): View {
  const width = hold({ ...view, width: view.width / times }, picture, frame).width;
  const was = inPicture(view, frame, at), is = inPicture({ ...view, width }, frame, at);
  return hold({ ...view, width, x: view.x + was.x - is.x, y: view.y + was.y - is.y }, picture, frame);
}

/** The picture turned to an angle about the middle of the frame. It grows only as much as the frame's corners need. */
export const turnTo = (view: View, picture: Size, frame: Size, rotate: number): View => hold({ ...view, rotate: turn(rotate) }, picture, frame);

/** The picture as a mirror shows it, across or down, whatever its turn. */
export const flip = (view: View, across: boolean): View => ({ ...view, rotate: turn(-view.rotate), ...(across ? { flipX: !view.flipX } : { flipY: !view.flipY }) });
