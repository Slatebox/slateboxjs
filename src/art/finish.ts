/**
 * What makes a kind of art that kind, done by code and not asked of a model: a tile repeats with no seam, a border closes
 * round any shape, a set of icons is six drawings, a sticker has its cut edge, a scene reaches its corners. Works on
 * markup that has passed readDrawing; what it makes passes it again.
 */
import { parseArtwork } from "../operations";
import type { ArtKind } from "./kinds";
import { hexOf } from "./color";
import {
  attr, boxOf, copy, count, dropAttr, each, elements, freeId, gather, isElement, make, needed, round, setAttr, withoutIds, withoutWords, write,
  type ArtworkElement, type Box, type Child,
} from "./tree";

export interface ArtProblem {
  code: string;
  /** One plain sentence a UI can show. */
  message: string;
  /** What the model is told to put right. */
  fix: string;
}
export interface Finished {
  svg: string;
  /** A set's drawings, one by one. */
  parts?: Array<{ title: string; svg: string }>;
}
export type FinishResult = ({ ok: true } & Finished) | { ok: false; problems: ArtProblem[] };

const wrong = (code: string, message: string, ...fixes: string[]): FinishResult => ({ ok: false, problems: fixes.map((fix) => ({ code, message, fix })) });

const titleOf = (element: ArtworkElement): string | undefined => {
  const found = elements(element).find((child) => child.name === "title")?.children[0];
  return found && !isElement(found) ? found.text.replace(/\s+/g, " ").trim() || undefined : undefined;
};
const title = (text: string): ArtworkElement => make("title", {}, [{ text }]);
const move = (x: number, y: number, children: Child[]): ArtworkElement => make("g", { transform: `translate(${round(x)} ${round(y)})` }, children);
/** A finished <svg>: the size it is, its name, its definitions and what it draws. */
function page(viewBox: number[], name: string, definitions: ArtworkElement[], children: Child[]): string {
  return write(make("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: viewBox.map((n) => round(n)).join(" ") }, [title(name), ...(definitions.length ? [make("defs", {}, definitions)] : []), ...children]));
}

const meets = (a: Box, b: Box): boolean => a.x2 > b.x1 && a.x1 < b.x2 && a.y2 > b.y1 && a.y1 < b.y2;
/** The parts of an element that show inside `tile`; null when none do. */
function within(element: ArtworkElement, tile: Box, around: ArtworkElement[]): ArtworkElement | null {
  if (element.name !== "g") {
    const box = boxOf(element, around);
    return box && meets(box, tile) ? element : null;
  }
  const kept = elements(element).map((child) => within(child, tile, [...around, { ...element, children: [] }])).filter((child): child is ArtworkElement => child !== null);
  return kept.length ? { ...element, children: kept } : null;
}

/**
 * Shapes made to repeat: whatever runs over an edge of the tile is drawn again on the opposite side, right above the
 * original so nothing changes places. What already spans the tile in a direction needs no copy that way.
 */
function wrapped(children: ArtworkElement[], tile: Box, across: boolean, down: boolean): ArtworkElement[] {
  const [w, h] = [tile.x2 - tile.x1, tile.y2 - tile.y1];
  const slack = 0.5;
  const shifts = (from: number, to: number, start: number, size: number): number[] => {
    if (from <= start + slack && to >= start + size - slack) return [0];
    return [0, ...(from < start - slack ? [size] : []), ...(to > start + size + slack ? [-size] : [])];
  };
  return children.flatMap((child) => {
    const plain = child.name === "g" && !["transform", "clip-path", "mask", "filter", "opacity"].some((name) => attr(child, name) !== undefined);
    if (plain) return [{ ...child, children: wrapped(elements(child), tile, across, down) }];
    const box = boxOf(child);
    if (!box) return [child];
    const copies = (across ? shifts(box.x1, box.x2, tile.x1, w) : [0]).flatMap((dx) => (down ? shifts(box.y1, box.y2, tile.y1, h) : [0]).map((dy) => [dx, dy]));
    return [child, ...copies.filter(([dx, dy]) => dx || dy).flatMap(([dx, dy]) => {
      const seen = within(copy(child), { x1: tile.x1 - dx, y1: tile.y1 - dy, x2: tile.x2 - dx, y2: tile.y2 - dy }, []);
      return seen ? [move(dx, dy, [withoutIds(seen)])] : [];
    })];
  });
}

const INHERITED = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-dasharray", "color"];
/** What an element says for everything in it, said by each of them instead, so they can be taken out of it. */
function handDown(element: ArtworkElement): ArtworkElement[] {
  const said = element.attrs.filter(([name]) => INHERITED.includes(name));
  for (const child of elements(element)) for (const [name, value] of said) if (attr(child, name) === undefined) child.attrs.push([name, value]);
  return elements(element);
}

interface Sheet {
  root: ArtworkElement;
  box: [number, number, number, number];
  frame: Box;
  definitions: ArtworkElement[];
  name: string;
}
function open(svg: string): Sheet | null {
  const root = parseArtwork(svg);
  if (!root) return null;
  const box = (attr(root, "viewBox") ?? "").trim().split(/[\s,]+/).map(Number) as [number, number, number, number];
  const frame = { x1: box[0], y1: box[1], x2: box[0] + box[2], y2: box[1] + box[3] };
  const name = titleOf(root) ?? "Drawing";
  handDown(root);
  return { root, box, frame, definitions: gather(root, frame), name };
}

/** A tile repeated over a frame `aspect` wide for each 1 high, `repeats` times along its longer side. */
function pattern({ root, box, frame, definitions, name }: Sheet, aspect: number, repeats: number): FinishResult {
  const [x, y, w, h] = box;
  if (Math.max(w / h, h / w) > 2) return wrong("bad_tile", "The pattern's tile had an unusable size.", "The tile is too long; use the viewBox 0 0 400 400.");
  // a group round everything is taken off, so that each motif stands on its own
  const shapes = elements(withoutWords(root)).flatMap((shape) => {
    const at = shape.name === "g" && elements(shape).length > 2 && shape.attrs.every(([key]) => key === "id" || INHERITED.includes(key)) ? boxOf(shape) : null;
    return at && at.x2 - at.x1 > w * 0.7 && at.y2 - at.y1 > h * 0.7 ? handDown(shape) : [shape];
  });
  const motifs = shapes.filter((shape) => { const at = boxOf(shape); return at && !(at.x1 <= frame.x1 + 1 && at.y1 <= frame.y1 + 1 && at.x2 >= frame.x2 - 1 && at.y2 >= frame.y2 - 1); });
  if (motifs.length < 3) return wrong("bad_tile", "The pattern had too little in it to repeat well.", "Draw at least six motifs, each in a group of its own directly inside the svg, over one plain background rect.");
  const tile = wrapped(shapes, frame, true, true);
  const long = Math.max(w, h) * repeats;
  const [width, height] = aspect >= 1 ? [long, long / aspect] : [long * aspect, long];
  const id = freeId("tile", definitions);
  const drawn = make("pattern", { id, patternUnits: "userSpaceOnUse", x, y, width: w, height: h }, tile);
  return { ok: true, svg: page([0, 0, width, height], name, [...definitions, drawn], [make("rect", { x: 0, y: 0, width: round(width), height: round(height), fill: `url(#${id})` })]) };
}

/** The part with an id, saying itself what the groups round it say for it, so it can stand on its own. */
function byId(root: ArtworkElement, id: string): ArtworkElement | null {
  if (attr(root, "id") === id) return root;
  for (const child of elements(root)) {
    const found = byId(child, id);
    if (!found) continue;
    if (root.name === "g") for (const [name, value] of root.attrs) if (INHERITED.includes(name) && attr(found, name) === undefined) found.attrs.push([name, value]);
    return found;
  }
  return null;
}

/** A corner and a stretch of edge made into a border round a frame, whole repeats on every side. thick: its depth as a share of the shorter side. */
function border({ root, definitions, name }: Sheet, aspect: number, thick: number): FinishResult {
  const [corner, edge] = [byId(root, "corner"), byId(root, "edge")];
  const said = "The border was not in the two pieces it is made from.";
  if (!corner || !edge) return wrong("bad_border", said, 'Draw exactly two groups directly inside the svg, <g id="corner"> in x 0 to 100 and <g id="edge"> in x 100 to 200, both y 0 to 100.');
  const [atCorner, atEdge] = [boxOf(corner), boxOf(edge)];
  const fixes = [
    ...(!atCorner || atCorner.x1 < -6 || atCorner.y1 < -6 || atCorner.x2 > 112 || atCorner.y2 > 112 ? ["The corner leaves its square; keep it within x 0 to 100 and y 0 to 100."] : []),
    ...(!atEdge || atEdge.y1 < -6 || atEdge.y2 > 100 ? ["The edge leaves its square; keep it within y 0 to 85."] : []),
    ...(atEdge && atEdge.x2 - atEdge.x1 < 60 ? ["The edge has gaps; make it reach from x 100 to x 200 so that it joins up when repeated."] : []),
    ...(count(corner) * 4 > 420 ? ["The corner has too many parts; use at most 60 shapes."] : []),
  ];
  if (fixes.length) return wrong("bad_border", said, ...fixes);
  const short = 100 / thick;
  const [width, height] = aspect >= 1 ? [short * aspect, short] : [short, short / aspect];
  const id = freeId("edge-run", definitions);
  const strip = wrapped([withoutIds(withoutWords(copy(edge)))], { x1: 100, y1: 0, x2: 200, y2: 100 }, true, false);
  const run = make("pattern", { id, patternUnits: "userSpaceOnUse", x: 0, y: 0, width: 100, height: 100 }, [move(-100, 0, strip)]);
  const side = (length: number): ArtworkElement[] => {
    const free = length - 200;
    if (free <= 0) return [];
    const times = Math.max(1, Math.round(free / 100));
    // half a unit under each corner, so no hairline shows where they meet
    return [make("g", { transform: `translate(100 0) scale(${round(free / (times * 100), 4)} 1)` }, [make("rect", { x: -0.5, y: 0, width: times * 100 + 1, height: 100, fill: `url(#${id})` })])];
  };
  const pieces = [[0, 0, 0, width], [90, width, 0, height], [180, width, height, width], [270, 0, height, height]];
  const turned = (turn: number, x: number, y: number, children: Child[]) => make("g", { transform: `translate(${round(x)} ${round(y)}) rotate(${turn})` }, children);
  const drawn = [
    ...pieces.map(([turn, x, y, length]) => turned(turn, x, y, side(length))),
    ...pieces.map(([turn, x, y]) => turned(turn, x, y, [withoutIds(withoutWords(copy(corner)))])),
  ].filter((group) => group.children.length);
  return { ok: true, svg: page([0, 0, width, height], name, [...definitions, run], drawn) };
}

export const ICONS = 6;
/** Six groups in their squares made into six drawings of one size, and the sheet that shows them together. */
function icons({ root, box, definitions, name }: Sheet): FinishResult {
  const said = "The set did not come out as six icons.";
  const groups = Array.from({ length: ICONS }, (_, i) => byId(root, `icon-${i + 1}`));
  const missing = groups.flatMap((group, i) => (group && boxOf(group) ? [] : [`icon-${i + 1}`]));
  if (missing.length) return wrong("bad_set", said, `The set lacks ${missing.join(", ")}: draw six groups directly inside the svg, with the ids icon-1 to icon-6.`);
  const cell = Math.min(box[2] / 3, box[3] / 2);
  const sizes: number[] = [];
  const fixes: string[] = [];
  const parts = (groups as ArtworkElement[]).map((group, i) => {
    const at = boxOf(group) as Box;
    const [x, y] = [box[0] + (i % 3) * cell, box[1] + Math.floor(i / 3) * cell];
    if (at.x1 < x - 4 || at.y1 < y - 4 || at.x2 > x + cell + 4 || at.y2 > y + cell + 4) fixes.push(`icon-${i + 1} leaves its square, x ${x} to ${x + cell} and y ${y} to ${y + cell}.`);
    const size = Math.max(at.x2 - at.x1, at.y2 - at.y1);
    sizes.push(size);
    const says = titleOf(group) ?? `Icon ${i + 1}`;
    const own = withoutWords(copy(group));
    dropAttr(own, "id");
    // centered in a square of its own, with the same margin as its neighbors
    const side = cell;
    return { title: says, svg: page([(at.x1 + at.x2 - side) / 2, (at.y1 + at.y2 - side) / 2, side, side], says, needed(own, definitions).map(copy), [own]) };
  });
  if (Math.min(...sizes) < Math.max(...sizes) * 0.6) fixes.push("The icons differ in size; make each fill 72 units of its square on its longer side.");
  if (fixes.length) return wrong("bad_set", said, ...fixes);
  return { ok: true, svg: page(box, name, definitions, elements(withoutWords(root))), parts };
}

const hardAlpha = (gain: number, from: number) => `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 ${gain} ${from}`;
/** One thing with a white edge cut round its outline and a soft shadow under it. edge: the white's width as a share of the longer side. */
function sticker({ root, definitions, name }: Sheet, edge: number): FinishResult {
  const shapes = elements(withoutWords(root));
  const at = boxOf(make("g", {}, shapes));
  if (!at) return wrong("blank", "The drawing came out empty.", "Nothing shows inside the frame.");
  const long = Math.max(at.x2 - at.x1, at.y2 - at.y1);
  const cut = long * edge;
  const id = freeId("cut", definitions);
  // The outline is the drawing's own shape spread out by a blur and cut hard again, so it is round everywhere and closes
  // small gaps. A soft shadow in the drawing is let go first (it is under half solid), or the cut would follow it.
  const filter = make("filter", { id, filterUnits: "userSpaceOnUse", x: round(at.x1 - cut * 2.4), y: round(at.y1 - cut * 2.4), width: round(at.x2 - at.x1 + cut * 4.8), height: round(at.y2 - at.y1 + cut * 4.8), "color-interpolation-filters": "sRGB" }, [
    make("feColorMatrix", { in: "SourceGraphic", type: "matrix", values: hardAlpha(6, -2.5), result: "solid" }),
    make("feGaussianBlur", { in: "solid", stdDeviation: round(Math.min(50, cut / 1.55)), result: "spread" }),
    make("feColorMatrix", { in: "spread", type: "matrix", values: hardAlpha(40, -2), result: "edge" }),
    make("feDropShadow", { in: "edge", dx: 0, dy: round(cut * 0.22), stdDeviation: round(cut * 0.28), "flood-color": "#1d1a16", "flood-opacity": 0.3, result: "lifted" }),
    make("feMerge", {}, [make("feMergeNode", { in: "lifted" }), make("feMergeNode", { in: "SourceGraphic" })]),
  ]);
  const room = cut * 1.9;
  return { ok: true, svg: page([at.x1 - room, at.y1 - room, at.x2 - at.x1 + room * 2, at.y2 - at.y1 + room * 2], name, [...definitions, filter], [make("g", { filter: `url(#${id})` }, shapes)]) };
}

/** A scene reaches its corners: a rounded frame it was cut to is made square. */
function scene({ root, frame, definitions, name, box }: Sheet): FinishResult {
  const [w, h] = [box[2], box[3]];
  const whole = (rect: ArtworkElement): boolean => {
    const [x, y, width, height] = ["x", "y", "width", "height"].map((key) => parseFloat(attr(rect, key) ?? "0"));
    return rect.name === "rect" && width >= w * 0.9 && height >= h * 0.9 && x <= frame.x1 + w * 0.06 && y <= frame.y1 + h * 0.06;
  };
  const square = (rect: ArtworkElement) => {
    dropAttr(rect, "rx", "ry");
    for (const [key, value] of Object.entries({ x: frame.x1, y: frame.y1, width: w, height: h })) setAttr(rect, key, String(value));
  };
  for (const def of definitions) if (def.name === "clipPath" || def.name === "mask") elements(def).filter(whole).forEach(square);
  const shapes = elements(withoutWords(root));
  each(root, (element) => { if (whole(element)) square(element); });
  // the first thing painted over the whole frame, looked for inside groups that paint in place
  const grounds = (element: ArtworkElement): boolean => elements(element).some((child) => (child.name === "g" && attr(child, "transform") === undefined ? grounds(child)
    : attr(child, "fill") !== "none" && (() => { const at = boxOf(child); return Boolean(at && at.x1 <= frame.x1 + 1 && at.y1 <= frame.y1 + 1 && at.x2 >= frame.x2 - 1 && at.y2 >= frame.y2 - 1); })()));
  const covered = shapes.reduce<Box | null>((sum, shape) => { const at = boxOf(shape); return at && sum ? { x1: Math.min(at.x1, sum.x1), y1: Math.min(at.y1, sum.y1), x2: Math.max(at.x2, sum.x2), y2: Math.max(at.y2, sum.y2) } : at ?? sum; }, null);
  if (!grounds(root) && !(covered && covered.x1 <= frame.x1 + 1 && covered.y1 <= frame.y1 + 1 && covered.x2 >= frame.x2 - 1 && covered.y2 >= frame.y2 - 1))
    return wrong("open_edges", "The scene did not reach its edges.", "The scene leaves part of the frame unpainted; start with a rect that covers the whole viewBox.");
  return { ok: true, svg: page(box, name, definitions, shapes) };
}

/** Whether a drawing is painted to its edges: a plain rect as large as its frame, straight in it or in groups that paint in place. */
export function fillsFrame(svg: string): boolean {
  const root = parseArtwork(svg);
  if (!root) return false;
  const [x, y, w, h] = (attr(root, "viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
  const painted = (element: ArtworkElement): boolean => elements(element).some((child) => {
    if (["transform", "clip-path", "mask", "filter", "opacity"].some((name) => attr(child, name) !== undefined)) return false;
    if (child.name === "g") return painted(child);
    const at = child.name === "rect" && attr(child, "fill") !== "none" && !attr(child, "rx") && !attr(child, "ry") ? boxOf(child) : null;
    return Boolean(at && at.x1 <= x + 1 && at.y1 <= y + 1 && at.x2 >= x + w - 1 && at.y2 >= y + h - 1);
  });
  return painted(root);
}

/** A mark is flat and simple, or it is a picture. */
function logo({ root, definitions, name, box }: Sheet): FinishResult {
  const shapes = elements(withoutWords(root));
  const colors = new Set<string>();
  let parts = 0;
  each(root, (element) => {
    if (["path", "rect", "circle", "ellipse", "polygon", "polyline", "line"].includes(element.name)) parts += 1;
    for (const paint of ["fill", "stroke"]) { const hex = hexOf(attr(element, paint)); if (hex) colors.add(hex); }
  });
  const fixes = [
    ...(definitions.some((def) => /Gradient$|^filter$|^pattern$/.test(def.name)) ? ["The mark has gradients, blurs or patterns; use flat colors only."] : []),
    ...(parts > 16 ? [`The mark has ${parts} shapes; use at most 10.`] : []),
    ...(colors.size > 4 ? [`The mark has ${colors.size} colors; use at most three.`] : []),
  ];
  if (fixes.length) return wrong("not_a_mark", "The mark was too detailed to be a logo.", ...fixes);
  return { ok: true, svg: page(box, name, definitions, shapes) };
}

export interface FinishOptions {
  /** Width / height of where it goes. */
  aspect?: number;
  /** pattern: tiles along the longer side. */
  repeats?: number;
  /** border: its depth as a share of the shorter side. */
  thick?: number;
  /** sticker: the white edge as a share of the longer side. */
  edge?: number;
}

/** Make a checked drawing the kind it was asked for. */
export function finishArt(kind: ArtKind, svg: string, { aspect = 1, repeats = 3, thick = 0.2, edge = 0.03 }: FinishOptions = {}): FinishResult {
  const sheet = open(svg);
  if (!sheet) return wrong("not_allowed", "The drawing could not be read.", "The drawing could not be read.");
  const shape = Math.min(5, Math.max(0.2, Number.isFinite(aspect) && aspect > 0 ? aspect : 1));
  if (kind === "pattern") return pattern(sheet, shape, Math.min(12, Math.max(1, repeats)));
  if (kind === "border") return border(sheet, shape, Math.min(0.35, Math.max(0.06, thick)));
  if (kind === "icons") return icons(sheet);
  if (kind === "sticker") return sticker(sheet, Math.min(0.12, Math.max(0.005, edge)));
  if (kind === "scene") return scene(sheet);
  if (kind === "logo") return logo(sheet);
  return { ok: true, svg };
}

/** The same art cut to the shape of the note it fills, when that is round or has round corners. */
export function cutToShape(svg: string, shape: unknown): string {
  const name = String(shape ?? "").toLowerCase();
  if (!["circle", "ellipse", "roundedrectangle"].includes(name)) return svg;
  const sheet = open(svg);
  if (!sheet) return svg;
  const [x, y, w, h] = sheet.box;
  const id = freeId("shape", sheet.definitions);
  const mark = name === "roundedrectangle" ? make("rect", { x, y, width: w, height: h, rx: round(Math.min(w, h) * 0.1) }) : make("ellipse", { cx: x + w / 2, cy: y + h / 2, rx: w / 2, ry: h / 2 });
  return page(sheet.box, sheet.name, [...sheet.definitions, make("clipPath", { id }, [mark])], [make("g", { "clip-path": `url(#${id})` }, elements(withoutWords(sheet.root)))]);
}
