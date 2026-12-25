/** The words for a body that stands in 3D, and how a drawing of one is known. No imports: the view, the rules and a talk all read them here. */

/** Every body word of `solidForm`. */
export const BODIES = ["slab", "dome", "ball", "gem", "drum", "box", "puff", "paper", "panel", "relief"] as const;
/** Those a note stands as in the working view and in files, too; the others are for a talk. slab is the flat outline. */
export type BodyKind = "drum" | "box";

const words = new RegExp(`\\b(${BODIES.join("|")})\\b ?`, "g"), textOf = (form: unknown) => String(form ?? "");
/** The body a form names. */
export const bodyWord = (form: unknown): string | undefined => textOf(form).match(words)?.[0].trim();
/** A form with another body; what it is made of stays. */
export const withBody = (kind: BodyKind, form: unknown): string => `${kind} ${textOf(form).replace(words, "")}`.trim();

/**
 * Whether something inside an outline is the lid of a cylinder: an oval along the whole of its upper edge. All are shares
 * of the outline's box, counted from its top left; `filled`: how much of its own box it fills.
 */
export const isLid = (left: number, top: number, right: number, bottom: number, filled: number): boolean =>
  Math.abs(left) < 0.02 && Math.abs(right - 1) < 0.02 && Math.abs(top) < 0.04 && bottom - top < 0.6 && Math.abs(filled - Math.PI / 4) < 0.03;
