/**
 * Photo notes: a picture someone took or chose on their phone, drawn as the
 * whole note. This module is the one place a photo value is read: which
 * addresses a photo may live at, its size, and how the note stores it. It has
 * no DOM, so the app server, the live canvas and the agent package read a photo
 * the same way.
 *
 * Nothing here reaches the network. The app server cleans the picture (turns
 * it upright, shrinks it, drops its location data) and stores it in the app's
 * own file store before a plan names it.
 */

import { cleanText, dimension, fieldsProblem } from "./read-fields";

export const PHOTO_LIMITS = Object.freeze({ urlLength: 2000, dimension: 10000, altLength: 300 });

/** The longer side of a new photo note; the other side keeps the photo's proportions. */
export const PHOTO_NOTE_LONG_SIDE = 320;

/** What a photo note stores (options.photo). The picture itself is options.image. */
export interface PhotoValue {
  /** An https address, or the app's own stored copy (/files/... or /sbimages/...). */
  url: string;
  width: number;
  height: number;
  /** Words that say what the photo shows, for a screen reader. */
  alt?: string;
}

// An https address (the server checks it is one it stored), or a path in the app's own file store:
// never another path on the app, which every viewer's browser would request with its cookies.
const PHOTO_URL = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i;

const side = (value: unknown): number | undefined => ((value as number) >= 1 ? dimension(value) : undefined);

/**
 * A photo value as an operation sends it ({url, width, height, alt?}), read into
 * what a note stores, or a sentence saying why it cannot be.
 */
export function readPhotoValue(input: any): { ok: true; photo: PhotoValue } | { ok: false; message: string } {
  const problem = fieldsProblem(input, "the photo's url, width and height", ["url", "width", "height", "alt"]);
  if (problem) return { ok: false, message: problem };
  if (typeof input.url !== "string" || input.url.length > PHOTO_LIMITS.urlLength || !PHOTO_URL.test(input.url))
    return { ok: false, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const width = side(input.width);
  const height = side(input.height);
  if (!width || !height) return { ok: false, message: `width and height must be numbers from 1 to ${PHOTO_LIMITS.dimension}.` };
  if (input.alt !== undefined && (typeof input.alt !== "string" || input.alt.length > PHOTO_LIMITS.altLength))
    return { ok: false, message: `alt must be text of at most ${PHOTO_LIMITS.altLength} characters.` };
  const alt = cleanText(input.alt, PHOTO_LIMITS.altLength);
  return { ok: true, photo: { url: input.url, width, height, ...(alt ? { alt } : {}) } };
}

/** The size a new photo note is drawn at: 320 on the longer side, the photo's proportions kept (at least 20 on each). */
export function photoNoteSize(width: number, height: number): { width: number; height: number } {
  const w = side(width) ?? 1;
  const h = side(height) ?? 1;
  const scale = PHOTO_NOTE_LONG_SIDE / Math.max(w, h);
  return { width: Math.max(20, Math.round(w * scale)), height: Math.max(20, Math.round(h * scale)) };
}

/** The stored note options a photo sets: the picture fills the note, with no text. */
export function storePhoto(options: Record<string, any>, photo: PhotoValue): void {
  changePhoto(options, photo);
  options.text = "";
  options.shape = options.vectorPath = options.shapeHint = "rectangle";
  options.showTextTab = false;
}

/**
 * Another picture on a note that is there already (update_nodes changes.photo), or nothing to take it off. The note's
 * place, size, shape, words and lines stay; the part of the old picture that was shown (imageCrop) goes with it. The
 * same address again only changes the words that say what the photo shows.
 */
export function changePhoto(options: Record<string, any>, photo?: PhotoValue): void {
  if (options.image !== photo?.url) delete options.imageCrop;
  if (photo) {
    options.photo = { ...photo };
    options.image = photo.url;
    options.imageOrigWidth = photo.width;
    options.imageOrigHeight = photo.height;
    options.imageFit ??= "cover";
  } else {
    delete options.photo;
    delete options.image;
  }
}

/** How a photo note reads back to an agent: the picture, its size and its words. */
export function readPhoto(options: Record<string, any>): PhotoValue | null {
  const photo = options?.photo;
  const width = side(photo?.width);
  const height = side(photo?.height);
  if (!width || !height || !options.image || typeof options.image !== "string") return null;
  return { url: options.image, width, height, ...(typeof photo.alt === "string" && photo.alt ? { alt: photo.alt } : {}) };
}
