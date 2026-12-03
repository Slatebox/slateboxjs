/**
 * Infographic primitives: the shared types and fixed lists for the infographics engine work
 * (docs/infographics-engine-contract.md). Pure data: no DOM, so the operations entry, the app's
 * server and its tests can all read it.
 *
 * The architect owns this file. Builder X (paint: E1 gradients, E2 elevation, glow, grain) and
 * builder Y (E3 typography, E4 artwork, E5 export) implement behaviour in their own files and
 * change a list or a type here only with a note in the contract's change log.
 */

// ─── E1 paint: note gradients ────────────────────────────────────────

export const NOTE_GRADIENT_TYPES = ["linear", "radial"] as const;
export type NoteGradientType = (typeof NOTE_GRADIENT_TYPES)[number];

export const GRADIENT_LIMITS = Object.freeze({ minStops: 2, maxStops: 8 });

export interface GradientStop {
  /** Where the stop sits along the gradient, 0 to 1. Stops are in ascending offset order. */
  offset: number;
  /** A colour the `color` value spec accepts (#rgb, #rrggbb, #rrggbbaa, rgb(), hsl(), a CSS word). */
  color: string;
  /** Stop opacity, 0 to 1 (default 1). */
  opacity?: number;
}

/**
 * A note's gradient fill (operations key `fillGradient`, stored as options.fillGradient).
 * The note's `backgroundColor` stays a plain colour: it is the solid fallback every reader that
 * expects one colour uses (text contrast, server export, the PPTX writer's flat mode).
 */
export interface NoteGradient {
  type: NoteGradientType;
  /** Linear only: degrees clockwise from "left to right", whole number 0 to 359 (default 90 = top to bottom). */
  angle?: number;
  /** Radial only: the centre in the note's box, each 0 to 1 (default {x: 0.5, y: 0.5}). */
  center?: { x: number; y: number };
  /** Radial only: radius as a share of the box's longer side, 0.05 to 1.5 (default 0.5). */
  radius?: number;
  stops: GradientStop[];
}

// ─── E2 paint: elevation, glow, grain ────────────────────────────────

/** Elevation presets: e0 is flat; e1 to e4 are two-layer feDropShadow filters, softer and wider as they rise. */
export const ELEVATIONS = ["e0", "e1", "e2", "e3", "e4"] as const;
export type Elevation = (typeof ELEVATIONS)[number];

/**
 * The two shadow layers of each preset, in canvas units at zoom 1. Fixed here so the canvas, the
 * portable export, the design-tools flattening and the PPTX writer draw the same shadow.
 * Layer: dx, dy, blur (feDropShadow stdDeviation), opacity of the shadow colour.
 */
export const ELEVATION_LAYERS: Readonly<Record<Elevation, ReadonlyArray<{ dx: number; dy: number; blur: number; opacity: number }>>> = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }],
});

/** A soft coloured glow around a note (operations key `glow`, stored as options.glow). */
export interface NoteGlow {
  color: string;
  /** Blur radius in canvas units, 1 to 60. */
  radius: number;
  /** 0 to 1. */
  opacity: number;
}

/** Paper grain over the slate background (slate background field `grain`). */
export interface BackgroundGrain {
  /** 0 to 0.3: how strongly the noise shows. The bake-off used 0.05 to 0.10. */
  opacity: number;
  /** feTurbulence baseFrequency, 0.2 to 2 (default 0.9). */
  frequency?: number;
  /** Whole number 0 to 9999 (default 1): the same seed gives the same grain everywhere. */
  seed?: number;
}

/** A radial colour glow laid on the slate background (slate background field `glows`, at most 4). */
export interface BackgroundGlow {
  /** Centre in canvas units. */
  x: number;
  y: number;
  /** Radius in canvas units, 20 to 5000. */
  radius: number;
  color: string;
  /** 0 to 1. */
  opacity: number;
}

export const BACKGROUND_GLOWS_MAX = 4;

// ─── E3 typography ───────────────────────────────────────────────────

/** fontWeight: 100 to 900 in steps of 100. Stored legacy "normal" reads as 400 and "bold" as 700. */
export const FONT_WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
export type FontWeight = (typeof FONT_WEIGHTS)[number];

export const FONT_STYLES = ["normal", "italic"] as const;
export type FontStyle = (typeof FONT_STYLES)[number];

/**
 * textTransform changes only how the text is drawn: the stored text is kept exactly as written
 * (the exact-text rule), and reads, summaries and edits see the stored text.
 */
export const TEXT_TRANSFORMS = ["none", "uppercase", "lowercase", "capitalize"] as const;
export type TextTransform = (typeof TEXT_TRANSFORMS)[number];

/** numeric: "tabular" draws figures of equal width (font-variant-numeric: tabular-nums / 'tnum'). */
export const NUMERIC_STYLES = ["proportional", "tabular"] as const;
export type NumericStyle = (typeof NUMERIC_STYLES)[number];

export const TYPE_LIMITS = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3,
});

// ─── E4 artwork ──────────────────────────────────────────────────────

/** How artwork fits its note's box: SVG preserveAspectRatio meet (whole, centred), slice (fills, cropped), none (stretches). */
export const ARTWORK_FITS = ["meet", "slice", "none"] as const;
export type ArtworkFit = (typeof ARTWORK_FITS)[number];

export const ARTWORK_ALIGNS = [
  "xMinYMin", "xMidYMin", "xMaxYMin",
  "xMinYMid", "xMidYMid", "xMaxYMid",
  "xMinYMax", "xMidYMax", "xMaxYMax",
] as const;
export type ArtworkAlign = (typeof ARTWORK_ALIGNS)[number];

export const ARTWORK_LIMITS = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 120000,
  maxElements: 1500,
  /** Filter elements (filter and fe*) one artwork may hold. */
  maxFilterElements: 32,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/,
});

/**
 * Elements the artwork sanitizer keeps. Anything else (script, foreignObject, image, use of an
 * outside file, text, style, a, iframe, animate*, set, feImage) is refused, not stripped silently:
 * the operation fails with a message naming it.
 */
export const ARTWORK_ELEMENTS = Object.freeze([
  "svg", "g", "defs", "title", "desc",
  "path", "rect", "circle", "ellipse", "line", "polyline", "polygon",
  "linearGradient", "radialGradient", "stop", "clipPath", "mask", "pattern",
  "filter", "feGaussianBlur", "feDropShadow", "feOffset", "feFlood", "feComposite",
  "feMerge", "feMergeNode", "feBlend", "feColorMatrix", "feTurbulence",
] as const);

/**
 * Artwork on a note (operations key `artwork`). The sanitized markup is stored as
 * options.svgContent (what the canvas already draws); the rest as options.artwork.
 *
 * Token slots: an element in the markup may carry data-sb-token-fill, data-sb-token-stroke or
 * (on <stop>) data-sb-token-stop naming a token. The renderer paints that attribute's colour from
 * `tokens`, so a theme recolours a scene by sending new tokens and never rewrites the markup.
 */
export interface ArtworkValue {
  /** One <svg> element, sanitized on the way in. Ids inside are rewritten per note on render. */
  svg: string;
  /** Default "meet". */
  fit?: ArtworkFit;
  /** Default "xMidYMid". */
  align?: ArtworkAlign;
  /** Token name to colour. */
  tokens?: Record<string, string>;
}

export interface StoredArtwork {
  fit: ArtworkFit;
  align: ArtworkAlign;
  tokens: Record<string, string>;
  /** The content box of the sanitized markup: its viewBox, or its measured bounds. */
  viewBox: [number, number, number, number];
  v: 1;
}

// ─── Roles and parts (E5 export groups; the app's section runtime) ───

/**
 * What a note is in an infographic. Drawn as data-sb-role on the note's group and kept in
 * exports, so design tools, screen readers and the PPTX writer can find the title, the stats
 * and the chart marks.
 */
export const NOTE_ROLES = [
  "title", "subtitle", "kicker", "body", "stat", "label", "callout", "badge",
  "icon", "art", "hero", "chart-mark", "legend", "divider", "source", "footer",
  "card", "frame", "background",
] as const;
export type NoteRole = (typeof NOTE_ROLES)[number];

/**
 * Which section of a data-bound component a note belongs to (operations key `part`, stored as
 * options.sbPart). The engine stores and draws it (data-sb-section) and never interprets it; the
 * app's section runtime owns its meaning.
 */
export interface NotePart {
  /** The section id (plain id rules: 1 to 64 letters, digits, _ or -). */
  section: string;
  /** The slot in the section's layout, such as "value", "label", "bar", "track" (1 to 40 of a-z, 0-9, -). */
  slot: string;
  /** Which item of a repeated slot (a bar's index), 0 to 999. */
  index?: number;
  /** A person moved or resized it by hand: the next reflow keeps its offset. */
  manual?: boolean;
}

// ─── E5 export ───────────────────────────────────────────────────────

/**
 * canvas: what exportSVG writes today.
 * portable: fonts embedded, real filters, a11y title/desc, role groups kept, editor cruft gone.
 * designTools: no <style>, no CSS, filters flattened to plain shapes, markers drawn as paths, no
 *   mix-blend-mode, text transforms written as characters, under DESIGN_TOOLS_MAX_BYTES.
 */
export const EXPORT_MODES = ["canvas", "portable", "designTools"] as const;
export type ExportMode = (typeof EXPORT_MODES)[number];

export const DESIGN_TOOLS_MAX_BYTES = 3 * 1024 * 1024;

/** One embedded font face: the app's server makes the subset; the engine only writes it. */
export interface EmbeddedFont {
  family: string;
  weight: number;
  style: FontStyle;
  /** woff2 bytes, base64. */
  woff2Base64: string;
}

/** A font the export draws with, and the characters it needs (what the app subsets). */
export interface UsedFont {
  family: string;
  weight: number;
  style: FontStyle;
  /** Every distinct character drawn in that face, after text transforms. */
  characters: string;
}

export interface ExportA11y {
  /** The picture's title (the infographic's title). */
  title: string;
  /** Its description: the key message and every number with its source. */
  desc: string;
  /** BCP 47 language tag, such as "en-US". */
  lang?: string;
}

export interface ExportReport {
  svg: string;
  bytes: number;
  /** Plain sentences: what a mode had to leave out or change (a filter flattened, a size over the limit). */
  warnings: string[];
}
