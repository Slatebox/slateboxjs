/**
 * A drawing that wears a design's colors. Each color it is painted with that is one of the design's, or a lighter or
 * darker shade of one, becomes a token slot (operations key artwork.tokens) named after it: "accent", "accent-l30" (30%
 * toward white), "accent-d20" (20% toward black). A new look is then new token values, with the shades worked out again and
 * the markup left alone. A color that is none of the design's (skin, a real leaf) stays as it was drawn.
 */
import { parseArtwork, sanitizeArtwork, ARTWORK_LIMITS } from "../operations";
import { attr, dropAttr, each, elements, setAttr, write, type ArtworkElement } from "./tree";

export interface DesignColor {
  /** A token's name: "accent", "ink". */
  name: string;
  hex: string;
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const NAME = /^[a-z][a-z0-9]{0,18}$/;
const long = (hex: string): string => (hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join("")}` : hex).toLowerCase();
const WORDS: Record<string, string> = { white: "#ffffff", black: "#000000" };
/** A color as #rrggbb, or null when it is none this reads. */
export function hexOf(value: unknown): string | null {
  const text = typeof value === "string" ? value.trim().toLowerCase() : "";
  return HEX.test(text) ? long(text) : WORDS[text] ?? null;
}
const rgb = (hex: string): number[] => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const toHex = (channels: number[]): string => `#${channels.map((n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0")).join("")}`;

/** How a color looks to the eye (OKLab), so that distances between colors mean something. */
function lab(hex: string): number[] {
  const [r, g, b] = rgb(hex).map((n) => { const c = n / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  const [l, m, s] = [0.4122 * r + 0.5363 * g + 0.0515 * b, 0.2119 * r + 0.6807 * g + 0.1074 * b, 0.0883 * r + 0.2817 * g + 0.63 * b].map(Math.cbrt);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
}
const apart = (a: number[], b: number[]): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** The design's colors that can be used, by name, the first of each name kept. */
export function cleanColors(colors: unknown): DesignColor[] {
  const out: DesignColor[] = [];
  for (const color of Array.isArray(colors) ? colors : []) {
    const hex = hexOf(color?.hex);
    if (hex && typeof color.name === "string" && NAME.test(color.name) && !out.some((kept) => kept.name === color.name)) out.push({ name: color.name, hex });
    if (out.length === 10) break;
  }
  return out;
}

const TOKEN = /^([a-z][a-z0-9]{0,18})(?:-([ld])(\d{1,2}))?$/;
/** The color a token name stands for in a design, or null when the design has no such color. */
export function tokenColor(token: string, colors: DesignColor[]): string | null {
  const [, name, way, share] = TOKEN.exec(token) || [];
  const base = colors.find((color) => color.name === name);
  if (!base) return null;
  if (!way) return base.hex;
  const to = way === "l" ? 255 : 0;
  return toHex(rgb(base.hex).map((n) => n + ((to - n) * Number(share)) / 100));
}

/** The same drawing in other colors: its tokens worked out again from the design's. Tokens the design does not name stay as they are. */
export function recolorTokens(tokens: Record<string, string>, colors: unknown): Record<string, string> {
  const clean = cleanColors(colors);
  return Object.fromEntries(Object.entries(tokens ?? {}).map(([name, value]) => [name, tokenColor(name, clean) ?? value]));
}

const PAINTS: Array<[string, string]> = [["fill", "data-sb-token-fill"], ["stroke", "data-sb-token-stroke"], ["stop-color", "data-sb-token-stop"]];
/** Past this a color is not one of the design's: about the step from an orange to the next red along. */
const NEAR = 0.075;
/** A part that keeps its own colors whatever the design's become: a group the drawing marks so. */
const keeps = (element: ArtworkElement): boolean => /^keep-/.test(attr(element, "id") ?? "");

const painted = (root: ArtworkElement, visit: (element: ArtworkElement, paint: string, slot: string, hex: string) => void): void => {
  const walk = (element: ArtworkElement) => {
    if (keeps(element)) return;
    for (const [paint, slot] of PAINTS) {
      if (paint === "stop-color" && element.name !== "stop") continue;
      const hex = hexOf(attr(element, paint));
      if (hex) visit(element, paint, slot, hex);
    }
    elements(element).forEach(walk);
  };
  walk(root);
};

/**
 * The drawing with the design's colors as token slots, painted in exactly those colors. → { svg, tokens }, or null when
 * the markup is not acceptable artwork. With no colors to wear it comes back as it is, with no tokens.
 */
export function wearColors(svg: string, colors: unknown): { svg: string; tokens: Record<string, string> } | null {
  const design = cleanColors(colors);
  const root = parseArtwork(svg);
  if (!root) return null;
  each(root, (element) => dropAttr(element, ...PAINTS.map(([, slot]) => slot)));
  if (design.length) {
    const uses = new Map<string, number>();
    painted(root, (_element, _paint, _slot, hex) => uses.set(hex, (uses.get(hex) || 0) + 1));
    const shades = design.flatMap(({ name, hex }) => [{ name, hex, seen: lab(hex), plain: 0 }, ...["l", "d"].flatMap((way) => Array.from({ length: 18 }, (_, i) => {
      const token = `${name}-${way}${(i + 1) * 5}`;
      const shade = tokenColor(token, design) as string;
      return { name: token, hex: shade, seen: lab(shade), plain: (i + 1) * 0.0006 };
    }))]);
    const nearest = (hex: string, among: typeof shades) => {
      const seen = lab(hex);
      // of two as near, the design's own color before a strong shade of another
      return among.map((shade) => ({ shade, off: apart(seen, shade.seen), cost: apart(seen, shade.seen) + shade.plain })).sort((a, b) => a.cost - b.cost)[0];
    };
    const worn = new Map<string, { name: string; hex: string }>();
    const chosen: typeof shades = [];
    for (const [hex] of [...uses].sort((a, b) => b[1] - a[1])) {
      const all = nearest(hex, shades);
      if (all.off > NEAR) continue;
      const full = chosen.length >= ARTWORK_LIMITS.maxTokens && !chosen.includes(all.shade);
      const pick = full ? nearest(hex, chosen).shade : all.shade;
      if (!chosen.includes(pick)) chosen.push(pick);
      worn.set(hex, pick);
    }
    painted(root, (element, paint, slot, hex) => {
      const shade = worn.get(hex);
      if (!shade) return;
      setAttr(element, paint, shade.hex);
      setAttr(element, slot, shade.name);
    });
  }
  const safe = sanitizeArtwork(write(root));
  if (!safe.ok) return null;
  const tokens: Record<string, string> = {};
  painted(root, (element, paint, slot) => {
    const name = attr(element, slot);
    if (name) tokens[name] = attr(element, paint) as string;
  });
  return { svg: safe.svg, tokens };
}

/** A worn drawing as plain markup, its tokens' colors painted in: what a model is given to change, and what a file holds. */
export function paintedSvg(svg: string, tokens: Record<string, string> = {}): string | null {
  const root = parseArtwork(svg);
  if (!root) return null;
  each(root, (element) => {
    for (const [paint, slot] of PAINTS) {
      const color = tokens[attr(element, slot) ?? ""];
      if (hexOf(color)) setAttr(element, paint, hexOf(color) as string);
      dropAttr(element, slot);
    }
  });
  const safe = sanitizeArtwork(write(root));
  return safe.ok ? safe.svg : null;
}
