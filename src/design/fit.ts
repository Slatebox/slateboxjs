/**
 * Words in their box: where they break and how large they are drawn, for each way of fitting (options.textFit). The canvas,
 * a server and an agent's program all lay words out with this, given a way to measure them; it agrees with checkPage
 * (check.ts), and a test holds the two together.
 */
import { displayText, lineHeightOf } from "../core/Typography";
import { wrapWords } from "../core/wrapText";
import { DEFAULT_NOTE_STYLE } from "../core/NoteDefaults";
import { field } from "./fields";
import { pageBox, UNITS_PER } from "./size";
import type { MeasureWords, PageSize } from "./types";

type Options = Record<string, any>;

export interface LaidWords {
  /** The size they are drawn at. */
  size: number;
  /** As they are stored in textSet.lines: a line ends with "\n" where the words themselves break. */
  lines: string[];
  /** They do not fit: at this size, or at the smallest they may have. */
  tooLong: boolean;
  /** The height a note that grows with its words needs, when it is more than it has. */
  height?: number;
}

/** The room the canvas keeps around words in their box. */
export const ROOM = 14;
/** The smallest share of its own size a word is drawn at to fit a note's width (core/wrapText.ts). */
const LEAST_SHARE = 0.3;

const sizeOf = (options: Options) => Number(options.fontSize) || DEFAULT_NOTE_STYLE.fontSize;

/** The smallest size words shrink to on a page, in slate units: 28 on one 1080 wide, 8 points on a printed one. */
export const smallestWords = (page: PageSize) => (page.unit === "px" ? (28 * pageBox(page).width) / 1080 : (8 * UNITS_PER.in) / 72);

/** The area words are set in, and whether the note is an outline of its own, which never grows. */
export interface WordArea { w: number; h: number; custom: boolean }

/** The area words are set in, from the note's own corner (core/Node.ts textArea). */
export function wordArea(options: Options): WordArea & { x: number; y: number } {
  const width = Number(options.width ?? 100), height = Number(options.height ?? 60), shape = `${options.shape || "rectangle"}`.toLowerCase();
  const inset = /diamond/.test(shape) ? 0.6 : /triangle/.test(shape) ? 0.55 : /star/.test(shape) ? 0.5 : /ellipse|circle/.test(shape) ? 0.82 : 1;
  const custom = options.shape === "custom" || /^\s*m/i.test(`${options.vectorPath ?? ""}`);
  const part = custom ? (options.textBox ?? { x: 0.25, y: 0.25, w: 0.5, h: 0.5 }) : { x: (1 - inset) / 2, y: (1 - inset) / 2, w: inset, h: inset };
  const side = (name: string) => Math.min(0.45, Math.max(0, Number(options.textInset?.[name]) || 0));
  const [x, y, w, h] = [part.x * width, part.y * height, part.w * width, part.h * height];
  return { x: x + w * side("left"), y: y + h * side("top"), w: w * (1 - side("left") - side("right")), h: h * (1 - side("top") - side("bottom")), custom };
}

/** A paragraph's style: its size as a share of the note's, and the options its words are measured with. */
function styleOf(options: Options, paragraph: number): { share: number; options: Options; color?: string; weight?: any } {
  const style = Array.isArray(options.textLines) ? options.textLines[paragraph] : undefined;
  return {
    share: (Number(style?.fontSize) || sizeOf(options)) / sizeOf(options),
    options: style?.weight ? { ...options, fontWeight: style.weight } : options,
    color: style?.color,
    weight: style?.weight,
  };
}

/** Lay a note's words out in its box. `smallest` is the least size words that fit themselves may take, in slate units. */
export function layWords(options: Options, measure: MeasureWords, smallest = 0, area: WordArea = wordArea(options)): LaidWords {
  const own = sizeOf(options), fit = field(options, "textFit") ?? "grow", text = `${options.text ?? ""}`;
  if (!text.trim()) return { size: own, lines: [], tooLong: false };
  const room = { w: Math.max(24, area.w - ROOM), h: Math.max(1, area.h - ROOM) };
  const paragraphs = text.split("\n").map((words, i) => ({ words, ...styleOf(options, i) }));
  const at = (size: number) => {
    const lines: string[] = [];
    let width = 0, height = 0;
    paragraphs.forEach(({ words, share, options: styled }, i) => {
      // Words are measured as they are drawn, and stored as they are written.
      const wide = (line: string) => measure(displayText(line, options.textTransform), styled, size * share);
      const broken = words.trim() ? wrapWords(words, room.w, wide).lines : [""];
      for (const line of broken) if (line) width = Math.max(width, wide(line));
      height += broken.length * share * size * lineHeightOf(options);
      if (i < paragraphs.length - 1) broken[broken.length - 1] += "\n";
      lines.push(...broken);
    });
    return { lines, width, height, over: Math.max(height / room.h, width / room.w) };
  };
  const drawn = at(own);

  if (fit === "fixed") return { size: own, lines: drawn.lines, tooLong: drawn.over > 1.005 };
  // An outline of its own cannot grow, so its words take the largest size that fits instead.
  const shaped = fit === "grow" && area.custom;
  if (fit === "grow" && !shaped) {
    // A word wider than the note is drawn smaller, never cut.
    const share = Math.min(1, room.w / Math.max(1, drawn.width)), size = share < 1 ? Math.floor(own * share * 100) / 100 : own;
    const height = Math.ceil(((drawn.height * share + ROOM) * Number(options.height ?? 60)) / Math.max(1, area.h));
    return { size, lines: drawn.lines, tooLong: false, ...(height > Number(options.height ?? 60) + 1 && { height }) };
  }
  if (fit !== "fill" && drawn.over <= 1) return { size: own, lines: drawn.lines, tooLong: false };
  // The largest size that fits: no larger than the note's own unless its words fill the box.
  let low = 0, high = fit === "fill" ? Math.max(room.h, own) : own;
  for (let step = 0; step < 14; step += 1) {
    const middle = (low + high) / 2;
    if (at(middle).over <= 1) low = middle;
    else high = middle;
  }
  // Never smaller than anyone should read: past that the words are too long for their box, and say so.
  const least = Math.min((!shaped && smallest) || own * LEAST_SHARE, own), size = Math.max(Math.floor(low * 100) / 100, least), last = at(size);
  return { size, lines: last.lines, tooLong: !shaped && last.over > 1.005 };
}

/** One drawn line: its characters after textTransform, its size and height in slate units, and its paragraph's own color and weight. */
export interface DrawnLine { text: string; size: number; height: number; share: number; color?: string; weight?: any }

/** The lines of a layout as they are drawn. */
export function linesOf(options: Options, { size, lines }: { size: number; lines: string[] }): DrawnLine[] {
  let paragraph = 0;
  return lines.map((line) => {
    const { share, color, weight } = styleOf(options, paragraph);
    if (line.endsWith("\n")) paragraph += 1;
    return { text: displayText(line.replace(/\n$/, ""), options.textTransform), size: size * share, height: size * share * lineHeightOf(options), share, color, weight };
  });
}
