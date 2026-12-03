/**
 * Typography.ts (owner: engine builder Y): weight, style, letter spacing, line height, text
 * transform and tabular figures on a note's text. See docs/infographics-engine-contract.md.
 *
 * The stored text never changes. A text transform changes only the characters drawn, so the
 * canvas, its measuring (wrapText) and every export show the same letters, and reads and edits see
 * the text as written.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { FONT_STYLES, FONT_WEIGHTS, NUMERIC_STYLES, TEXT_TRANSFORMS, TYPE_LIMITS } from "../operations/infographic";

const DEFAULT_LINE_HEIGHT = 1.3;

const inRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;

/**
 * The SVG font-weight for a note's fontWeight option: "bold" stays "bold" (legacy notes), a weight
 * from 100 to 900 is written as its number, and regular (400, "normal" or none) leaves the
 * attribute off.
 */
export function svgFontWeight(weight: unknown): string | null {
  if (weight === "bold") return "bold";
  const n = typeof weight === "number" ? weight : typeof weight === "string" && /^\d{3}$/.test(weight.trim()) ? Number(weight) : NaN;
  if (!(FONT_WEIGHTS as readonly number[]).includes(n) || n === 400) return null;
  return String(n);
}

/** The line height multiple a note draws with (1.3 when none or an unreadable one is stored). */
export function lineHeightOf(options: { lineHeight?: unknown }): number {
  return inRange(options.lineHeight, TYPE_LIMITS.lineHeightMin, TYPE_LIMITS.lineHeightMax) ? options.lineHeight : DEFAULT_LINE_HEIGHT;
}

/** Letter spacing in em (0 when none). */
export function letterSpacingOf(options: { letterSpacing?: unknown }): number {
  return inRange(options.letterSpacing, TYPE_LIMITS.letterSpacingMin, TYPE_LIMITS.letterSpacingMax) ? options.letterSpacing : 0;
}

/** The characters drawn for a note's text under its textTransform, as CSS text-transform draws them. */
export function displayText(text: string, transform: unknown): string {
  if (!text) return text;
  switch (transform) {
    case "uppercase":
      return text.toUpperCase();
    case "lowercase":
      return text.toLowerCase();
    case "capitalize":
      // The first letter of each word, as CSS does: after a space, a dash or an opening mark.
      return text.replace(/(^|[\s\-‐-―([{"'“‘/])(\p{Ll})/gu, (_, before: string, letter: string) => before + letter.toUpperCase());
    default:
      return text;
  }
}

/** The canvas 2D font string that measures a note's text as it is drawn. */
export function canvasFont(options: { fontWeight?: unknown; fontStyle?: unknown }, fontSize: number, fontFamily: string): string {
  const weight = svgFontWeight(options.fontWeight);
  const italic = options.fontStyle === "italic" ? "italic " : "";
  return `${italic}${weight ? `${weight} ` : ""}${fontSize}px ${fontFamily}`;
}

/**
 * Write a note's type settings onto its text element: weight, style, letter spacing, tabular
 * figures and line height (SVG.js leading). Unset values take the attribute off.
 */
export function applyTypeAttributes(textElement: any, options: Record<string, any>): void {
  if (!textElement) return;
  const spacing = letterSpacingOf(options);
  textElement.attr({
    "font-weight": svgFontWeight(options.fontWeight),
    "font-style": options.fontStyle || null,
    "letter-spacing": spacing ? `${Math.round(spacing * 1000) / 1000}em` : null,
  });
  // Tabular figures are a CSS property, not an SVG attribute: written on the element's own style
  // (the designTools export turns it into what a design tool reads, or drops it).
  const el = textElement.node;
  const want = options.numeric === "tabular" ? "tabular-nums" : "";
  if (el?.style && (want || el.style.fontVariantNumeric)) {
    el.style.fontVariantNumeric = want;
    if (!want && typeof el.getAttribute === "function" && !el.getAttribute("style")) el.removeAttribute("style");
  }
  // SVG.js spaces its lines by leading times the font size; set it only when it changes, since it
  // rebuilds the lines.
  const leading = lineHeightOf(options);
  const current = Number(textElement.dom?.leading ?? DEFAULT_LINE_HEIGHT);
  if (typeof textElement.leading === "function" && Math.abs(current - leading) > 1e-9) textElement.leading(leading);
}

const TYPE_OPTION_CHECKS: Record<string, (value: unknown) => boolean> = {
  fontWeight: (value) => typeof value === "number" && (FONT_WEIGHTS as readonly number[]).includes(value),
  fontStyle: (value) => (FONT_STYLES as readonly unknown[]).includes(value),
  letterSpacing: (value) => inRange(value, TYPE_LIMITS.letterSpacingMin, TYPE_LIMITS.letterSpacingMax),
  lineHeight: (value) => inRange(value, TYPE_LIMITS.lineHeightMin, TYPE_LIMITS.lineHeightMax),
  textTransform: (value) => (TEXT_TRANSFORMS as readonly unknown[]).includes(value),
  numeric: (value) => (NUMERIC_STYLES as readonly unknown[]).includes(value),
};

/**
 * onNodeTypeChanged {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}:
 * store each value the package carries (null takes it off; a value of the wrong kind is skipped),
 * then redraw and refit the text.
 */
export function applyTypePackage(slate: Slate, pkg: SlatePackage): void {
  const data = (pkg?.data || {}) as Record<string, any>;
  const node: any = (slate as any)?.nodes?.one?.(data.id);
  if (!node) return;
  for (const [key, valid] of Object.entries(TYPE_OPTION_CHECKS)) {
    if (!(key in data)) continue;
    const value = data[key];
    if (value === null || value === undefined) delete node.options[key];
    else if (valid(value)) node.options[key] = value;
  }
  node.applyTextStyle?.();
}
