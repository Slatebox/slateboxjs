/**
 * exportFonts.ts (owner: engine builder Y; E5): the font faces a picture draws, read from the
 * picture itself. Light, so fontsUsed works in the canvas's first load without the export modes.
 */
import type { FontStyle, UsedFont } from "../operations/infographic";
import { readFontWeight } from "../operations/fontWeight";

const GENERIC_FAMILIES = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);

/** The first family of a font-family list, without quotes. */
function primaryFamily(value: string | null): string {
  return String(value || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}

/** An attribute's value on the element or the nearest ancestor that sets it (as SVG inherits it). */
function inherited(el: Element, name: string, stop: Element): string | null {
  for (let at: Element | null = el; at; at = at.parentElement) {
    const value = at.getAttribute(name) || (at as any).style?.getPropertyValue?.(name) || "";
    if (value) return value;
    if (at === stop) break;
  }
  return null;
}

/**
 * Every font face the picture draws, and the characters each needs (after text transforms, which
 * the canvas has already drawn as characters). Read from the picture itself, so line labels and
 * anything else a note draws are counted.
 */
export function facesIn(svgNode: Element): UsedFont[] {
  const faces = new Map<string, UsedFont & { set: Set<string> }>();
  for (const text of Array.from(svgNode.querySelectorAll("text"))) {
    const chars = (text.textContent || "").replace(/[\r\n\t]/g, "");
    if (!chars.trim()) continue;
    const family = primaryFamily(inherited(text, "font-family", svgNode));
    if (!family || GENERIC_FAMILIES.has(family.toLowerCase())) continue;
    const weight = readFontWeight(inherited(text, "font-weight", svgNode) ?? undefined);
    const style: FontStyle = inherited(text, "font-style", svgNode) === "italic" ? "italic" : "normal";
    const key = `${family.toLowerCase()}|${weight}|${style}`;
    let face = faces.get(key);
    if (!face) faces.set(key, (face = { family, weight, style, characters: "", set: new Set() }));
    for (const ch of Array.from(chars)) face.set.add(ch);
  }
  return Array.from(faces.values())
    .map(({ set, ...face }) => ({ ...face, characters: Array.from(set).sort().join("") }))
    .sort((a, b) => a.family.localeCompare(b.family) || a.weight - b.weight || a.style.localeCompare(b.style));
}

