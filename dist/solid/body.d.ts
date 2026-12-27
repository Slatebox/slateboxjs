/** The words for a body that stands in 3D, and how a drawing of one is known. No imports: the view, the rules and a talk all read them here. */
/** Every body word of `solidForm`. */
export declare const BODIES: readonly ["slab", "dome", "ball", "gem", "drum", "cylinder", "box", "puff", "paper", "panel", "relief"];
/**
 * Those a note stands as in the working view and in files, too; the others are for a talk. slab is the flat outline. "drum"
 * is one of the others: it was stored for a talk while files said they keep the flat outline, so they still do.
 */
export type BodyKind = "cylinder" | "box";
export declare const isBody: (word: unknown) => word is BodyKind;
/** The body a form names. */
export declare const bodyWord: (form: unknown) => string | undefined;
/** A form with another body; what it is made of stays. */
export declare const withBody: (kind: BodyKind | "slab", form: unknown) => string;
/**
 * Whether something inside an outline is the lid of a cylinder: an oval along the whole of its upper edge. All are shares
 * of the outline's box, counted from its top left; `filled`: how much of its own box it fills.
 */
export declare const isLid: (left: number, top: number, right: number, bottom: number, filled: number) => boolean;
/** What a note is made of, where that is not plain ("matte" is plain). The 3D view, a presentation, GLB and USDZ show it; no other file can hold it. */
export declare const SURFACES: readonly ["glossy", "glass", "metal", "glow"];
export type SurfaceKind = (typeof SURFACES)[number];
/** The surface a form names. */
export declare const surfaceOf: (form: unknown) => SurfaceKind | undefined;
