import { prepareShape, SHAPE_LIMITS } from "../../shapes";

/**
 * Value specifications shared by every key table. A key's spec decides how it
 * is checked, how it is described to callers (describeOperations, the JSON
 * Schema) and, through its table, how it is stored.
 */

export type ValueSpec = (
  | { type: "string"; minLength?: number; maxLength: number; nullable?: boolean }
  /** `whole` makes it a whole one, and is how the error names it ("whole number"). */
  | { type: "number"; min: number; max: number; whole?: string; nullable?: boolean }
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
  /** An object of these fields. `a` names it in the error ("a gradient"). */
  | { type: "fields"; fields: Fields; nullable?: boolean; a?: string }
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
   * artwork, a part). check returns its error sentence or sentences, or null (saved: as in valueErrors); schema is its JSON Schema.
   * Kept generic so a new structured key never needs a new case here.
   */
  | { type: "custom"; check: (value: unknown, label: string, saved?: boolean) => string | string[] | null; schema: Record<string, any> }
) & {
  /** What the value is, in its JSON Schema. */
  description?: string;
};

/** An object's fields and their specs. A name that ends in ? may be left out. */
export type Fields = { [name: string]: ValueSpec };

export type Lists = {
  shapes: string[];
  fonts: string[];
  animations: string[];
  effects: string[];
  /** The least width and height of a note (ContractOptions.noteMin). */
  noteMin: number;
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

/** The keys of `value` that are not `known`; none when it is `saved` (a plan carried out by a newer version): they are taken out of it. */
export const unknownKeys = (value: Record<string, any>, known: readonly string[], saved?: boolean): string[] =>
  Object.keys(value).filter((key) => !known.includes(key) && !(saved && delete value[key]));

/** Every problem of a value, a sentence each: those of an object's fields, or the one of a plain value. */
export function valueErrors(spec: ValueSpec, value: unknown, label: string, saved?: boolean): string[] {
  if (spec.type !== "fields") return [(spec.type === "custom" ? spec.check(value, label, saved) : checkValue(spec, value, label)) ?? []].flat();
  if (value === null && spec.nullable) return [];
  const names = Object.keys(spec.fields);
  if (!isObject(value)) return [`${label} must be ${spec.a ?? "an object"} {${names.join(", ")}}${spec.nullable ? ", or null" : ""}.`];
  const known = names.map((name) => name.replace("?", ""));
  return [
    ...unknownKeys(value, known, saved).map((key) => `${label} has an unknown field: ${key}.`),
    ...known.flatMap((key, i) => (value[key] === undefined && key !== names[i] ? [] : valueErrors(spec.fields[names[i]], value[key], `${label}.${key}`, saved))),
  ];
}

/** Returns the error sentence for a value, or null when it is acceptable. */
export function checkValue(spec: ValueSpec, value: unknown, label: string, saved?: boolean): string | null {
  if (value === null && (spec as { nullable?: boolean }).nullable) return null;
  switch (spec.type) {
    case "string":
      if (typeof value !== "string") return `${label} must be a string.`;
      if (value.length > spec.maxLength) return `${label} must be at most ${spec.maxLength} characters.`;
      if (spec.minLength && value.trim().length < spec.minLength) return `${label} must not be empty.`;
      return null;
    case "number":
      return typeof value === "number" && value >= spec.min && value <= spec.max && (!spec.whole || Number.isInteger(value))
        ? null
        : `${label} must be a ${spec.whole ?? "number"} from ${spec.min} to ${spec.max}.`;
    case "boolean":
      return typeof value === "boolean" ? null : `${label} must be true or false.`;
    case "enum": {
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
        : `${label} must be a color such as #336699 or rgb(51, 102, 153).`;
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
      return Array.isArray(value) && value.length <= spec.max && !value.some((item) => valueErrors(LINE_STYLE, item, "").length) ? null : bad;
    }
    case "url":
      return typeof value === "string" && value.length <= URL_MAX_LENGTH && WEB_ADDRESS.test(value.trim())
        ? null
        : `${label} must be an http or https address${spec.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return typeof value === "string" && PLAIN_ID.test(value)
        ? null
        : `${label} must be 1 to 64 letters, digits, _ or -${spec.nullable ? ", or null" : ""}.`;
    default:
      return valueErrors(spec, value, label, saved)[0] ?? null;
  }
}

/** A paragraph's style in the lineStyles list. */
const LINE_STYLE: ValueSpec = {
  type: "fields",
  nullable: true,
  fields: { "fontSize?": { type: "number", min: 1, max: 500 }, "color?": { type: "color" }, "weight?": { type: "enum", values: ["normal", "bold"] } },
};

/** JSON Schema for a value spec. */
export function schemaFor(spec: ValueSpec): Record<string, any> {
  const schema = plainSchema(spec);
  if ((spec as { nullable?: boolean }).nullable) {
    schema.type = [schema.type, "null"];
    if (schema.enum) schema.enum.push(null);
  }
  return spec.description ? { ...schema, description: spec.description } : schema;
}

function plainSchema(spec: ValueSpec): Record<string, any> {
  switch (spec.type) {
    case "string":
      return { type: "string", maxLength: spec.maxLength, ...(spec.minLength ? { minLength: spec.minLength } : {}) };
    case "number":
      return { type: spec.whole ? "integer" : "number", minimum: spec.min, maximum: spec.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return { type: "string", enum: [...spec.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...spec.values] }, customShapeSchema()] };
    case "list":
      // No uniqueItems: not every model provider's constrained decoding takes it; checkValue refuses repeats.
      return { type: "array", items: { type: "string", enum: [...spec.values] } };
    case "color":
      return { type: "string", maxLength: 64, description: "A CSS color, such as #336699." };
    case "point":
      return {
        type: "object",
        additionalProperties: false,
        required: ["x", "y"],
        properties: { x: { type: "number" }, y: { type: "number" } },
      };
    case "object":
      return { type: "object" };
    case "fields": {
      const required = Object.keys(spec.fields).filter((name) => !name.endsWith("?"));
      return {
        type: "object",
        additionalProperties: false,
        ...(required.length ? { required } : {}),
        properties: Object.fromEntries(Object.entries(spec.fields).map(([name, field]) => [name.replace("?", ""), schemaFor(field)])),
      };
    }
    case "lineStyles":
      return { type: "array", maxItems: spec.max, items: schemaFor(LINE_STYLE) };
    case "url":
      return {
        type: "string",
        maxLength: URL_MAX_LENGTH,
        pattern: "^https?://\\S+$",
        description: "An http or https address.",
      };
    case "id":
      return { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return spec.schema;
  }
}

/** The object form of a shape value (one path, compound sub-paths allowed). */
export function customShapeSchema(): Record<string, any> {
  return schemaFor({
    type: "fields",
    description:
      "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    fields: {
      name: { type: "string", minLength: 1, maxLength: SHAPE_LIMITS.maxName },
      d: { type: "string", minLength: 1, maxLength: SHAPE_LIMITS.maxInput, description: "Path data: commands and plain numbers only." },
      "fillRule?": { type: "enum", values: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      "ref?": {
        type: "fields",
        description: "The shape library entry it came from.",
        fields: { id: { type: "id" }, "name?": { type: "string", maxLength: SHAPE_LIMITS.maxName } },
      },
    },
  });
}

/** A schema with shape values cut to their names, for model tools (no combinators). */
export function namesOnlyShape(schema: Record<string, any>): Record<string, any> {
  return Array.isArray(schema.oneOf) && schema.oneOf[0]?.type === "string" && schema.oneOf[0]?.enum
    ? { ...schema.oneOf[0], ...Object.fromEntries(Object.entries(schema).filter(([key]) => key !== "oneOf")) }
    : schema;
}
