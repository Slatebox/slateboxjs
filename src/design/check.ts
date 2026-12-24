/**
 * checkPage: what is wrong with a page before it is handed over. One function for the export panel, the conversation, the
 * API and the starters' own tests, so they all say the same. Pure: it reads the notes and their stored layout, and takes
 * the measuring of words from whoever has fonts. What it cannot look at it lists, and never guesses.
 */
import { readColor } from "../solid/color";
import type { Rgba } from "../solid/types";
import { DEFAULT_NOTE_STYLE } from "../core/NoteDefaults";
import { displayText, inRange, lineHeightOf } from "../core/Typography";
import { wrapWords } from "../core/wrapText";
import { notePos } from "../core/notePos";
import { readFontWeight } from "../operations/fontWeight";
import { field } from "./fields";
import { keepIn, pageBox, tidy, UNITS_PER } from "./size";
import type { CheckOptions, DesignCheck, DesignIssue, MeasureWords, PageSize } from "./types";
import { freshTextSet } from "./wordsKey";

type Options = Record<string, any>;
type Point = [number, number];
interface Rect { x: number; y: number; w: number; h: number }

/** The room the canvas keeps around words in their box (core/Node.ts wrapTextToWidth, fitHeightToText). */
const ROOM = { x: 14, y: 14 };
/** Lines and boxes that touch do not overlap, and a fraction of a unit past a line is not past it. */
const SLACK = 1.5;
/** The least contrast: words, and large words (WCAG 2.2 AA). Large is 18 points, or 14 bold. */
const CONTRAST = { words: 4.5, large: 3 };
/** The smallest words: on a 1080-wide page, in slate units, and on a printed one, in points. */
const SMALLEST = { across1080: 28, points: 8 };
const LARGE = 18 / SMALLEST.points;

// ─── Shapes ──────────────────────────────────────────────────────────

const turned = (options: Options) => ((Number(options.rotate?.rotationAngle ?? options.rotationAngle) || 0) * Math.PI) / 180;

/** A rectangle's corners, turned with its note. */
function corners({ x, y, w, h }: Rect, options: Options, box: Rect): Point[] {
  const angle = turned(options), cx = box.x + box.w / 2, cy = box.y + box.h / 2;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return ([[x, y], [x + w, y], [x + w, y + h], [x, y + h]] as Point[]).map(([px, py]) => [cx + (px - cx) * cos - (py - cy) * sin, cy + (px - cx) * sin + (py - cy) * cos]);
}

/** The note's outline: its box, or an oval's own edge. Any other outline is taken as its box. */
function outline(options: Options, box: Rect): Point[] {
  const shape = `${options.shape ?? options.vectorPath ?? ""}`.toLowerCase();
  if (!/^(ellipse|circle)$/.test(shape)) return corners(box, options, box);
  const angle = turned(options), rx = box.w / 2, ry = box.h / 2, cx = box.x + rx, cy = box.y + ry;
  return Array.from({ length: 32 }, (_, i) => {
    const [px, py] = [Math.cos((i / 32) * 2 * Math.PI) * rx, Math.sin((i / 32) * 2 * Math.PI) * ry];
    return [cx + px * Math.cos(angle) - py * Math.sin(angle), cy + px * Math.sin(angle) + py * Math.cos(angle)] as Point;
  });
}

const along = (points: Point[], [nx, ny]: Point) => {
  const at = points.map(([x, y]) => x * nx + y * ny);
  return [Math.min(...at), Math.max(...at)];
};
/** The directions two outlines are compared along: across each of their edges. */
const across = (points: Point[]) =>
  points.flatMap(([x, y], i) => {
    const [ex, ey] = points[(i + 1) % points.length], length = Math.hypot(ex - x, ey - y);
    return length ? [[(ey - y) / length, (x - ex) / length] as Point] : [];
  });

/** How far two outlines (each without a dent) reach into each other; 0 when they are apart. */
function depth(a: Point[], b: Point[]): number {
  let least = Infinity;
  for (const normal of [...across(a), ...across(b)]) {
    const [a0, a1] = along(a, normal), [b0, b1] = along(b, normal);
    least = Math.min(least, Math.min(a1, b1) - Math.max(a0, b0));
    if (least <= 0) return 0;
  }
  return least;
}
/** Whether every corner of `inner` is in `outer`. */
const holds = (outer: Point[], inner: Point[]) => across(outer).every((normal) => { const [o0, o1] = along(outer, normal), [i0, i1] = along(inner, normal); return i0 >= o0 - SLACK && i1 <= o1 + SLACK; });

/** How far points reach past a rectangle, on the side they pass it most. */
const past = (points: Point[], { x, y, w, h }: Rect) => Math.max(...points.map(([px, py]) => Math.max(x - px, px - (x + w), y - py, py - (y + h))));

// ─── Words ───────────────────────────────────────────────────────────

interface Words {
  /** The size they are drawn at, and the smallest the check lets them have. */
  size: number;
  /** Where they are: the drawn lines, or the whole of the area they are set in when their width is not known. */
  points: Point[];
  known: boolean;
  /** How much taller or wider than their box they are, as a share of it; 1 or less fits. */
  full: number;
}

/** The area words are set in, and wrap to: the canvas's own (Node.ts textArea). */
function wordArea(options: Options, box: Rect): Rect {
  const custom = options.shape === "custom" || /^\s*m/i.test(`${options.vectorPath ?? ""}`);
  const shape = `${options.shape || "rectangle"}`.toLowerCase();
  const inset = /diamond/.test(shape) ? 0.6 : /triangle/.test(shape) ? 0.55 : /star/.test(shape) ? 0.5 : /ellipse|circle/.test(shape) ? 0.82 : 1;
  const part = custom ? (options.textBox ?? { x: 0.25, y: 0.25, w: 0.5, h: 0.5 }) : { x: (1 - inset) / 2, y: (1 - inset) / 2, w: inset, h: inset };
  const side = (name: string) => Math.min(0.45, Math.max(0, Number(options.textInset?.[name]) || 0));
  const area = { x: box.x + part.x * box.w, y: box.y + part.y * box.h, w: part.w * box.w, h: part.h * box.h };
  return { x: area.x + area.w * side("left"), y: area.y + area.h * side("top"), w: area.w * (1 - side("left") - side("right")), h: area.h * (1 - side("top") - side("bottom")) };
}

interface Line { text: string; /** Its size, as a share of the note's. */ share: number; options: Options }

/** The lines of a stored layout, each with the style of its paragraph. */
function storedLines(options: Options, lines: string[]): Line[] {
  let paragraph = 0;
  return lines.map((text) => {
    const line = styled(options, paragraph, text.replace(/\n$/, ""));
    if (text.endsWith("\n")) paragraph += 1;
    return line;
  });
}
function styled(options: Options, paragraph: number, text: string): Line {
  const style = Array.isArray(options.textLines) ? options.textLines[paragraph] : undefined;
  return {
    text: displayText(text, options.textTransform),
    share: (Number(style?.fontSize) || sizeOf(options)) / sizeOf(options),
    options: style?.weight ? { ...options, fontWeight: style.weight } : options,
  };
}
const sizeOf = (options: Options) => Number(options.fontSize) || DEFAULT_NOTE_STYLE.fontSize;

/** The words broken into lines at a size, and how wide the widest is; too wide when a single word passes the width. */
function wrapped(options: Options, size: number, width: number, measure: MeasureWords): Line[] {
  return `${options.text}`.split("\n").flatMap((text, i) => {
    const line = styled(options, i, text);
    if (!text.trim()) return [{ ...line, text: "" }];
    return wrapWords(line.text, width, (words) => measure(words, line.options, size * line.share)).lines.map((each) => ({ ...line, text: each }));
  });
}
const heightOf = (lines: Line[], size: number, options: Options) => lines.reduce((sum, line) => sum + line.share * size * lineHeightOf(options), 0);
const widthOf = (lines: Line[], size: number, measure: MeasureWords) => Math.max(0, ...lines.map((line) => (line.text ? measure(line.text, line.options, size * line.share) : 0)));

/** Where a note's words are and whether they fit, or null when there is nothing here to tell. */
function wordsOf(options: Options, box: Rect, smallest: number, measure?: MeasureWords): Words | null {
  const area = wordArea(options, box), fit = field(options, "textFit") ?? "grow", stored = freshTextSet(options);
  const room = { w: Math.max(24, area.w - ROOM.x), h: Math.max(1, area.h - ROOM.y) };
  if (!stored && !measure) return null;
  let size = stored?.size ?? sizeOf(options);
  let lines = stored ? storedLines(options, stored.lines) : wrapped(options, size, room.w, measure!);
  const over = (at: Line[], s: number) => Math.max(heightOf(at, s, options) / room.h, measure ? widthOf(at, s, measure) / room.w : 0);
  let full = over(lines, size);
  if (!stored && (fit === "shrink" || fit === "fill")) {
    // The largest size that fits: no larger than the note's own unless its words fill the box.
    let low = 0, high = fit === "fill" ? Math.max(room.h, size) : size;
    if (full > 1 || fit === "fill") {
      for (let step = 0; step < 14; step += 1) {
        const middle = (low + high) / 2;
        if (over(wrapped(options, middle, room.w, measure!), middle) <= 1) low = middle;
        else high = middle;
      }
      size = low;
      lines = wrapped(options, size, room.w, measure!);
    }
    full = 0;
  }
  // Words that shrink to fit do not fit when they would be smaller than anyone should read.
  const least = Math.min(smallest, sizeOf(options));
  if ((fit === "shrink" || fit === "fill") && size < least - 0.05) full = least / Math.max(size, 0.1);
  if (fit === "grow") {
    // A note that grows makes room for its words, and draws them smaller for a word wider than it is.
    full = 0;
    if (!stored) size *= Math.min(1, room.w / Math.max(1, widthOf(lines, size, measure!)));
  }
  const height = heightOf(lines, size, options), width = measure ? widthOf(lines, size, measure) : area.w;
  const [ax, ay] = [options.textXAlign, options.textYAlign];
  const place = measure ? { ...area, w: width, h: height } : { ...area, h: height };
  if (measure) place.x = ax === "left" ? area.x + 5 : ax === "right" ? area.x + area.w - 5 - width : area.x + (area.w - width) / 2;
  place.y = ay === "top" ? area.y + 5 : ay === "bottom" ? area.y + area.h - 5 - height : area.y + (area.h - height) / 2;
  place.x += Number(options.textOffset?.x) || 0;
  place.y += Number(options.textOffset?.y) || 0;
  return { size, points: corners(place, options, box), known: Boolean(measure), full };
}

// ─── Colors ──────────────────────────────────────────────────────────

const luminance = (color: Rgba) => {
  const [r, g, b] = color.slice(0, 3).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Rgba, b: Rgba) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};
/** A color laid on another. */
const onto = (top: Rgba, under: Rgba): Rgba => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1) as Rgba;
const WHITE: Rgba = [1, 1, 1, 1];

const isPicture = (options: Options) => Boolean(options.image || options.svgContent || options.svgString || options.backgroundImage);
/** The colors a note's fill is made of; a gradient has several. */
function fills(options: Options): Rgba[] {
  const opacity = Number(options.opacity ?? 1), stops = Array.isArray(options.fillGradient?.stops) ? options.fillGradient.stops : [];
  const from: Array<[unknown, number]> = stops.length ? stops.map((stop: any) => [stop?.color, Number(stop?.opacity ?? 1)]) : [[options.backgroundColor, 1]];
  return from.flatMap(([value, alpha]) => {
    const color = readColor(value);
    return color && color[3] * alpha * opacity > 0.01 ? [[color[0], color[1], color[2], color[3] * alpha * opacity] as Rgba] : [];
  });
}

// ─── The check ───────────────────────────────────────────────────────

interface Part { id: string; options: Options; box: Rect; outline: Point[]; name: string; words: Words | null; hasWords: boolean }

const inches = (n: number, unit: PageSize["unit"]) => (unit === "mm" ? `${Math.round(n * 25.4)} mm` : `${tidy(n, 1)} in`);

/** What to call a part in a sentence: its name, its words, or what it is. */
function called(options: Options): string {
  const name = field(options, "partName"), text = `${options.text ?? ""}`.replace(/\s+/g, " ").trim();
  if (name) return name;
  if (text) return `"${text.length > 40 ? `${text.slice(0, 39).trimEnd()}…` : text}"`;
  return field(options, "slot") === "logo" ? "The logo" : isPicture(options) ? "A picture" : "A shape";
}

/** Check one page of a slate. Throws when `pageId` is not a page. */
export function checkPage(slate: { nodes: ReadonlyArray<{ options: Options }> }, pageId: string, { measure, smallestWords }: CheckOptions = {}): DesignCheck {
  const note = slate.nodes.find(({ options }) => options.id === pageId);
  const page = note && field(note.options, "page");
  if (!page) throw new Error(`${pageId} is not a page.`);
  const { width, height } = pageBox(page), printed = page.unit !== "px";
  const sheet: Rect = { ...notePos(note.options, 0), w: width, h: height };
  const smallest = smallestWords ?? (printed ? (SMALLEST.points * UNITS_PER.in) / 72 : (SMALLEST.across1080 * width) / 1080);
  const issues: DesignIssue[] = [], unchecked: DesignCheck["unchecked"] = [];
  const find = (code: DesignIssue["code"], level: DesignIssue["level"], noteIds: string[], message: string, more: Partial<DesignIssue> = {}) => issues.push({ code, level, noteIds, message, ...more });
  const skip = (noteId: string, what: DesignCheck["unchecked"][number]["what"], why: string) => {
    if (!unchecked.some((each) => each.noteId === noteId && each.what === what)) unchecked.push({ noteId, what, why });
  };

  // The parts in the order they are drawn, the last on top.
  const parts: Part[] = slate.nodes
    .filter(({ options }) => options.pageId === pageId && options.id !== pageId && !options.hidden && !options.isComment)
    .map(({ options }) => {
      const box = { ...notePos(options, 0), w: Number(options.width ?? 100), h: Number(options.height ?? 60) };
      const hasWords = !options.svgContent && Boolean(`${options.text ?? ""}`.trim());
      const words = hasWords ? wordsOf(options, box, smallest, measure) : null;
      if (hasWords && !words) skip(options.id, "words", "Its words have not been laid out, and there is nothing here to measure them with.");
      return { id: options.id, options, box, outline: outline(options, box), name: called(options), words, hasWords };
    });

  for (const part of parts) {
    const { id, options, name, words } = part, slot = field(options, "slot");

    if (slot && (slot === "words" ? !part.hasWords : !isPicture(options))) {
      find("empty_slot", "stop", [id], `${field(options, "partName") ?? "A part"} is still empty: it waits for ${slot === "words" ? "words" : slot === "logo" ? "a logo" : "a picture"}.`);
    }

    if (words && words.full > 1.005) {
      const fit = field(options, "textFit");
      // (stored at the smallest size, and still too many: they fit at none)
      const small = (fit === "shrink" || fit === "fill") && words.size < Math.min(smallest, sizeOf(options)) - 0.05;
      find("words_too_long", "stop", [id], small ? `${name} fits its box only at size ${tidy(words.size, 0)}, too small to read.` : `${name} does not fit its box.`, {
        fix: { label: "Use fewer words, or make the box larger.", operations: [] },
        ...(small && { measured: { value: tidy(words.size, 1), least: tidy(Math.min(smallest, sizeOf(options)), 1), unit: "units" as const } }),
      });
    }

    // Words and logos must be read whole; anything else may run past the page on purpose.
    const read = words?.points ?? (part.hasWords ? corners(wordArea(options, part.box), options, part.box) : slot === "logo" && isPicture(options) ? part.outline : null);
    if (read) {
      const cut = past(read, sheet), sides = keepIn(page);
      const inside = { x: sheet.x + sides.left, y: sheet.y + sides.top, w: width - sides.left - sides.right, h: height - sides.top - sides.bottom };
      const close = past(read, inside);
      const sure = !part.hasWords || Boolean(words?.known);
      if (close > SLACK && !sure) skip(id, "words", "Its box reaches past the edge that is kept clear, and how far its words reach is not known here.");
      else if (cut > SLACK) find("cut_off", "stop", [id], `The edge of the page cuts ${name}.`, { measured: { value: tidy(cut, 1), least: 0, unit: "units" } });
      else if (close > SLACK) {
        const covered = page.safe && past(read, marginOnly(page, sheet)) <= SLACK;
        find("past_safe", "warn", [id], covered ? `${name} is where the app that shows this page puts its own words and buttons.` : `${name} is closer to the edge than this page's margin.`, { measured: { value: tidy(close, 1), least: 0, unit: "units" } });
      }
    }

    checkPicture(part);
  }
  parts.forEach((part, i) => {
    if (!part.words) return;
    checkCovered(part, i);
    checkColor(part, i);
  });

  function checkPicture({ id, options, box, name }: Part) {
    if (!options.image) return;
    const [w, h] = [Number(options.imageOrigWidth ?? options.photo?.width), Number(options.imageOrigHeight ?? options.photo?.height)];
    if (!(w > 0 && h > 0)) return skip(id, "picture", "The picture's size in pixels is not stored.");
    const crop = field(options, "imageCrop") ?? { w: 1, h: 1 };
    // Slate units to a pixel of the picture, on the side it is stretched most (a filled frame shows it whole on neither).
    const stretch = Math.max(box.w / (w * crop.w), box.h / (h * crop.h));
    if (!printed) {
      const shown = 1 / stretch;
      if (shown < 0.995) find("not_sharp", "warn", [id], `${name} has fewer pixels than the place it fills, so it will look soft.`, { measured: { value: tidy(shown, 2), least: 1, unit: "ratio" } });
      return;
    }
    // At the usual 300: sharp from 200 to the inch, just enough from 150, too small below.
    const dpi = UNITS_PER.in / stretch, wanted = page!.dpi ?? 300, sharp = (wanted * 2) / 3, enough = wanted / 2;
    if (dpi >= sharp - 0.5) return;
    const largest = `${inches((w * crop.w) / sharp, page!.unit)} across`;
    const tooSmall = dpi < enough - 0.5;
    find("not_sharp", tooSmall ? "stop" : "warn", [id], tooSmall ? `${name} is too small to print at this size. It is sharp up to ${largest}.` : `${name} is just sharp enough at this size. It is at its best up to ${largest}.`, {
      measured: { value: Math.round(dpi), least: Math.round(tooSmall ? enough : sharp), unit: "dpi" },
    });
  }

  /** Parts drawn over this one's words, and other words on them. Parts of one group overlap on purpose. */
  function checkCovered({ id, options, words, name }: Part, i: number) {
    for (const other of parts.slice(i + 1)) {
      if (options.groupId && options.groupId === other.options.groupId) continue;
      // A tint laid over words does not hide them.
      const covers = isPicture(other.options) || fills(other.options).some((color) => color[3] > 0.3);
      const slack = Math.max(SLACK, words!.size * 0.08);
      const over = covers ? depth(words!.points, other.outline) : 0;
      const onWords = other.words ? depth(words!.points, other.words.points) : 0;
      if (Math.max(over, onWords) <= slack) continue;
      if (!words!.known || (over <= slack && !other.words!.known)) {
        skip(id, "words", `Its box meets ${other.name}, and how far its words reach is not known here.`);
        continue;
      }
      find("overlap", "warn", [id, other.id], over > slack ? `${other.name} covers part of ${name}.` : `${name} and ${other.name} are on top of each other.`);
    }
  }

  /** The colors behind a place, looking down from part `i`; null when a picture is among them. */
  function behind(place: Point[], i: number): Rgba[] | null {
    if (i < 0) {
      const paper = fills(note!.options).map((color) => onto(color, WHITE));
      return isPicture(note!.options) ? null : paper.length ? paper : [WHITE];
    }
    const { options, outline: edge } = parts[i];
    const met = depth(place, edge) > SLACK, whole = met && holds(edge, place);
    if (!met) return behind(place, i - 1);
    if (isPicture(options)) return null;
    const colors = fills(options);
    if (colors.length && whole && colors.every((color) => color[3] > 0.99)) return colors;
    const under = behind(place, i - 1);
    if (!under || !colors.length) return under;
    const mixed = colors.flatMap((color) => under.map((each) => onto(color, each)));
    return whole ? mixed : [...mixed, ...under];
  }

  function checkColor({ id, options, words, name }: Part, i: number) {
    const under = behind(words!.points, i);
    if (!under) return skip(id, "contrast", "It lies on a picture or a drawing, whose colors are not known here.");
    const styles: Options[] = Array.isArray(options.textLines) && options.textLines.length ? `${options.text}`.split("\n").map((_, at) => options.textLines[at] ?? {}) : [{}];
    let worst: { ratio: number; least: number } | undefined;
    for (const style of styles) {
      const color = readColor(style.color ?? options.fontColor ?? options.foregroundColor ?? DEFAULT_NOTE_STYLE.fontColor);
      if (!color) continue;
      const alpha = color[3] * (inRange(options.textOpacity, 0, 1) ? options.textOpacity : 1);
      const size = (words!.size * (Number(style.fontSize) || sizeOf(options))) / sizeOf(options);
      const bold = readFontWeight(style.weight ?? options.fontWeight) >= 700;
      const least = size >= smallest * LARGE * (bold ? 14 / 18 : 1) - 0.05 ? CONTRAST.large : CONTRAST.words;
      for (const each of under) {
        const ratio = contrast(onto([color[0], color[1], color[2], alpha], each), each);
        if (ratio < least && (!worst || ratio / least < worst.ratio / worst.least)) worst = { ratio, least };
      }
    }
    if (worst) {
      find("contrast", "warn", [id], `${name} is hard to read: its color is too close to what is behind it.`, {
        // Rounded down, so a value that fails never reads as one that passes.
        measured: { value: Math.floor(worst.ratio * 10) / 10, least: worst.least, unit: "ratio" },
      });
    }
  }

  return { ok: !issues.some((issue) => issue.level === "stop"), pageId, size: { w: page.w, h: page.h, unit: page.unit, width, height }, issues, unchecked };
}

function marginOnly(page: PageSize, sheet: Rect): Rect {
  const { safe: _, ...rest } = page, { left, top, right, bottom } = keepIn(rest);
  return { x: sheet.x + left, y: sheet.y + top, w: sheet.w - left - right, h: sheet.h - top - bottom };
}
