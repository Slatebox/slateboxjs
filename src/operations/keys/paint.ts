/**
 * Paint keys (owner: engine builder X; E1 gradients, E2 elevation and glow).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * NODE_KEYS (keys/node.ts) spreads PAINT_KEYS; SlateOperations.nodePackages calls paintPackages.
 * Pure: no DOM, so the app's server checks and stores these values too.
 */
import type { NodeKey } from "./node";
import { checkValue, isObject, schemaFor, valueErrors, type ValueSpec } from "./values";
import {
  ELEVATIONS,
  GRADIENT_LIMITS,
  NOTE_GRADIENT_TYPES,
  type GradientStop,
  type NoteGradient,
  type NoteGlow,
} from "../infographic";

/** The shadow color a note's elevation uses when it sets none. */
export const DEFAULT_SHADOW_COLOR = "#0b1220";
export const GLOW_LIMITS = Object.freeze({ minRadius: 1, maxRadius: 60 });

const SHARE: ValueSpec = { type: "number", min: 0, max: 1 };
/** One gradient stop (shared with the slate background's gradient.stops). */
const STOP: ValueSpec = {
  type: "fields",
  fields: { offset: { ...SHARE, description: "Where the stop sits, 0 to 1; stops in ascending order." }, color: { type: "color" }, "opacity?": SHARE },
};

/** A list of 2 to 8 stops in ascending offset order: the first error sentence, or null. */
export function checkGradientStops(stops: unknown, label: string): string | null {
  const { minStops, maxStops } = GRADIENT_LIMITS;
  if (!Array.isArray(stops) || stops.length < minStops || stops.length > maxStops) {
    return `${label} must list ${minStops} to ${maxStops} stops {offset, color, opacity?}.`;
  }
  for (let i = 0; i < stops.length; i++) {
    const problem = checkValue(STOP, stops[i], `${label}[${i}]`);
    if (problem) return problem;
    if (i > 0 && stops[i].offset < stops[i - 1].offset) return `${label} must be in ascending offset order (${label}[${i}] comes before the stop above it).`;
  }
  return null;
}

const CENTER: ValueSpec = { type: "fields", fields: { x: SHARE, y: SHARE } };

/** A gradient's stops, on a note or behind it. */
export const stopsSpec = (): ValueSpec => ({
  type: "custom",
  check: checkGradientStops,
  schema: { type: "array", minItems: GRADIENT_LIMITS.minStops, maxItems: GRADIENT_LIMITS.maxStops, items: schemaFor(STOP) },
});
/** The turn of a linear gradient, on a note or behind it. */
export const ANGLE: ValueSpec = { type: "number", min: 0, max: 359, whole: "whole number of degrees" };

/** No oneOf/anyOf: some providers' constrained decoding refuses them. */
const gradientSpec = (): ValueSpec => ({
  type: "fields",
  nullable: true,
  a: "a gradient",
  description:
    "A gradient fill that wins over backgroundColor (which stays the plain fallback color), or null to remove it. Linear: angle in whole degrees clockwise from left to right (90 runs top to bottom). Radial: center {x, y} and radius as shares of the note's box.",
  fields: {
    type: { type: "enum", values: NOTE_GRADIENT_TYPES },
    stops: stopsSpec(),
    "angle?": ANGLE,
    "center?": {
      type: "custom",
      check: (value, label) => (valueErrors(CENTER, value, label).length ? `${label} must be {x, y}, each a number from 0 to 1.` : null),
      schema: schemaFor(CENTER),
    },
    "radius?": { type: "number", min: 0.05, max: 1.5 },
  },
});

/** A note gradient (or null, which takes it off): the error sentence, or null when it is acceptable. */
export function checkNoteGradient(value: unknown, label: string): string | null {
  const problem = checkValue(gradientSpec(), value, label);
  if (problem || !isObject(value)) return problem;
  if (value.type === "linear") {
    if (value.center !== undefined || value.radius !== undefined) return `${label}: center and radius are for a radial gradient only.`;
  } else if (value.angle !== undefined) return `${label}: angle is for a linear gradient only.`;
  return null;
}

const glowSpec = (): ValueSpec => ({
  type: "fields",
  nullable: true,
  a: "a glow",
  description: "A soft colored glow around the note's shape, or null to remove it.",
  fields: { color: { type: "color" }, radius: { type: "number", min: GLOW_LIMITS.minRadius, max: GLOW_LIMITS.maxRadius }, opacity: SHARE },
});
/** A glow (or null): the error sentence, or null when it is acceptable. */
export const checkNoteGlow = (value: unknown, label: string): string | null => checkValue(glowSpec(), value, label);

const copyGradient = (value: NoteGradient): NoteGradient => ({
  type: value.type,
  ...(value.type === "linear" && value.angle !== undefined ? { angle: value.angle } : {}),
  ...(value.type === "radial" && value.center ? { center: { x: value.center.x, y: value.center.y } } : {}),
  ...(value.type === "radial" && value.radius !== undefined ? { radius: value.radius } : {}),
  stops: value.stops.map((stop: GradientStop) => ({ offset: stop.offset, color: stop.color.trim(), ...(stop.opacity !== undefined ? { opacity: stop.opacity } : {}) })),
});

/** Store a nullable paint option: null deletes it, so a cleared note saves as it did before. */
const nullable = (key: string, copy: (value: any) => any = (value) => value) => ({
  store: (options: Record<string, any>, value: any) => {
    if (value === null) delete options[key];
    else options[key] = copy(value);
  },
  read: (options: Record<string, any>) => options[key] ?? null,
});

/** fillGradient, elevation, shadowColor, glow. */
export const PAINT_KEYS: Record<string, NodeKey> = {
  fillGradient: {
    spec: () => ({ type: "custom", check: checkNoteGradient, schema: schemaFor(gradientSpec()) }),
    description:
      "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
    ...nullable("fillGradient", copyGradient),
  },
  elevation: {
    spec: () => ({ type: "enum", values: ELEVATIONS, nullable: true }),
    description: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
    ...nullable("elevation"),
  },
  shadowColor: {
    spec: () => ({ type: "custom", check: (value, label) => (value === null ? null : checkValue({ type: "color" }, value, label)), schema: { ...schemaFor({ type: "color" }), type: ["string", "null"] } }),
    description: `The color of the elevation shadow (default ${DEFAULT_SHADOW_COLOR}), or null for the default.`,
    ...nullable("shadowColor", (value: string) => value.trim()),
  },
  glow: {
    spec: glowSpec,
    description: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
    ...nullable("glow", (value: NoteGlow) => ({ color: value.color.trim(), radius: value.radius, opacity: value.opacity })),
  },
};

export const PAINT_KEY_NAMES = Object.keys(PAINT_KEYS);

/**
 * The live packages for a paint change: one onNodePaintChanged
 * {id, fillGradient, elevation, shadowColor, glow} when any paint key changed.
 */
export function paintPackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[] {
  if (!PAINT_KEY_NAMES.some((key) => changes[key] !== undefined)) return [];
  const data: Record<string, any> = { id };
  for (const key of PAINT_KEY_NAMES) {
    const value = PAINT_KEYS[key].read(options);
    data[key] = value === null || value === undefined ? null : JSON.parse(JSON.stringify(value));
  }
  return [{ type: "onNodePaintChanged", data }];
}

// ─── Colors (pure: the canvas, the server and the app's writers agree) ─

const NAMED: Record<string, [number, number, number]> = {
  black: [0, 0, 0], white: [255, 255, 255], red: [255, 0, 0], green: [0, 128, 0], blue: [0, 0, 255],
  yellow: [255, 255, 0], orange: [255, 165, 0], purple: [128, 0, 128], gray: [128, 128, 128], grey: [128, 128, 128],
  navy: [0, 0, 128], teal: [0, 128, 128], silver: [192, 192, 192], maroon: [128, 0, 0], pink: [255, 192, 203],
};

/** A color as [r, g, b] (0 to 255), or null when it is not one this reads (hex, rgb(), a few names). */
export function colorToRgb(color: unknown): [number, number, number] | null {
  if (typeof color !== "string") return null;
  const text = color.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(text);
  if (hex) {
    const h = hex[1].length <= 4 ? hex[1].slice(0, 3).split("").map((c) => c + c).join("") : hex[1].slice(0, 6);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
  }
  const rgb = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(text);
  if (rgb) return [rgb[1], rgb[2], rgb[3]].map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))) as [number, number, number];
  return NAMED[text] ?? null;
}

export function rgbToHex([r, g, b]: [number, number, number]): string {
  return "#" + [r, g, b].map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");
}

/**
 * The mean of a gradient's stop colors as #rrggbb (what text contrast reads on a gradient note),
 * or null when none of its colors can be read.
 */
export function meanGradientColor(gradient: Pick<NoteGradient, "stops"> | null | undefined): string | null {
  const colors = (gradient?.stops ?? []).map((stop) => colorToRgb(stop.color)).filter((rgb): rgb is [number, number, number] => rgb !== null);
  if (!colors.length) return null;
  const sum = colors.reduce((acc, rgb) => [acc[0] + rgb[0], acc[1] + rgb[1], acc[2] + rgb[2]], [0, 0, 0]);
  return rgbToHex(sum.map((n) => n / colors.length) as [number, number, number]);
}

/**
 * A linear gradient's line across the unit box for an angle (degrees clockwise from left to
 * right), long enough that the first and last stop reach the box's corners, as CSS draws it.
 */
export function linearGradientLine(angle: number = 90): { x1: number; y1: number; x2: number; y2: number } {
  const rad = (angle * Math.PI) / 180;
  const [cos, sin] = [Math.cos(rad), Math.sin(rad)];
  const half = (Math.abs(cos) + Math.abs(sin)) / 2;
  const round = (n: number) => Math.round(n * 10000) / 10000 + 0;
  return { x1: round(0.5 - cos * half), y1: round(0.5 - sin * half), x2: round(0.5 + cos * half), y2: round(0.5 + sin * half) };
}
