import { prepareShape, SHAPE_LIMITS } from "../../shapes";

/**
 * Value specifications shared by every key table. A key's spec decides how it
 * is checked, how it is described to callers (describeOperations, the JSON
 * Schema) and, through its table, how it is stored.
 */

export type ValueSpec =
  | { type: "string"; minLength?: number; maxLength: number; nullable?: boolean }
  | { type: "number"; min: number; max: number }
  | { type: "boolean" }
  | { type: "enum"; values: readonly string[]; nullable?: boolean; caseless?: boolean }
  /**
   * A shape: one of `values` (any case), or a custom shape object
   * {name, d, fillRule?, ref?} checked by slateboxjs/shapes. The JSON Schema
   * publishes both forms (oneOf); the model tool lists the names only.
   */
  | { type: "shape"; values: readonly string[] }
  /** A list of distinct values, each one of `values`; it may be empty. */
  | { type: "list"; values: readonly string[] }
  | { type: "color" }
  | { type: "point" }
  | { type: "object" }
  /**
   * A style for each paragraph of a note's words (the text split at newlines), in order:
   * null keeps the note's own, or { fontSize?, color?, weight? }. At most `max` entries.
   */
  | { type: "lineStyles"; max: number }
  /** An http or https address, or null to remove it. */
  | { type: "url"; nullable?: boolean }
  /** A plain id: 1 to 64 letters, digits, _ or -. */
  | { type: "id"; nullable?: boolean }
  /**
   * A structured value with its own check and schema (the infographic keys: a gradient, an
   * artwork, a part). check returns the error sentence or null; schema is its JSON Schema.
   * Kept generic so a new structured key never needs a new case here.
   */
  | { type: "custom"; check: (value: unknown, label: string) => string | null; schema: Record<string, any> };

export type Lists = {
  shapes: string[];
  fonts: string[];
  animations: string[];
  effects: string[];
};

export function isObject(value: unknown): value is Record<string, any> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

// #rgb, #rrggbb, #rrggbbaa, rgb()/rgba()/hsl()/hsla(), or a CSS colour word.
const COLOR =
  /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;

// The link dialog's rule (NodeDrawer.saveNodeLink): http or https and something after it.
const WEB_ADDRESS = /^https?:\/\/[^\s]+$/i;
const URL_MAX_LENGTH = 2000;
const PLAIN_ID = /^[A-Za-z0-9_-]{1,64}$/;

export function canonical(values: readonly string[], value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const wanted = value.trim().toLowerCase();
  return values.find((item) => item.toLowerCase() === wanted);
}

/** Returns the error sentence for a value, or null when it is acceptable. */
export function checkValue(spec: ValueSpec, value: unknown, label: string): string | null {
  switch (spec.type) {
    case "string":
      if (value === null && spec.nullable) return null;
      if (typeof value !== "string") return `${label} must be a string.`;
      if (value.length > spec.maxLength) return `${label} must be at most ${spec.maxLength} characters.`;
      if (spec.minLength && value.trim().length < spec.minLength) return `${label} must not be empty.`;
      return null;
    case "number":
      if (typeof value !== "number" || !Number.isFinite(value) || value < spec.min || value > spec.max) {
        return `${label} must be a number from ${spec.min} to ${spec.max}.`;
      }
      return null;
    case "boolean":
      return typeof value === "boolean" ? null : `${label} must be true or false.`;
    case "enum": {
      if (value === null && spec.nullable) return null;
      const found = spec.caseless ? canonical(spec.values, value) : spec.values.find((item) => item === value);
      return found !== undefined ? null : `${label} must be one of: ${spec.values.join(", ")}.`;
    }
    case "shape": {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        const prepared = prepareShape(value as Record<string, unknown>);
        return prepared.ok ? null : `${label} is not a usable custom shape: ${prepared.message}`;
      }
      return canonical(spec.values, value) !== undefined
        ? null
        : `${label} must be one of: ${spec.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(value) &&
        value.every((item) => typeof item === "string" && spec.values.includes(item)) &&
        new Set(value).size === value.length
        ? null
        : `${label} must be a list of different values from: ${spec.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof value === "string" && COLOR.test(value.trim())
        ? null
        : `${label} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return isObject(value) &&
        Object.keys(value).every((key) => key === "x" || key === "y") &&
        [value.x, value.y].every((n) => typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= 1000000)
        ? null
        : `${label} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return isObject(value) ? null : `${label} must be an object.`;
    case "lineStyles": {
      const bad = `${label} must be a list of at most ${spec.max} paragraph styles, each null or {fontSize (1 to 500), color, weight ("normal" or "bold")}.`;
      if (!Array.isArray(value) || value.length > spec.max) return bad;
      for (const item of value) {
        if (item === null) continue;
        if (!isObject(item) || !Object.keys(item).every((key) => key === "fontSize" || key === "color" || key === "weight")) return bad;
        if (item.fontSize !== undefined && (typeof item.fontSize !== "number" || !Number.isFinite(item.fontSize) || item.fontSize < 1 || item.fontSize > 500)) return bad;
        if (item.color !== undefined && (typeof item.color !== "string" || !COLOR.test(item.color.trim()))) return bad;
        if (item.weight !== undefined && item.weight !== "normal" && item.weight !== "bold") return bad;
      }
      return null;
    }
    case "url":
      if (value === null && spec.nullable) return null;
      return typeof value === "string" && value.length <= URL_MAX_LENGTH && WEB_ADDRESS.test(value.trim())
        ? null
        : `${label} must be an http or https address${spec.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      if (value === null && spec.nullable) return null;
      return typeof value === "string" && PLAIN_ID.test(value)
        ? null
        : `${label} must be 1 to 64 letters, digits, _ or -${spec.nullable ? ", or null" : ""}.`;
    case "custom":
      return spec.check(value, label);
  }
}

/** JSON Schema for a value spec. */
export function schemaFor(spec: ValueSpec): Record<string, any> {
  switch (spec.type) {
    case "string":
      return { type: spec.nullable ? ["string", "null"] : "string", maxLength: spec.maxLength, ...(spec.minLength ? { minLength: spec.minLength } : {}) };
    case "number":
      return { type: "number", minimum: spec.min, maximum: spec.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return spec.nullable
        ? { type: ["string", "null"], enum: [...spec.values, null] }
        : { type: "string", enum: [...spec.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...spec.values] }, customShapeSchema()] };
    case "list":
      // No uniqueItems: not every model provider's constrained decoding takes it; checkValue refuses repeats.
      return { type: "array", items: { type: "string", enum: [...spec.values] } };
    case "color":
      return { type: "string", maxLength: 64, description: "A CSS colour, such as #336699." };
    case "point":
      return {
        type: "object",
        additionalProperties: false,
        required: ["x", "y"],
        properties: { x: { type: "number" }, y: { type: "number" } },
      };
    case "object":
      return { type: "object" };
    case "lineStyles":
      return {
        type: "array",
        maxItems: spec.max,
        items: {
          type: ["object", "null"],
          additionalProperties: false,
          properties: {
            fontSize: { type: "number", minimum: 1, maximum: 500 },
            color: { type: "string", maxLength: 64 },
            weight: { type: "string", enum: ["normal", "bold"] },
          },
        },
      };
    case "url":
      return {
        type: spec.nullable ? ["string", "null"] : "string",
        maxLength: URL_MAX_LENGTH,
        pattern: "^https?://\\S+$",
        description: "An http or https address.",
      };
    case "id":
      return { type: spec.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return spec.schema;
  }
}

/** The object form of a shape value (one path, compound sub-paths allowed). */
export function customShapeSchema(): Record<string, any> {
  return {
    type: "object",
    additionalProperties: false,
    required: ["name", "d"],
    description:
      "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: SHAPE_LIMITS.maxName },
      d: { type: "string", minLength: 1, maxLength: SHAPE_LIMITS.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: SHAPE_LIMITS.maxName } },
      },
    },
  };
}

/** A schema with shape values cut to their names, for model tools (no combinators). */
export function namesOnlyShape(schema: Record<string, any>): Record<string, any> {
  return Array.isArray(schema.oneOf) && schema.oneOf[0]?.type === "string" && schema.oneOf[0]?.enum
    ? { ...schema.oneOf[0], ...Object.fromEntries(Object.entries(schema).filter(([key]) => key !== "oneOf")) }
    : schema;
}
