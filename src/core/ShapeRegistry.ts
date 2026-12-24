/**
 * ShapeRegistry.ts - Named shape definitions with SVG path data
 *
 * Provides a registry of named shapes that can be used as node backgrounds.
 * Each shape provides an SVG path string, default dimensions, and metadata.
 */

import { outlineSamples } from "./PathGeometry";
import { sharedShapes } from "./sharedRegistries";

export interface ShapeDefinition {
  /** SVG path data string (d attribute) */
  path: string;
  /** Default width for the shape */
  defaultWidth: number;
  /** Default height for the shape */
  defaultHeight: number;
  /** Whether this shape uses rx/ry for rounded corners */
  hasRounding?: boolean;
  /** ViewBox for the path (minX minY width height) */
  viewBox: string;
  /**
   * Draw the outline at a node's own size, in its pixel space (viewBox
   * `0 0 width height`). A shape with this is redrawn at every size instead of
   * stretching `path`, so parts that must keep their size (a rounded
   * rectangle's corners) stay exact however wide or tall the node is.
   */
  pathAt?: (width: number, height: number) => string;
}

/** The corner radius of a "roundedrectangle", in pixels, at every size. */
export const ROUNDED_RECT_RADIUS = 10;

const num = (n: number) => String(Math.round(n * 1000) / 1000);

/**
 * A rectangle `width` x `height` with circular corners of radius `radius`
 * (clamped to half the shorter side), drawn as elliptical-arc commands whose
 * two radii are equal, so each corner is a precise quarter circle.
 */
export function roundedRectPath(
  width: number,
  height: number,
  radius: number = ROUNDED_RECT_RADIUS
): string {
  const w = Math.max(0, Number(width) || 0);
  const h = Math.max(0, Number(height) || 0);
  const r = Math.max(0, Math.min(Number(radius) || 0, w / 2, h / 2));
  if (!r) return `M 0 0 H ${num(w)} V ${num(h)} H 0 Z`;
  const R = num(r);
  const arc = (x: number, y: number) => `A ${R} ${R} 0 0 1 ${num(x)} ${num(y)}`;
  return [
    `M ${R} 0`,
    `H ${num(w - r)}`,
    arc(w, r),
    `V ${num(h - r)}`,
    arc(w - r, h),
    `H ${R}`,
    arc(0, h - r),
    `V ${R}`,
    arc(r, 0),
    "Z",
  ].join(" ");
}

/**
 * The outline of `def` for a node `width` x `height`, with the viewBox to draw
 * it in. A size-aware shape (`pathAt`) is drawn in the node's pixel space;
 * any other shape returns null and is stretched from its own path as before.
 */
export function shapePathAt(
  def: ShapeDefinition | undefined,
  width: number,
  height: number
): { path: string; viewBox: string } | null {
  if (!def?.pathAt) return null;
  const w = Number(width), h = Number(height);
  if (!(w > 0) || !(h > 0)) return null;
  return { path: def.pathAt(w, h), viewBox: `0 0 ${num(w)} ${num(h)}` };
}

// ─── Named shape definitions ─────────────────────────────────────────

// One registry per page or process, shared by every copy of the package (sharedRegistries.ts): a shape registered
// through one copy draws through another. Each copy puts the same built-in shapes in as it loads.
const shapes = sharedShapes as Map<string, ShapeDefinition>;

// Rectangle (basic - handled natively by SVG.js rect, but registered for completeness)
shapes.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

/**
 * The app's shape pickers (the note toolbar, Add, the shape pane) give a rounded
 * rectangle as their 24px icon's path, "M7 4a3 3 0 0 0-3 3v10…", scaled to the
 * note: a 16 x 16 box with corners 3/16 of its side. Stored as the note's raw
 * vectorPath, it was stretched with the note, so a wide note's corners became
 * long ellipses. That outline, in any encoding (arcs, or the cubics an Add
 * converts them to) and at any scale or place, is drawn as "roundedrectangle".
 */
const PICKER_CORNER = 3 / 16;
const recognised = new Map<string, boolean>();

/** Whether `path` is the app pickers' rounded rectangle outline (see PICKER_CORNER). */
export function isPickerRoundedRect(path: string): boolean {
  const key = String(path || "").trim();
  if (!key) return false;
  const known = recognised.get(key);
  if (known !== undefined) return known;
  let found = false;
  try {
    found = matchesRoundedOutline(key, PICKER_CORNER);
  } catch {
    // Not an outline that can be read.
  }
  if (recognised.size > 500) recognised.clear();
  recognised.set(key, found);
  return found;
}

/**
 * One closed outline that is a box whose corners are quarter ellipses `corner`
 * of its width and height, every point within 1.2% of it, reaching all four
 * sides and all four corners. A plain box, a pill, a circle or any other outline
 * does not match.
 */
function matchesRoundedOutline(path: string, corner: number): boolean {
  const { subpaths, points } = outlineSamples(path);
  if (subpaths !== 1 || points.length < 16) return false;
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const p of points) {
    if (![p.x, p.y].every(Number.isFinite)) return false;
    x = Math.min(x, p.x); x2 = Math.max(x2, p.x);
    y = Math.min(y, p.y); y2 = Math.max(y2, p.y);
  }
  const w = x2 - x, h = y2 - y;
  if (!(w > 0) || !(h > 0)) return false;
  const tol = 0.012, r = corner;
  const unit = points.map((p) => ({ u: (p.x - x) / w, v: (p.y - y) / h }));
  for (const { u, v } of unit) {
    const inCornerU = u < r || u > 1 - r, inCornerV = v < r || v > 1 - r;
    let off: number;
    if (inCornerU && inCornerV) {
      const cu = Math.min(Math.max(u, r), 1 - r), cv = Math.min(Math.max(v, r), 1 - r);
      off = Math.abs(Math.hypot(u - cu, v - cv) - r);
    } else {
      off = Math.min(Math.abs(u), Math.abs(1 - u), Math.abs(v), Math.abs(1 - v));
    }
    if (off > tol) return false;
  }
  // It goes all the way round: each side's middle and each corner's bend.
  const k = r * (1 - Math.SQRT1_2);
  const marks = [
    [0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5],
    [k, k], [1 - k, k], [1 - k, 1 - k], [k, 1 - k],
  ];
  return marks.every(([mu, mv]) => unit.some(({ u, v }) => Math.hypot(u - mu, v - mv) < 0.03));
}

// Rounded rectangle
// The corners are drawn at the node's own size (pathAt), so each one is a
// quarter circle of ROUNDED_RECT_RADIUS pixels however wide or tall the node is
// (stretching one fixed path made a wide note's corners long ellipses).
shapes.set("roundedrectangle", {
  path: roundedRectPath(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: true,
  viewBox: "0 0 100 60",
  pathAt: (width, height) => roundedRectPath(width, height),
});

// Ellipse (handled natively, registered for completeness)
shapes.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

// Circle (handled natively, registered for completeness)
shapes.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100",
});

// Star (5-point)
shapes.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100",
});

// Triangle (equilateral, pointing up)
shapes.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87",
});

// Pentagon
shapes.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95",
});

// Hexagon
shapes.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87",
});

// Octagon
shapes.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100",
});

// Trapezium (trapezoid)
shapes.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

// Parallelogram
shapes.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

// Right arrow
shapes.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

// Left arrow
shapes.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60",
});

// Diamond / Rhombus
shapes.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100",
});

// Sticky note: the app toolbar's sticky outline (defaultShapes stickyNote),
// a square with a lifted bottom edge.
shapes.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18",
});

// ─── Registry API ────────────────────────────────────────────────────

/** Get a shape definition by name */
export function getShape(name: string): ShapeDefinition | undefined {
  return shapes.get(name.toLowerCase());
}

/** Check if a named shape exists */
export function hasShape(name: string): boolean {
  return shapes.has(name.toLowerCase());
}

/** Register a custom shape */
export function registerShape(
  name: string,
  definition: ShapeDefinition
): void {
  shapes.set(name.toLowerCase(), definition);
}

/** Get all registered shape names */
export function getShapeNames(): string[] {
  return Array.from(shapes.keys());
}

/** Check if a shape name is a "native" shape (rect/circle/ellipse) handled by SVG.js directly */
export function isNativeShape(name: string): boolean {
  const native = ["rectangle", "circle", "ellipse"];
  return native.includes(name.toLowerCase());
}

/**
 * Resolve a shape name or vectorPath to its path data.
 *
 * Logic:
 * 1. If vectorPath is a named shape key → look up in registry
 * 2. If vectorPath starts with "M" (SVG path) → use directly
 * 3. If shape is a named shape → look up in registry
 * 4. Otherwise → return undefined (use native rect/circle/ellipse)
 */
export function resolveShapePath(
  shape?: string,
  vectorPath?: string
): ShapeDefinition | undefined {
  // vectorPath takes precedence
  if (vectorPath) {
    // Check if it's a named shape key
    const named = getShape(vectorPath);
    if (named) return named;

    // Check if it's a raw SVG path string
    if (vectorPath.trim().startsWith("M") || vectorPath.trim().startsWith("m")) {
      // The pickers' rounded rectangle keeps exact corners at every size.
      if (isPickerRoundedRect(vectorPath)) return shapes.get("roundedrectangle");
      return {
        path: vectorPath,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60", // Caller should recalculate from path bounds
      };
    }
  }

  // Fall back to shape name
  if (shape) {
    const named = getShape(shape);
    if (named) return named;

    // A raw SVG path passed as the shape value (the app's shape picker sends
    // the path string as `shape`). Treat it like a vector path.
    if (shape.trim().startsWith("M") || shape.trim().startsWith("m")) {
      if (isPickerRoundedRect(shape)) return shapes.get("roundedrectangle");
      return {
        path: shape,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60", // caller recalculates from path bounds
      };
    }
  }

  return undefined;
}
