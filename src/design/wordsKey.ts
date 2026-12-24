/**
 * The key a note's laid-out words are stored under (options.textSet.k): everything that decides where the words break and
 * how large they are drawn. The page, the server and a second machine must all make the same one, so it reads each option
 * the way the canvas does, whether it comes from a live note or a stored one.
 */
import type { TextSet } from "./types";
import { field } from "./fields";
import { DEFAULT_NOTE_STYLE } from "../core/NoteDefaults";
import { readFontWeight } from "../operations/fontWeight";

const round = (value: unknown) => Math.round((Number(value) || 0) * 100) / 100;

/** The outline's own path, or the name of a built-in shape. */
const outline = (o: Record<string, any>) => {
  const path = `${o.vectorPath ?? ""}`.trim();
  return /^[Mm]/.test(path) ? path : `${o.shape || o.shapeHint || path || "rectangle"}`.toLowerCase();
};

/** 53 bits of a string, as text (cyrb53): enough that two layouts of one note never share a key by chance. */
function hash(text: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

/** A change to this list or its order makes every stored layout out of date: raise the number in front instead of editing in silence. */
export function wordsKey(options: Record<string, any>): string {
  // What the canvas gives a note that says nothing of these (Node.ts).
  const set = Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined && value !== null));
  const o: Record<string, any> = { width: 100, height: 60, ...DEFAULT_NOTE_STYLE, ...set };
  const styles = Array.isArray(o.textLines) ? o.textLines.map((line: any) => (line ? [round(line.fontSize), line.weight ?? 0] : 0)) : 0;
  const inset = o.textInset ? ["left", "right", "top", "bottom"].map((side) => round(o.textInset[side])) : 0;
  return hash(
    JSON.stringify([
      1, `${o.text ?? ""}`, `${o.fontFamily ?? ""}`.toLowerCase(), readFontWeight(o.fontWeight), o.fontStyle === "italic", round(o.fontSize), round(o.letterSpacing), round(o.lineHeight ?? 1.3),
      o.textTransform || "none", o.numeric === "tabular", styles, field(o, "textFit") ?? "grow", round(o.width), round(o.height), outline(o), o.textBox ?? 0, inset, Boolean(o.link?.show && o.link.data),
    ]),
  );
}

const letters = (text: unknown) => `${text ?? ""}`.replace(/\s/g, "");
/** The note's laid-out words while they are still true of it, or undefined. Lines that are not its own words are never true of it. */
export function freshTextSet(options: Record<string, any>): TextSet | undefined {
  const set = field(options, "textSet");
  return set && set.k === wordsKey(options) && letters(set.lines.join("")) === letters(options.text) ? set : undefined;
}
