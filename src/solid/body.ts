/** The words for a body that stands in 3D, and how a drawing of one is known. No imports: the view, the rules and a talk all read them here. */

/** Every body word of `solidForm`. */
export const BODIES = ["slab", "dome", "ball", "gem", "drum", "cylinder", "box", "puff", "paper", "panel", "relief"] as const;
/**
 * Those a note stands as in the working view and in files, too; the others are for a talk. slab is the flat outline. "drum"
 * is one of the others: it was stored for a talk while files said they keep the flat outline, so they still do.
 */
export type BodyKind = "cylinder" | "box";
export const isBody = (word: unknown): word is BodyKind => word === "cylinder" || word === "box";

const wordsOf = (form: unknown) => String(form ?? "").split(" "), body = (word: string) => (BODIES as readonly string[]).includes(word);
/** The body a form names. */
export const bodyWord = (form: unknown): string | undefined => wordsOf(form).find(body);
/** A form with another body; what it is made of stays. */
export const withBody = (kind: BodyKind | "slab", form: unknown): string => [kind, ...wordsOf(form).filter((word) => word && !body(word))].join(" ");

/**
 * Whether something inside an outline is the lid of a cylinder: an oval along the whole of its upper edge. All are shares
 * of the outline's box, counted from its top left; `filled`: how much of its own box it fills.
 */
export const isLid = (left: number, top: number, right: number, bottom: number, filled: number): boolean =>
  Math.abs(left) < 0.02 && Math.abs(right - 1) < 0.02 && Math.abs(top) < 0.04 && bottom - top < 0.6 && Math.abs(filled - Math.PI / 4) < 0.03;
/** What a note is made of, where that is not plain ("matte" is plain). The 3D view, a presentation, GLB and USDZ show it; no other file can hold it. */
export const SURFACES = ["glossy", "glass", "metal", "glow"] as const;
export type SurfaceKind = (typeof SURFACES)[number];
/** The surface a form names. */
export const surfaceOf = (form: unknown): SurfaceKind | undefined => SURFACES.find((word) => wordsOf(form).includes(word));
