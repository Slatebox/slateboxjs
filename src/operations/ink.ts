/**
 * Freehand ink: a pen or highlighter stroke, drawn as a note whose outline is
 * the stroke. This module is the one place an ink value is read: what a stroke
 * may hold, the outline drawn for it (wider where the pen pressed harder), how
 * the note stores it, how it reads back, and what shape a stroke looks like
 * (tidy ink). It has no DOM, so the pen tool on the canvas, the app server and
 * an agent's plan make and read a stroke the same way.
 *
 * A stroke is a note: it is saved, shared live, undone, grouped, exported and
 * deleted like any note, with no part of its own in the slate's format. Its
 * points are kept on the note (options.ink), in the note's own box, so a
 * stroke moved or resized still reads back where it is drawn.
 */

import { pathBBox } from "../core/PathGeometry";
import { INK_TOOLS, isInkNote, type InkTool } from "./ink-note";
import { notePos } from "../core/notePos";

export { INK_TOOLS, isInkNote, type InkTool };

export const INK_LIMITS = Object.freeze({ points: 2000, minSize: 1, maxSize: 64, coordinate: 1000000 });
export const INK_DEFAULTS = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 });

/** A point: x, y and, from a pen, how hard it pressed (0 to 1; 0.5 when not known). */
export type InkPoint = [number, number, number];

/** A stroke as an operation (or the pen tool) gives it, in canvas coordinates. */
export interface InkValue {
  tool: InkTool;
  color: string;
  size: number;
  points: InkPoint[];
}

/** What an ink note stores (options.ink): points in the note's box as it was drawn (w by h). */
export interface StoredInk {
  tool: InkTool;
  size: number;
  /** x, y, pressure, x, y, pressure, ... from the box's top left. */
  points: number[];
  w: number;
  h: number;
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const round = (value: number, places = 1) => {
  const f = 10 ** places;
  return Math.round(value * f) / f;
};
const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

/**
 * A stroke value ({points, tool?, color?, size?}) read into a stroke, or a
 * sentence saying why it cannot be. points is a list of [x, y] or [x, y, pressure].
 */
export function readInkValue(value: unknown): { ok: true; ink: InkValue } | { ok: false; message: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ok: false, message: "must be an object with the stroke's points." };
  const input = value as Record<string, unknown>;
  const unknown = Object.keys(input).filter((key) => !["points", "tool", "color", "size"].includes(key));
  if (unknown.length) return { ok: false, message: `has fields it does not take: ${unknown.join(", ")}.` };
  const tool = input.tool === undefined ? "pen" : input.tool;
  if (!INK_TOOLS.includes(tool as InkTool)) return { ok: false, message: "tool must be pen or highlighter." };
  const color = input.color === undefined ? INK_DEFAULTS.color : input.color;
  if (typeof color !== "string" || !HEX.test(color)) return { ok: false, message: "color must be a hex color such as #1f2937." };
  const fallback = tool === "highlighter" ? INK_DEFAULTS.highlighterSize : INK_DEFAULTS.penSize;
  const size = input.size === undefined ? fallback : input.size;
  if (!finite(size) || size < INK_LIMITS.minSize || size > INK_LIMITS.maxSize)
    return { ok: false, message: `size must be a number from ${INK_LIMITS.minSize} to ${INK_LIMITS.maxSize}.` };
  const raw = input.points;
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > INK_LIMITS.points)
    return { ok: false, message: `points must be a list of 1 to ${INK_LIMITS.points} points, each [x, y] or [x, y, pressure].` };
  const points: InkPoint[] = [];
  for (const point of raw) {
    if (!Array.isArray(point) || point.length < 2 || point.length > 3 || !point.every(finite))
      return { ok: false, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [x, y, pressure = 0.5] = point as number[];
    if (Math.abs(x) > INK_LIMITS.coordinate || Math.abs(y) > INK_LIMITS.coordinate)
      return { ok: false, message: `each point must lie within ${INK_LIMITS.coordinate} of the origin.` };
    if (pressure < 0 || pressure > 1) return { ok: false, message: "pressure must be from 0 to 1." };
    points.push([x, y, pressure]);
  }
  return { ok: true, ink: { tool: tool as InkTool, color: color.toLowerCase(), size, points } };
}

/** Drop points closer than `min` to the one kept before them (the last point is always kept). */
export function thinInkPoints(points: InkPoint[], min = 1): InkPoint[] {
  if (points.length <= 2) return points.slice();
  const kept: InkPoint[] = [points[0]];
  for (let i = 1; i < points.length - 1; i += 1) {
    const last = kept[kept.length - 1];
    if (Math.hypot(points[i][0] - last[0], points[i][1] - last[1]) >= min) kept.push(points[i]);
  }
  kept.push(points[points.length - 1]);
  return kept;
}

/** A point's half-width: a pen's follows its pressure (half to one and a half its size), a highlighter's is even. */
const radiusAt = (tool: InkTool, size: number, pressure: number) =>
  tool === "highlighter" ? size / 2 : Math.max(0.5, (size / 2) * (0.5 + pressure));

/** Smooth the hand's wobble a little: each inner point moves toward its neighbours' middle. */
function steady(points: InkPoint[]): InkPoint[] {
  if (points.length < 3) return points;
  return points.map((point, i) => {
    if (i === 0 || i === points.length - 1) return point;
    const a = points[i - 1];
    const b = points[i + 1];
    return [(a[0] + 2 * point[0] + b[0]) / 4, (a[1] + 2 * point[1] + b[1]) / 4, point[2]] as InkPoint;
  });
}

/** The polygon around a stroke: its left side, a round end, its right side back, a round start. */
export function inkOutline(points: InkPoint[], size: number, tool: InkTool = "pen"): Array<[number, number]> {
  const pts = steady(thinInkPoints(points, Math.max(0.5, size / 8)));
  const cap = (cx: number, cy: number, r: number, from: number, steps = 8): Array<[number, number]> =>
    Array.from({ length: steps + 1 }, (_, k) => {
      const angle = from + (Math.PI * k) / steps;
      return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as [number, number];
    });
  const first = pts[0];
  const last = pts[pts.length - 1];
  // A dot: one point, or every point on top of the first.
  if (pts.length < 2 || pts.every((p) => Math.hypot(p[0] - first[0], p[1] - first[1]) < 0.5)) {
    const r = radiusAt(tool, size, first[2]);
    return [...cap(first[0], first[1], r, 0, 12), ...cap(first[0], first[1], r, Math.PI, 12).slice(1, -1)];
  }
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  pts.forEach((point, i) => {
    const before = pts[Math.max(0, i - 1)];
    const after = pts[Math.min(pts.length - 1, i + 1)];
    let tx = after[0] - before[0];
    let ty = after[1] - before[1];
    const length = Math.hypot(tx, ty) || 1;
    tx /= length;
    ty /= length;
    const r = radiusAt(tool, size, point[2]);
    left.push([point[0] - ty * r, point[1] + tx * r]);
    right.push([point[0] + ty * r, point[1] - tx * r]);
  });
  const direction = (a: InkPoint, b: InkPoint) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const endAngle = direction(pts[pts.length - 2], last) + Math.PI / 2;
  const startAngle = direction(pts[1], first) + Math.PI / 2;
  const end = cap(last[0], last[1], radiusAt(tool, size, last[2]), endAngle).slice(1, -1);
  const start = cap(first[0], first[1], radiusAt(tool, size, first[2]), startAngle).slice(1, -1);
  return [...left, ...end, ...right.reverse(), ...start];
}

/** A closed path through a polygon, smoothed with quadratic curves through the midpoints of its sides. */
export function smoothClosedPath(polygon: Array<[number, number]>, dx = 0, dy = 0): string {
  const n = polygon.length;
  if (n < 3) return "";
  const p = (i: number) => polygon[(i + n) % n];
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2 - dx, (a[1] + b[1]) / 2 - dy];
  const f = (v: number) => `${round(v, 2)}`;
  const m0 = mid(p(0), p(1));
  const parts = [`M${f(m0[0])} ${f(m0[1])}`];
  for (let i = 1; i <= n; i += 1) {
    const c = p(i);
    const m = mid(p(i), p(i + 1));
    parts.push(`Q${f(c[0] - dx)} ${f(c[1] - dy)} ${f(m[0])} ${f(m[1])}`);
  }
  return parts.join("") + "Z";
}

/** The box around a polygon. */
function bounds(polygon: Array<[number, number]>) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of polygon) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { x: minX, y: minY, width: Math.max(maxX - minX, 1), height: Math.max(maxY - minY, 1) };
}

/**
 * The note a stroke is drawn as: its box (where it sits on the canvas) and
 * the options it stores. The outline is drawn from the box's top left, so the
 * note's box is exactly the ink.
 */
export function inkNote(ink: InkValue): { x: number; y: number; width: number; height: number; options: Record<string, any> } {
  const pts = thinInkPoints(ink.points, 0.5);
  const polygon = inkOutline(pts, ink.size, ink.tool);
  // The box of the smoothed path itself (its curves sit a little inside the polygon), so the note draws it unscaled.
  const box = pathBBox(smoothClosedPath(polygon));
  const x = round(box.x, 2);
  const y = round(box.y, 2);
  const width = round(Math.max(box.width, 1), 2);
  const height = round(Math.max(box.height, 1), 2);
  const options: Record<string, any> = { x, y, width, height };
  storeInk(options, ink, { x, y, width, height }, smoothClosedPath(polygon, x, y));
  return { x, y, width, height, options };
}

/** The stored note options a stroke sets: a filled outline in the ink's color, no border, no text. */
export function storeInk(options: Record<string, any>, ink: InkValue, box: { x: number; y: number; width: number; height: number }, path: string): void {
  const flat: number[] = [];
  for (const [px, py, pressure] of thinInkPoints(ink.points, 0.5)) flat.push(round(px - box.x), round(py - box.y), round(pressure, 2));
  options.ink = { tool: ink.tool, size: ink.size, points: flat, w: box.width, h: box.height } satisfies StoredInk;
  options.text = "";
  options.shape = "custom";
  options.shapeHint = "custom";
  options.vectorPath = path;
  options.fillRule = "nonzero";
  options.textBox = null;
  options.backgroundColor = ink.color;
  options.borderWidth = 0;
  options.borderColor = ink.color;
  options.borderOpacity = 0;
  options.opacity = ink.tool === "highlighter" ? INK_DEFAULTS.highlighterOpacity : 1;
  options.filters = { vect: null, text: null };
  options.showTextTab = false;
  options.showShapeTab = false;
  options.showAITab = false;
  options.showImageTab = false;
}

/** How a stroke reads back: its tool, color, size and points where they are drawn now (the note moved or resized). */
export function readInk(options: Record<string, any>): { tool: InkTool; color: string; size: number; points: InkPoint[] } | null {
  if (!isInkNote(options)) return null;
  const ink = options.ink as StoredInk;
  const sx = finite(ink.w) && ink.w > 0 && finite(options.width) ? options.width / ink.w : 1;
  const sy = finite(ink.h) && ink.h > 0 && finite(options.height) ? options.height / ink.h : 1;
  // Stored notes keep xPos and yPos (operations/keys/node.ts); a live note's options keep x and y, which the
  // canvas draws first when a note holds both (notePos).
  const { x: ox, y: oy } = notePos(options, 0);
  const points: InkPoint[] = [];
  for (let i = 0; i + 2 < ink.points.length; i += 3) {
    const pressure = finite(ink.points[i + 2]) ? ink.points[i + 2] : 0.5;
    points.push([round(ox + ink.points[i] * sx), round(oy + ink.points[i + 1] * sy), pressure]);
  }
  return { tool: ink.tool, color: typeof options.backgroundColor === "string" ? options.backgroundColor : INK_DEFAULTS.color, size: ink.size, points };
}

/** The shapes tidy ink turns a stroke into. */
export type InkShape = "rectangle" | "ellipse" | "triangle" | "diamond" | "line";

/**
 * What a stroke looks like: a line (nearly straight), or a closed rectangle,
 * ellipse, triangle or diamond, with the box it fills; null when it looks
 * like none of them (handwriting, a squiggle), so tidy leaves it as it is.
 */
export function recognizeInk(points: InkPoint[]): { shape: InkShape; x: number; y: number; width: number; height: number; from?: [number, number]; to?: [number, number] } | null {
  const pts = thinInkPoints(points, 1);
  if (pts.length < 2) return null;
  const xy = pts.map((p) => [p[0], p[1]] as [number, number]);
  const box = bounds(xy);
  const diag = Math.hypot(box.width, box.height);
  if (diag < 12) return null;
  let length = 0;
  for (let i = 1; i < xy.length; i += 1) length += Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]);
  const first = xy[0];
  const last = xy[xy.length - 1];
  const gap = Math.hypot(last[0] - first[0], last[1] - first[1]);

  // A line: the ends are almost as far apart as the stroke is long.
  if (gap >= 0.92 * length) return { shape: "line", ...box, from: first, to: last };

  // A closed shape: the end comes back near the start.
  if (gap > Math.max(0.25 * diag, 24) || xy.length < 8) return null;
  // Too long for its box: handwriting or a scribble, not one outline.
  const perimeterBox = 2 * (box.width + box.height);
  if (length > 1.6 * perimeterBox) return null;

  // Corners: points where the stroke turns sharply, on a copy smoothed to a few dozen points.
  const step = length / 48;
  const resampled: Array<[number, number]> = [[xy[0][0], xy[0][1]]];
  let carried = 0;
  for (let i = 1; i < xy.length; i += 1) {
    let [ax, ay] = xy[i - 1];
    const [bx, by] = xy[i];
    let seg = Math.hypot(bx - ax, by - ay);
    while (seg > 0 && carried + seg >= step) {
      const t = (step - carried) / seg;
      ax += (bx - ax) * t;
      ay += (by - ay) * t;
      resampled.push([ax, ay]);
      seg = Math.hypot(bx - ax, by - ay);
      carried = 0;
    }
    carried += seg;
  }
  const n = resampled.length;
  if (n < 8) return null;
  const corners: number[] = [];
  const k = Math.max(2, Math.round(n / 16));
  for (let i = 0; i < n; i += 1) {
    const a = resampled[(i - k + n) % n];
    const b = resampled[i];
    const c = resampled[(i + k) % n];
    const v1 = [b[0] - a[0], b[1] - a[1]];
    const v2 = [c[0] - b[0], c[1] - b[1]];
    const dot = v1[0] * v2[0] + v1[1] * v2[1];
    const angle = Math.acos(Math.max(-1, Math.min(1, dot / ((Math.hypot(v1[0], v1[1]) || 1) * (Math.hypot(v2[0], v2[1]) || 1)))));
    if (angle > 0.95) corners.push(i);
  }
  // Runs of neighbouring sharp points are one corner.
  const groups: number[] = [];
  corners.forEach((index, j) => {
    if (j === 0 || index - corners[j - 1] > k) groups.push(index);
  });
  if (groups.length > 1 && groups[0] + n - groups[groups.length - 1] <= k) groups.pop();
  const count = groups.length;

  // How much of its box the outline fills: a rectangle about all of it, an ellipse about π/4, a triangle or diamond about half.
  let area = 0;
  for (let i = 0; i < n; i += 1) {
    const [ax, ay] = resampled[i];
    const [bx, by] = resampled[(i + 1) % n];
    area += ax * by - bx * ay;
  }
  const fill = Math.abs(area) / 2 / (box.width * box.height);
  const shaped = (shape: InkShape) => ({ shape, ...box });
  if (count <= 1 && fill > 0.62 && fill < 0.92) return shaped("ellipse");
  if (count === 3 && fill < 0.7) return shaped("triangle");
  if (count === 4 && fill < 0.7) {
    // A diamond's corners sit at the middle of its box's sides.
    const near = groups.filter((g) => {
      const [px, py] = resampled[g];
      const cx = box.x + box.width / 2;
      const cy = box.y + box.height / 2;
      return Math.abs(px - cx) < box.width * 0.2 || Math.abs(py - cy) < box.height * 0.2;
    }).length;
    if (near >= 3) return shaped("diamond");
  }
  if (count >= 3 && count <= 5 && fill >= 0.78) return shaped("rectangle");
  if (count <= 2 && fill > 0.62 && fill < 0.92) return shaped("ellipse");
  return null;
}

/**
 * Tidy ink: the note a pen stroke becomes when it looks like a shape. A closed
 * box, oval, triangle or diamond becomes a real note of that shape where the
 * stroke was (white, bordered in the ink's color, ready to type in); a nearly
 * straight stroke becomes a straight stroke. Null when the stroke looks like
 * none of them (handwriting, a squiggle) or is a highlighter's, which marks
 * rather than draws: tidy leaves those as they are.
 */
export function tidyInkOptions(options: Record<string, any>): Record<string, any> | null {
  const ink = readInk(options);
  if (!ink || ink.tool !== "pen") return null;
  const shape = recognizeInk(ink.points);
  if (!shape) return null;
  const kept: Record<string, any> = typeof options.groupId === "string" && options.groupId ? { groupId: options.groupId } : {};
  if (shape.shape === "line") {
    const pressure = ink.points.reduce((sum, p) => sum + p[2], 0) / ink.points.length;
    const straight = inkNote({ tool: "pen", color: ink.color, size: ink.size, points: [[...shape.from!, pressure], [...shape.to!, pressure]] });
    return { ...straight.options, ...kept };
  }
  const width = Math.max(20, round(shape.width));
  const height = Math.max(20, round(shape.height));
  return {
    ...kept,
    x: round(shape.x + (shape.width - width) / 2),
    y: round(shape.y + (shape.height - height) / 2),
    width,
    height,
    text: "",
    shape: shape.shape,
    vectorPath: shape.shape,
    shapeHint: shape.shape,
    backgroundColor: "#ffffff",
    borderColor: ink.color,
    borderWidth: Math.min(8, Math.max(1, Math.round(ink.size / 2))),
    borderOpacity: 1,
    borderStyle: "solid",
    opacity: 1,
    fontFamily: "Manrope",
    fontSize: 20,
    fontColor: "#000000",
    foregroundColor: "#000000",
    textXAlign: "middle",
    textYAlign: "middle",
    lineColor: ink.color,
    lineWidth: 3,
    filters: { vect: null, text: null },
    animations: { vect: null, text: null },
  };
}
