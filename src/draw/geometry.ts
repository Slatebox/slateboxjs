/**
 * Where a drawing's parts are, without a DOM: enough to tell a picture that fills its frame from a speck in a corner.
 * A curve is measured by its control points, so a box is never too small and is sometimes a little large.
 */
import type { ArtworkElement } from "../operations/artwork-sanitize";

export interface Box {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** a b c d e f, as in SVG's matrix(). */
type Matrix = [number, number, number, number, number, number];
const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

const times = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

const numbersIn = (text: string): number[] => (text.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []).map(Number);

function transformOf(value: string | undefined): Matrix {
  let out = IDENTITY;
  if (!value) return out;
  for (const [, name, inner] of value.matchAll(/([a-zA-Z]+)\s*\(([^)]*)\)/g)) {
    const n = numbersIn(inner);
    const rad = ((n[0] || 0) * Math.PI) / 180;
    if (name === "translate") out = times(out, [1, 0, 0, 1, n[0] || 0, n[1] || 0]);
    else if (name === "scale") out = times(out, [n[0] ?? 1, 0, 0, n[1] ?? n[0] ?? 1, 0, 0]);
    else if (name === "rotate") {
      const [cx, cy] = [n[1] || 0, n[2] || 0];
      const turn: Matrix = [Math.cos(rad), Math.sin(rad), -Math.sin(rad), Math.cos(rad), 0, 0];
      out = times(times(times(out, [1, 0, 0, 1, cx, cy]), turn), [1, 0, 0, 1, -cx, -cy]);
    } else if (name === "skewX") out = times(out, [1, 0, Math.tan(rad), 1, 0, 0]);
    else if (name === "skewY") out = times(out, [1, Math.tan(rad), 0, 1, 0, 0]);
    else if (name === "matrix" && n.length === 6) out = times(out, n as Matrix);
  }
  return out;
}

const PARAMS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

/**
 * The points a path passes through or is pulled toward; null when the path cannot be read. Arc flags may be written
 * without spaces ("a5 5 0 015 5"), as SVG allows.
 */
export function pathPoints(path: string): Array<[number, number]> | null {
  const d = path.trim();
  const points: Array<[number, number]> = [];
  const number = /[\s,]*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/y;
  const flag = /[\s,]*([01])/y;
  const letter = /[\s,]*([MmLlHhVvCcSsQqTtAaZz])/y;
  let at = 0;
  let command = "";
  let [x, y, startX, startY] = [0, 0, 0, 0];
  const take = (re: RegExp): string | null => {
    re.lastIndex = at;
    const found = re.exec(d);
    if (!found) return null;
    at = re.lastIndex;
    return found[1];
  };
  while (at < d.length) {
    const next = take(letter);
    if (next) command = next;
    else if (!command || /z/i.test(command)) return null;
    const kind = command.toUpperCase();
    if (!points.length && kind !== "M") return null;
    const n: number[] = [];
    for (let i = 0; i < PARAMS[kind]; i++) {
      const read = take(kind === "A" && (i === 3 || i === 4) ? flag : number);
      if (read === null || !Number.isFinite(Number(read))) return null;
      n.push(Number(read));
    }
    const relative = command !== kind;
    const [ox, oy] = relative ? [x, y] : [0, 0];
    if (kind === "Z") [x, y] = [startX, startY];
    else if (kind === "H") x = ox + n[0];
    else if (kind === "V") y = oy + n[0];
    else if (kind === "A") {
      const [toX, toY] = [ox + n[5], oy + n[6]];
      // An arc stays within its diameter of the middle of its ends.
      const reach = Math.max(Math.abs(n[0]), Math.abs(n[1]));
      const half = Math.hypot(toX - x, toY - y) / 2;
      const bulge = n[3] ? 2 * Math.max(reach, half) : Math.min(reach, half);
      const [midX, midY] = [(x + toX) / 2, (y + toY) / 2];
      points.push([midX - bulge, midY - bulge], [midX + bulge, midY + bulge]);
      [x, y] = [toX, toY];
    } else {
      for (let i = 0; i < n.length; i += 2) points.push([ox + n[i], oy + n[i + 1]]);
      [x, y] = points[points.length - 1];
    }
    if (kind === "M") {
      [startX, startY] = [x, y];
      command = relative ? "l" : "L";
    }
    points.push([x, y]);
  }
  return points.length ? points : null;
}

const attrsOf = (element: ArtworkElement) => Object.fromEntries(element.attrs) as Record<string, string | undefined>;

/** Definitions: what stands in them is drawn only where something uses it. */
const DEFINITIONS = new Set(["defs", "clipPath", "mask", "pattern", "linearGradient", "radialGradient", "filter"]);

function pointsOf(element: ArtworkElement, attrs: Record<string, string | undefined>, frame: Box): Array<[number, number]> | null | undefined {
  const num = (name: string, whole = 0): number => {
    const raw = attrs[name];
    const value = parseFloat(raw ?? "0");
    if (!Number.isFinite(value)) return 0;
    return raw?.trim().endsWith("%") ? (value / 100) * whole : value;
  };
  const [w, h] = [frame.x2 - frame.x1, frame.y2 - frame.y1];
  switch (element.name) {
    case "path":
      return pathPoints(attrs.d ?? "");
    case "rect": {
      const [x, y, width, height] = [num("x", w), num("y", h), num("width", w), num("height", h)];
      return width > 0 && height > 0 ? [[x, y], [x + width, y], [x, y + height], [x + width, y + height]] : null;
    }
    case "circle":
    case "ellipse": {
      const [cx, cy] = [num("cx", w), num("cy", h)];
      const [rx, ry] = element.name === "circle" ? [num("r", w), num("r", w)] : [num("rx", w), num("ry", h)];
      return rx > 0 && ry > 0 ? [[cx - rx, cy - ry], [cx + rx, cy - ry], [cx - rx, cy + ry], [cx + rx, cy + ry]] : null;
    }
    case "line":
      return [[num("x1", w), num("y1", h)], [num("x2", w), num("y2", h)]];
    case "polyline":
    case "polygon": {
      const n = numbersIn(attrs.points ?? "");
      const points: Array<[number, number]> = [];
      for (let i = 0; i + 1 < n.length; i += 2) points.push([n[i], n[i + 1]]);
      return points.length > 1 ? points : null;
    }
    default:
      return undefined;
  }
}

const invisible = (value: string | undefined) => value !== undefined && (value.trim() === "none" || value.trim() === "transparent");
const zero = (value: string | undefined) => value !== undefined && parseFloat(value) === 0;

export interface Measured {
  /** What is drawn inside the frame, or null when nothing is. */
  box: Box | null;
  /** Shapes that show. */
  shown: number;
  /** Shapes whose geometry could not be read. */
  unreadable: number;
}

/** Measure what a parsed drawing shows inside `frame` (its viewBox). */
export function measure(root: ArtworkElement, frame: Box): Measured {
  const out: Measured = { box: null, shown: 0, unreadable: 0 };
  const visit = (element: ArtworkElement, matrix: Matrix, paint: { fill?: string; stroke?: string }) => {
    if (DEFINITIONS.has(element.name)) return;
    const attrs = attrsOf(element);
    if (attrs.display === "none" || attrs.visibility === "hidden" || zero(attrs.opacity)) return;
    const here = times(matrix, transformOf(attrs.transform));
    const next = { fill: attrs.fill ?? paint.fill, stroke: attrs.stroke ?? paint.stroke };
    const points = pointsOf(element, attrs, frame);
    if (points === null) out.unreadable += 1;
    else if (points) {
      const filled = element.name !== "line" && !invisible(next.fill) && !zero(attrs["fill-opacity"]);
      const stroked = next.stroke !== undefined && !invisible(next.stroke) && !zero(attrs["stroke-width"]) && !zero(attrs["stroke-opacity"]);
      if (filled || stroked) {
        const box: Box = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
        for (const [px, py] of points) {
          const x = here[0] * px + here[2] * py + here[4];
          const y = here[1] * px + here[3] * py + here[5];
          box.x1 = Math.min(box.x1, x);
          box.y1 = Math.min(box.y1, y);
          box.x2 = Math.max(box.x2, x);
          box.y2 = Math.max(box.y2, y);
        }
        const seen: Box = { x1: Math.max(box.x1, frame.x1), y1: Math.max(box.y1, frame.y1), x2: Math.min(box.x2, frame.x2), y2: Math.min(box.y2, frame.y2) };
        if (seen.x2 >= seen.x1 && seen.y2 >= seen.y1) {
          out.shown += 1;
          out.box = out.box
            ? { x1: Math.min(out.box.x1, seen.x1), y1: Math.min(out.box.y1, seen.y1), x2: Math.max(out.box.x2, seen.x2), y2: Math.max(out.box.y2, seen.y2) }
            : seen;
        }
      }
    }
    for (const child of element.children) if (!("text" in child)) visit(child, here, next);
  };
  visit(root, IDENTITY, {});
  return out;
}
