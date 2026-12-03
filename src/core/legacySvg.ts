/**
 * legacySvg.ts: whether a legacy shape's svgContent (icons and shapes from before artwork notes) may be drawn as it
 * is. Every note with svgContent asks, so this stays in the canvas's first load; the artwork code (Artwork.ts) does not.
 */

// Markup that could run (a script, an event attribute, foreignObject, animation, an entity or a javascript: address) is not drawn.
const LEGACY_UNSAFE = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|\son[a-z]+\s*=|javascript\s*:|&#|<!ENTITY|<!DOCTYPE/i;

/** Whether a legacy shape's markup holds nothing that could run (it is drawn as it is; an unsafe one is not drawn). */
export function legacySvgDrawable(svg: string): boolean {
  return typeof svg === "string" && !LEGACY_UNSAFE.test(svg);
}
