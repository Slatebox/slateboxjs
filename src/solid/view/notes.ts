/**
 * What a stored note looks like, read as the canvas draws it: where its words sit and how they wrap (the same wrapping,
 * core/wrapText.ts), its border, and its fill when that is more than one color. The words are laid out here and drawn on
 * the part's top face (atlas.ts).
 */
import { DEFAULT_NOTE_STYLE } from "../../core/NoteDefaults";
import { notePos } from "../../core/notePos";
import { resolveShapePath, shapePathAt } from "../../core/ShapeRegistry";
import { canvasFont, displayText, letterSpacingOf, lineHeightOf } from "../../core/Typography";
import { wrapWords } from "../../core/wrapText";
import { shapeTextBox } from "../../shapes";
import type { StoredNode } from "../types";

export interface Box { x: number; y: number; w: number; h: number }

export interface WordLine { text: string; x: number; y: number; font: string; color: string; spacing: number }
export interface Words {
  /** Where the words are, in the note's own box (from its top left, y down). */
  box: Box;
  lines: WordLine[];
  align: CanvasTextAlign;
  opacity: number;
}

export interface NoteLook extends Box {
  id: string;
  /** Degrees clockwise, as on the slate. */
  angle: number;
  text: string;
  fill: string;
  ink: string;
  border: { color: string; opacity: number; inside: number; outside: number } | null;
  /** The fill is more than one color: a gradient or a picture. */
  rich: boolean;
  options: Record<string, any>;
  /** Its box has been made as high as its words. */
  grown?: boolean;
}

const num = (value: unknown, fallback: number) => (Number.isFinite(Number(value)) && value !== null && value !== "" ? Number(value) : fallback);

/** The outline a note stores, read as the solids have it (profile.ts): what is there may be anything, and nothing of it throws. */
export const shapeOf = (o: Record<string, any>) => resolveShapePath(String(o.shape ?? "rectangle"), o.vectorPath ? String(o.vectorPath) : undefined);

export function readNote(node: StoredNode): NoteLook {
  const o = node.options, at = notePos(o, 0), w = num(o.width, 100), h = num(o.height, 60);
  const outline = shapeOf(o);
  const width = Math.max(0, num(o.borderWidth, DEFAULT_NOTE_STYLE.borderWidth)), opacity = num(o.borderOpacity, 1) * num(o.opacity, 1);
  // The canvas clips the outer half of a stretched outline's border at the note's box, and stretches the rest with it.
  const whole = !outline || Boolean(shapePathAt(outline, w, h)) || isCustom(o);
  const stretch = whole ? 1 : (w / (outline?.defaultWidth || w) + h / (outline?.defaultHeight || h)) / 2;
  const color = String(o.borderColor ?? DEFAULT_NOTE_STYLE.borderColor);
  return {
    id: String(o.id), x: at.x, y: at.y, w, h, angle: num(o.rotate?.rotationAngle, 0), text: String(o.text ?? ""),
    fill: String(o.backgroundColor ?? DEFAULT_NOTE_STYLE.backgroundColor), ink: String(o.fontColor ?? o.foregroundColor ?? DEFAULT_NOTE_STYLE.fontColor),
    border: width > 0 && opacity > 0 && color !== "transparent" && color !== "none" ? { color, opacity, inside: (width / 2) * stretch, outside: whole ? width / 2 : 0 } : null,
    rich: Boolean(o.image) || Boolean(o.fillGradient?.stops?.length) || (typeof o.backgroundColor === "string" && o.backgroundColor.includes("-")),
    options: o,
  };
}

/** Node.isCustomShape's test. */
const isCustom = (o: Record<string, any>) => o.shape === "custom" && /^[Mm]/.test(String(o.vectorPath || "").trim())
  && (o.fillRule === "evenodd" || o.fillRule === "nonzero" || o.textBox !== undefined || Boolean(o.shapeRef));

const boxes = new Map<string, Box | null>();
function textBoxOf(o: Record<string, any>): Box {
  if (o.textBox && [o.textBox.x, o.textBox.y, o.textBox.w, o.textBox.h].every(Number.isFinite)) return o.textBox;
  let found: Box | null | undefined = null;
  if (o.textBox === undefined) {
    const path = String(o.vectorPath), key = o.fillRule + path;
    if (boxes.size > 500) boxes.clear();
    if (!boxes.has(key)) boxes.set(key, path.length > 20000 ? null : shapeTextBox(path, o.fillRule || "nonzero"));
    found = boxes.get(key);
  }
  return found || { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
}

function inset(o: Record<string, any>, area: Box): Box {
  const side = (v: unknown) => { const n = Number(v); return Number.isFinite(n) ? Math.min(0.45, Math.max(0, n)) : 0; };
  const t = o.textInset || {}, l = side(t.left), r = side(t.right), top = side(t.top), b = side(t.bottom);
  return { x: area.x + area.w * l, y: area.y + area.h * top, w: area.w * (1 - l - r), h: area.h * (1 - top - b) };
}

/** The room its shape leaves for words, as a share of its box (Node.shapeTextInset). */
function room(shape: string): number {
  const name = shape.toLowerCase();
  return /diamond/.test(name) ? 0.6 : /triangle/.test(name) ? 0.55 : /star/.test(name) ? 0.5 : /ellipse|circle/.test(name) ? 0.82 : 1;
}

type Pen = Pick<CanvasRenderingContext2D, "measureText"> & { font: string };

/**
 * Whether this browser leaves a text's lines on the plain baseline. The canvas says on the <text> where its words lie
 * (Node.ts, dominant-baseline), and Safari does not hand that on to the <tspan> of each line, so it draws them higher.
 */
let raised: boolean | undefined;
function higher(): boolean {
  if (raised === undefined && typeof document !== "undefined" && document.body) {
    const [svg, text, line] = ["svg", "text", "tspan"].map((name) => document.createElementNS("http://www.w3.org/2000/svg", name));
    text.setAttribute("dominant-baseline", "central");
    text.append(line); svg.append(text); document.body.append(svg);
    raised = /^(auto|alphabetic)$/.test(getComputedStyle(line).getPropertyValue("dominant-baseline"));
    svg.remove();
  }
  return raised ?? false;
}

/** A note's words, laid out as the canvas lays them out; null when it has none to show. */
export function layWords(note: NoteLook, pen: Pen | null): Words | null {
  const o = note.options;
  if (!note.text.trim() || o.svgContent || num(o.textOpacity, 1) <= 0) return null;
  // Words with nothing round them never shrink to a low box: the canvas makes the box as high as they need, downward (Node.fitHeightToText).
  const bare = !note.grown && !note.border && !note.rich && /^(none|transparent)?$/.test(note.fill) && !isCustom(o);
  const custom = isCustom(o), share = room(String(o.shape || "rectangle"));
  const full: Box = { x: 0, y: 0, w: note.w, h: note.h };
  const area = custom
    ? inset(o, (({ x, y, w, h }) => ({ x: x * note.w, y: y * note.h, w: w * note.w, h: h * note.h }))(textBoxOf(o)))
    : inset(o, { x: (note.w * (1 - share)) / 2, y: (note.h * (1 - share)) / 2, w: note.w * share, h: note.h * share });
  const place = custom ? area : inset(o, full);
  const size = num(o.fontSize, DEFAULT_NOTE_STYLE.fontSize) || DEFAULT_NOTE_STYLE.fontSize, family = String(o.fontFamily || DEFAULT_NOTE_STYLE.fontFamily);
  const wide = Math.max(24, area.w - 14), styles: any[] | null = Array.isArray(o.textLines) && o.textLines.some((l: any) => l && typeof l === "object") ? o.textLines : null;
  const leading = lineHeightOf(o);

  interface Drawn { text: string; size: number; font: string; color: string; width: number; up: number; down: number }
  const rows: Drawn[] = [];
  displayText(note.text, o.textTransform).split("\n").forEach((words, i) => {
    const style = styles?.[i], own = num(style?.fontSize, size) || size;
    const font = canvasFont({ fontWeight: style?.weight ?? o.fontWeight, fontStyle: o.fontStyle }, own, family), spacing = letterSpacingOf(o) * own;
    if (pen) pen.font = font;
    const measure = (s: string) => (pen ? pen.measureText(s).width : s.length * own * 0.55) + spacing * Array.from(s).length;
    const metrics: Partial<TextMetrics> = pen ? pen.measureText("Mg") : {};
    const up = metrics.fontBoundingBoxAscent ?? own * 0.905, down = metrics.fontBoundingBoxDescent ?? own * 0.212;
    for (const text of words.trim() ? wrapWords(words, wide, measure).lines : [""]) rows.push({ text, size: own, font, color: style?.color || note.ink, width: measure(text), up, down });
  });

  const top = o.textYAlign === "top", bottom = o.textYAlign === "bottom", left = o.textXAlign === "left", right = o.textXAlign === "right";
  const step = (above: number, line: number) => styles
    ? (top ? 1.2 * above + 0.1 * line : bottom ? 0.35 * above + 0.95 * line : 0.65 * above + 0.65 * line)
    : leading * line;
  const steps = rows.map((row, i) => (i ? step(rows[i - 1].size, row.size) : 0)), extra = steps.reduce((a, b) => a + b, 0);
  const x = (left ? place.x + 5 : right ? place.x + place.w - 5 : place.x + place.w / 2) + num(o.textOffset?.x, 0);
  let y = (top ? place.y + 5 : bottom ? place.y + place.h - 5 - extra : place.y + place.h / 2 - extra / 2) + num(o.textOffset?.y, 0);
  // Baselines as SVG's hanging, central and alphabetic ones.
  const lines = rows.map((row, i): Drawn & { x: number; y: number } => {
    y += steps[i];
    return { ...row, x, y: bottom || higher() ? y : top ? y + row.up * 0.8 : y + (row.up - row.down) / 2 };
  });
  const shown = lines.filter((line) => line.text);
  if (!shown.length) return null;
  const w = Math.max(...shown.map((l) => l.width)), x0 = left ? x : right ? x - w : x - w / 2;
  const y0 = Math.min(...lines.map((l) => l.y - l.up)), y1 = Math.max(...lines.map((l) => l.y + l.down));
  const need = Math.ceil(y1 - y0) + 14;
  if (bare && need > note.h + 1) return layWords({ ...note, h: need, grown: true }, pen);
  // Words that do not fit are drawn smaller, about the edge they stand on (Node.fitTextToNode).
  const fit = Math.max(0.3, Math.min(1, (area.w - 12) / w, (area.h - 10) / (y1 - y0))), k = area.w > 12 && area.h > 10 && fit < 0.999 ? fit : 1;
  const cy = top ? y0 : bottom ? y1 : (y0 + y1) / 2, sx = (v: number) => x + (v - x) * k, sy = (v: number) => cy + (v - cy) * k;
  return {
    box: { x: sx(x0), y: sy(y0), w: w * k, h: (y1 - y0) * k }, align: left ? "left" : right ? "right" : "center", opacity: num(o.textOpacity, 1),
    lines: shown.map((l) => ({
      text: l.text, x: sx(l.x), y: sy(l.y), color: l.color, spacing: letterSpacingOf(o) * l.size * k,
      font: k === 1 ? l.font : l.font.replace(/(\d+(?:\.\d+)?)px/, (_, px) => `${Math.round(Number(px) * k * 1000) / 1000}px`),
    })),
  };
}

export function drawWords(pen: CanvasRenderingContext2D, words: Words): void {
  pen.textAlign = words.align;
  pen.textBaseline = "alphabetic";
  pen.globalAlpha = words.opacity;
  for (const line of words.lines) {
    pen.font = line.font;
    pen.fillStyle = line.color;
    if ("letterSpacing" in pen) (pen as any).letterSpacing = `${line.spacing}px`;
    pen.fillText(line.text, line.x, line.y);
  }
  pen.globalAlpha = 1;
}

/** The note's outline in its own box, for a note that is drawn flat. */
export function outlineOf(note: NoteLook): Path2D {
  const o = note.options, found = shapeOf(o), path = new Path2D();
  const sized = shapePathAt(found, note.w, note.h);
  if (!found || sized) { if (sized) path.addPath(new Path2D(sized.path)); else path.roundRect?.(0, 0, note.w, note.h, 4); return path; }
  const box = pathBox(found.path) ?? (([x, y, w, h]) => ({ x, y, w, h }))(found.viewBox.split(/\s+/).map(Number));
  if (box.w > 0 && box.h > 0) path.addPath(new Path2D(found.path), new DOMMatrix([note.w / box.w, 0, 0, note.h / box.h, (-box.x * note.w) / box.w, (-box.y * note.h) / box.h]));
  return path;
}

/** An outline is stretched from its own box to the note's, so its box is measured, as the canvas does. */
function pathBox(d: string): Box | null {
  try {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.setAttribute("style", "position:absolute;width:0;height:0;visibility:hidden");
    svg.append(path);
    document.body.append(svg);
    const b = path.getBBox();
    svg.remove();
    return b.width > 0 && b.height > 0 ? { x: b.x, y: b.y, w: b.width, h: b.height } : null;
  } catch { return null; }
}
