/**
 * An artwork note's drawing as areas: each filled path with its own color, where the note draws it, with the paint that
 * comes later taken out of it. Strokes, words, masks and filters have no area here and are not read; a gradient is the
 * mean of its colors.
 */
import { wound } from "./arrange";
import { boolean2d } from "./boolean2d";
import { readColor } from "./color";
import { boxLoop, flattenLoop, loopArea, loopBounds, sidesOf } from "./geom";
import { combine, loopsOf } from "./loops";
import { noteBox, noteMatrix, placeAll, readPath, regionsOf, type Matrix } from "./profile";
import type { Loop, P, Region, Rgba, StoredNode } from "./types";
import { SOLID_LIMITS } from "./units";
import { spend, TOO_MUCH } from "./work";

/**
 * One filled path of an artwork note, where the note draws it (fit, align and turn applied), in the frame of types.ts.
 * Later paint is already taken out of `regions`; a path that is wholly covered is left out, but still counted in `n`.
 */
export interface ArtworkPiece {
  /** 1 for the first filled path in paint order: the solid is `<noteId>#<n>`. */
  n: number;
  color: Rgba;
  regions: Region[];
  /** false: curves took part where paint overlaps, so `regions` is the whole path and `under` must be taken off it. */
  exact: boolean;
  /** Later paint still to take off, when not exact. */
  under: Region[];
}

const times = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
];
const SAME: Matrix = [1, 0, 0, 1, 0, 0];
const numbersIn = (text = ""): number[] => (text.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) ?? []).map(Number);

function transformOf(value = ""): Matrix {
  let out = SAME;
  for (const [, name, inner] of value.matchAll(/\b([a-zA-Z]+)\s*\(([^()]*)\)/g)) {
    const n = numbersIn(inner), [a = 0, b = 0, c = 0] = n, angle = (a * Math.PI) / 180, cos = Math.cos(angle), sin = Math.sin(angle);
    if (name === "translate") out = times(out, [1, 0, 0, 1, a, b]);
    else if (name === "scale") out = times(out, [n[0] ?? 1, 0, 0, n[1] ?? n[0] ?? 1, 0, 0]);
    else if (name === "rotate") out = times(out, [cos, sin, -sin, cos, b - b * cos + c * sin, c - b * sin - c * cos]);
    else if (name === "skewX") out = times(out, [1, 0, Math.tan(angle), 1, 0, 0]);
    else if (name === "skewY") out = times(out, [1, Math.tan(angle), 0, 1, 0, 0]);
    else if (name === "matrix" && n.length === 6) out = times(out, n as unknown as Matrix);
  }
  return out;
}

/** Definitions: what stands in them is drawn only where something uses it. */
const DEFINITIONS = /^(?:defs|clipPath|mask|pattern|linearGradient|radialGradient|filter|title|desc)$/;
type Attrs = Record<string, string | undefined>;
interface Element { name: string; attrs: Attrs; children: Element[] }

/** What a drawing may use that says what is filled where and that is not read here: such a drawing is left flat. */
const UNREAD = /^(?:style|use|switch)$/;
/**
 * The elements and attributes of some markup, a style attribute's among them (a color in a newer notation gives way to
 * the plain one beside it, as in an older browser); null when it is broken or holds what is
 * not read. Only numbers and colors are taken from it, and nothing of it is ever drawn, so it need not be cleaned.
 */
function readMarkup(markup: string): Element | null {
  const top: Element = { name: "", attrs: {}, children: [] }, open = [top];
  // (every pattern here takes time in step with the length, whatever the markup)
  const plain = markup.split("<!--").map((part, i) => (i ? part.split("-->").slice(1).join("-->") : part)).join("");
  for (const [, end, name, attributes, closed] of plain.matchAll(/<(\/?)([a-z][\w:.-]*)((?:[^<>"']|"[^<"]*"|'[^<']*')*?)(\/?)>/gi)) {
    if (UNREAD.test(name)) return null;
    if (end) { if (open.pop()!.name !== name || !open.length) return null; continue; }
    const attrs: Attrs = {};
    for (const [, key, a, b] of attributes.matchAll(/(?:^|\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[key] = a ?? b;
    for (const [, key, value] of (attrs.style ?? "").matchAll(/(?:^|;)\s*([\w-]+)\s*:([^;]*)/g)) if (!attrs[key] || !/^\s*(?:color|var|(?:ok)?l(?:ab|ch))\(/.test(value)) attrs[key] = value.trim();
    const element = { name, attrs, children: [] };
    open[open.length - 1].children.push(element);
    if (!closed) open.push(element);
  }
  return open.length === 1 && top.children.length ? top : null;
}

/** A shape as a path; null for what is no shape, or has no size. */
function pathOf(element: Element, attrs: Attrs, frame: number[]): string | null {
  const [, , wide, high] = frame, either = Math.hypot(wide, high) / Math.SQRT2;
  const read = (name: string, whole: number) => { const value = parseFloat(attrs[name] ?? ""); return !Number.isFinite(value) ? undefined : attrs[name]!.trim().endsWith("%") ? (value / 100) * whole : value; };
  const oval = (cx: number, cy: number, rx: number, ry: number) => (rx > 0 && ry > 0 ? `M${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}Z` : null);
  switch (element.name) {
    case "path": return attrs.d || null;
    case "circle": { const r = read("r", either) ?? 0; return oval(read("cx", wide) ?? 0, read("cy", high) ?? 0, r, r); }
    case "ellipse": return oval(read("cx", wide) ?? 0, read("cy", high) ?? 0, read("rx", wide) ?? 0, read("ry", high) ?? 0);
    case "polygon": case "polyline": { const n = numbersIn(attrs.points); return n.length > 5 ? `M${n.slice(0, n.length - (n.length % 2)).join(" ")}Z` : null; }
    case "rect": {
      const x = read("x", wide) ?? 0, y = read("y", high) ?? 0, w = read("width", wide) ?? 0, h = read("height", high) ?? 0;
      if (!(w > 0 && h > 0)) return null;
      const given = [read("rx", wide), read("ry", high)], rx = Math.min(given[0] ?? given[1] ?? 0, w / 2), ry = Math.min(given[1] ?? given[0] ?? 0, h / 2);
      if (!(rx > 0 && ry > 0)) return `M${x} ${y}h${w}v${h}h${-w}Z`;
      const turn = (dx: number, dy: number) => `a${rx} ${ry} 0 0 1 ${dx} ${dy}`;
      return `M${x + rx} ${y}h${w - 2 * rx}${turn(rx, ry)}v${h - 2 * ry}${turn(-rx, ry)}h${2 * rx - w}${turn(-rx, -ry)}v${2 * ry - h}${turn(rx, -ry)}Z`;
    }
    default: return null;
  }
}

/** Slate units: how far a side may be from its curve where a drawing can only be sorted out in sides. */
const FLAT = 0.02;
const straightened = (loop: Loop): Loop => (loop.every((seg) => seg.k === "L" || seg.k === "A") ? loop : sidesOf(flattenLoop(loop, FLAT)));
const allStraight = (regions: Region[]): Region[] => regions.map(({ outer, holes }) => ({ outer: straightened(outer), holes: holes.map(straightened) }));

/** svg.js throws on some broken paths; nothing is drawn of them. */
const loopsIn = (path: string): Loop[] => { try { return readPath(path).loops; } catch { return []; } };
/** A loop that adds up to no area, an even bow tie, in two parts that do: the line between them is run both ways. */
function parted(loop: Loop): Loop[] {
  if (Math.abs(loopArea(loop)) > 1e-6) return [loop];
  for (let i = 1; i < loop.length; i++) {
    const first = loop.slice(0, i), rest = loop.slice(i), a = first[0].a, b = rest[0].a;
    const two: Loop[] = [[...first, { k: "L", a: b, b: a }], [...rest, { k: "L", a, b }]];
    if (two.every((one) => Math.abs(loopArea(one)) > 1e-6)) return two;
  }
  return [];
}

/** A drawing is all of it or none: what cannot be worked out here is never just left out, or left whole. */
const giveUp = (): never => { throw TOO_MUCH; };
/** What a path fills once it is placed. One that crosses itself, as drawings do, is sorted out by how often it goes round each place. */
function fill(path: string, rule: "nonzero" | "evenodd", m: Matrix): Region[] {
  const read = regionsOf(path, rule);
  if (read.problem !== "outline_crosses") return placeAll(read.regions, times(m, [1 / read.scale, 0, 0, 1 / read.scale, 0, 0]));
  const loops = placeAll(loopsIn(path).map((outer) => ({ outer, holes: [] })), m).flatMap(({ outer }) => parted(straightened(outer)));
  return wound(loops, rule) ?? giveUp();
}

/** How many lines and curves some regions have. */
export const countOf = (regions: Region[]): number => loopsOf(regions).flat().length;

/** Two outlines taken together: exact where it can be, else in short sides. */
const settled = (kind: "union" | "both", a: Region[], b: Region[]): Region[] => combine(kind, a, b) ?? boolean2d(kind === "both" ? "intersection" : kind, allStraight(a), allStraight(b)) ?? giveUp();
/** The part of some regions that lies in others. */
function clipped(regions: Region[], clip: Region[]): Region[] {
  return clip.length ? settled("both", regions, clip) : [];
}

type Box = NonNullable<ReturnType<typeof loopBounds>>;
/** Two paints seen as one. */
const onTopOf = (top: Rgba, low: Rgba): Rgba => {
  const all = top[3] + low[3] * (1 - top[3]);
  return [0, 1, 2].map((k) => (top[k] * top[3] + low[k] * low[3] * (1 - top[3])) / all).concat(all) as Rgba;
};

interface Paint { color?: string; fill?: string; rule?: string; opacity?: string; alpha: number; clip: Array<{ id: string; m: Matrix }> }

/** The kernel takes some 3 ms for each paint it takes off another. Past this a drawing is too much. */
const MOST_UNDER = 2000;

/** The pieces of an artwork note (options.artwork and svgContent); [] when nothing in it is filled. Throws TOO_MUCH when too much of it overlaps. */
export function artworkPieces({ options }: Pick<StoredNode, "options">): ArtworkPiece[] {
  const stored = options.artwork, top = readMarkup(String(options.svgContent ?? options.svgString ?? "")), first = top?.children[0];
  // A shape from before artwork notes may be the drawing with no <svg> about it.
  const root = first?.name === "svg" && top!.children.length === 1 ? first : stored ? null : top;
  if (!root) return [];
  const viewBox: number[] = Array.isArray(stored?.viewBox) ? stored.viewBox.map(Number) : numbersIn(root.attrs.viewBox);
  const frame = viewBox.length === 4 && viewBox[2] > 0 && viewBox[3] > 0 ? viewBox : [0, 0, 100, 100];
  const byId = new Map<string, Element>();
  const list = (element: Element) => { const { id } = element.attrs; if (id) byId.set(id, element); element.children.forEach(list); };
  list(root);
  const target = (value = "") => byId.get(/^url\(\s*['"]?#([^)'"\s]+)/.exec(value.trim())?.[1] ?? "");
  const token = (attrs: Attrs, name: string): string | undefined => { const color = stored?.tokens?.[attrs[name] ?? ""]; return typeof color === "string" ? color : undefined; };

  /** A gradient's colors taken together. */
  const mean = (element: Element | undefined, seen = 0): Rgba | null => {
    if (!element || seen > 8) return null;
    const colors = element.children.filter((child) => child.name === "stop").flatMap((stop) => {
      const attrs = stop.attrs, color = readColor(token(attrs, "data-sb-token-stop") ?? attrs["stop-color"] ?? "#000");
      return color ? [[color[0], color[1], color[2], color[3] * share(attrs["stop-opacity"])]] : [];
    });
    const from = element.attrs.href ?? element.attrs["xlink:href"];
    if (!colors.length) return from ? mean(byId.get(from.replace(/^#/, "")), seen + 1) : null;
    return [0, 1, 2, 3].map((k) => colors.reduce((sum, color) => sum + color[k], 0) / colors.length) as Rgba;
  };
  const share = (value: string | undefined) => { const n = parseFloat(value ?? "1"); return Math.max(0, Math.min(1, (Number.isFinite(n) ? n : 1) / (value?.trim().endsWith("%") ? 100 : 1))); };

  const shapes: Array<{ path: string; rule: "nonzero" | "evenodd"; color: Rgba; m: Matrix; clip: Paint["clip"] }> = [], all: Array<{ path: string; m: Matrix }> = [];
  /** What takes 0 to 1 to a path's own box, for a clip in its shape's units. The box of a group is not worked out. */
  const boxOf = (path: string | null): Matrix => {
    const box = path && loopBounds(loopsIn(path));
    return box ? [box.max[0] - box.min[0], 0, 0, box.max[1] - box.min[1], ...box.min] : giveUp();
  };
  const visit = (element: Element, above: Matrix, paint: Paint) => {
    const attrs = element.attrs;
    if (DEFINITIONS.test(element.name) || attrs.display === "none") return;
    const m = element === root ? above : times(above, transformOf(attrs.transform)), clip = target(attrs["clip-path"]), path = pathOf(element, attrs, frame);
    const next: Paint = {
      color: attrs.color ?? paint.color, fill: token(attrs, "data-sb-token-fill") ?? attrs.fill ?? paint.fill, rule: attrs["fill-rule"] ?? paint.rule, opacity: attrs["fill-opacity"] ?? paint.opacity,
      alpha: paint.alpha * share(attrs.opacity), clip: clip ? [...paint.clip, { id: clip.attrs.id!, m: clip.attrs.clipPathUnits === "objectBoundingBox" ? times(m, boxOf(path)) : m }] : paint.clip,
    };
    if (path) {
      all.push({ path, m });
      const word = next.fill === "currentColor" ? next.color ?? "#000" : next.fill ?? "#000", color = word.trim().startsWith("url(") ? mean(target(word)) : readColor(word);
      const alpha = (color?.[3] ?? 0) * next.alpha * share(next.opacity) * share(options.opacity === undefined ? undefined : String(options.opacity));
      if (color && alpha > 0 && attrs.visibility !== "hidden") shapes.push({ path, rule: next.rule === "evenodd" ? "evenodd" : "nonzero", color: [color[0], color[1], color[2], alpha], m, clip: next.clip });
    }
    for (const child of element.children) visit(child, m, next);
  };
  visit(root, SAME, { alpha: 1, clip: [] });

  // Everything is worked out in the note's own box, before its turn, and put in its place at the end.
  const { width, height } = noteBox(options), place = noteMatrix(options);
  let [x, y, wide, high] = frame, fit: Matrix;
  if (stored) {
    let sx = width / wide, sy = height / high;
    if (stored.fit !== "none") sx = sy = stored.fit === "slice" ? Math.max(sx, sy) : Math.min(sx, sy);
    const align = String(stored.align ?? ""), at = (axis: "x" | "Y", room: number) => (new RegExp(`${axis}Min`).test(align) ? 0 : new RegExp(`${axis}Max`).test(align) ? room : room / 2);
    fit = [sx, 0, 0, sy, at("x", width - wide * sx) - x * sx, at("Y", height - high * sy) - y * sy];
  } else {
    // One from before artwork notes is stretched so that all it draws fills the note.
    const box = loopBounds(all.flatMap(({ path, m }) => placeAll(loopsIn(path).map((outer) => ({ outer, holes: [] })), m).map(({ outer }) => outer)));
    if (!box || !(box.max[0] > box.min[0] && box.max[1] > box.min[1])) return [];
    [x, y] = box.min; [wide, high] = [box.max[0] - x, box.max[1] - y];
    fit = [width / wide, 0, 0, height / high, (-x * width) / wide, (-y * height) / high];
  }
  const page: Region[] = [{ outer: boxLoop(0, 0, width, height), holes: [] }];
  const clips = new Map<string, Region[]>();
  const clipRegions = ({ id, m }: Paint["clip"][number]): Region[] => {
    const key = `${id} ${m}`, known = clips.get(key);
    if (known) return known;
    let sum: Region[] = [];
    const element = byId.get(id)!, attrs = element.attrs, own = times(m, transformOf(attrs.transform));
    for (const child of element.children) {
      const inner = child.attrs, path = pathOf(child, inner, frame);
      if (!path) continue;
      const one = fill(path, inner["clip-rule"] === "evenodd" ? "evenodd" : "nonzero", times(fit, times(own, transformOf(inner.transform))));
      sum = sum.length ? settled("union", sum, one) : one;
    }
    clips.set(key, sum);
    return sum;
  };

  const painted = shapes.map(({ path, rule, color, m, clip }) => {
    let regions = fill(path, rule, times(fit, m));
    for (const each of clip) regions = clipped(regions, clipRegions(each));
    const box = loopBounds(regions.map(({ outer }) => outer));
    // What runs past the note is cut at its border, as the canvas cuts it.
    if (stored && box && [0, 1].some((k) => box.min[k] < -1e-6 || box.max[k] > page[0].outer[1].b[k] + 1e-6)) regions = clipped(regions, page);
    return { color, regions, boxes: regions.map(({ outer }) => loopBounds([outer])!) };
  });
  const meet = (a: Box, b: Box) => [0, 1].every((k) => a.min[k] <= b.max[k] && b.min[k] <= a.max[k]);
  let room = MOST_UNDER, segments = 0;
  return painted.flatMap(({ color, regions: whole, boxes }, i) => {
    let regions = whole;
    const under: Region[] = [];
    spend(painted.length);
    for (const over of painted.slice(i + 1)) {
      if (!regions.length) break;
      const near = over.regions.filter((_, k) => boxes.some((box) => meet(box, over.boxes[k])));
      if (!near.length) continue;
      // Once one is not settled, the rest is left to the kernel as well.
      if (under.length) { under.push(...near); continue; }
      // The same path painted again needs no working out.
      const left = JSON.stringify(regions) === JSON.stringify(over.regions) ? [] : combine("difference", regions, near);
      if (left) regions = left; else under.push(...near);
      if (!regions.length) over.color = onTopOf(over.color, color);
    }
    if ((room -= under.length) < 0 || (segments += countOf(regions)) > 2 * SOLID_LIMITS.segmentsPerNote) giveUp();
    return regions.length ? [{ n: i + 1, color, regions: placeAll(regions, place), exact: !under.length, under: placeAll(under, place) }] : [];
  });
}
