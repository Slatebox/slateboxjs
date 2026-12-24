/**
 * What each stored field may hold: the checks of the plan keys (operations/keys/page.ts, design.ts) and of what arrives
 * from a room or a file, from one set of value specs. Nothing here draws.
 */
import { NOTE_UNITS, SAFE_LINES, UNITS_PER } from "./size";
import type { DesignFields, PageSize } from "./types";
import { canonical, isObject, valueErrors, type Fields, type ValueSpec } from "../operations/keys/values";

export const PAGE_UNITS = ["px", "in", "mm"] as const;
export const SLOTS = ["words", "picture", "logo"] as const;
export const TEXT_FITS = ["grow", "shrink", "fill", "fixed"] as const;
export const COLOR_TOKENS = ["paper", "ink", "accent", "accent2", "soft"] as const;
export const FONT_TOKENS = ["headFont", "textFont"] as const;

/** An object's own key, not one every object has ("constructor"). */
export const owns = (object: object, key: string) => Object.prototype.hasOwnProperty.call(object, key);

const number = (min: number, max: number, whole?: string): ValueSpec => ({ type: "number", min, max, ...(whole && { whole }) });
const words = (maxLength: number): ValueSpec => ({ type: "string", minLength: 1, maxLength });
/** A value checked by a pattern. */
const like = (pattern: RegExp, what: string): ValueSpec => ({
  type: "custom",
  check: (value, label) => (typeof value === "string" && pattern.test(value) ? null : `${label} must be ${what}.`),
  schema: { type: "string", pattern: pattern.source },
});

/** The same value, or null, which takes it off. */
export const orNull = (spec: ValueSpec): ValueSpec =>
  spec.type === "custom"
    ? {
        ...spec,
        check: (value, label, saved) => (value === null ? null : spec.check(value, label, saved)),
        schema: { ...spec.schema, type: [spec.schema.type, "null"], ...(spec.schema.enum && { enum: [...spec.schema.enum, null] }) },
      }
    : ({ ...spec, nullable: true } as ValueSpec);

/** A note's id, as connector keys take one. */
export const NOTE_REF = words(200);
export const PAGE_NAME = words(80);
export const PAGE_INDEX = number(-1000000, 1000000);
export const PART_NAME = words(40);
export const SLOT: ValueSpec = { type: "enum", values: SLOTS };
export const TEXT_FIT: ValueSpec = { type: "enum", values: TEXT_FITS };

/** The size fields of `page`. `safe` names safe lines this version has; a saved one may be a later version's. */
export const SIZE: Fields = {
  unit: { type: "enum", values: PAGE_UNITS },
  w: number(0.01, NOTE_UNITS.most),
  h: number(0.01, NOTE_UNITS.most),
  "dpi?": number(36, 2400, "whole number"),
  "bleed?": number(0, NOTE_UNITS.most),
  "margin?": number(0, NOTE_UNITS.most),
  "safe?": {
    type: "custom",
    check: (value, label, saved) => (typeof value === "string" && (owns(SAFE_LINES, value) || (saved && value.length <= 40)) ? null : `${label} must be one of: ${Object.keys(SAFE_LINES).join(", ")}.`),
    schema: { type: "string", enum: Object.keys(SAFE_LINES), description: "What the place it is posted in covers with its own words and buttons." },
  },
};
export const PURPOSE: Fields = { "purpose?": words(200) };

const hex = like(/^#[0-9a-fA-F]{6}$/, "a color as #rrggbb");
const TOKENS = (font: ValueSpec): ValueSpec => ({
  type: "fields",
  fields: {
    ...Object.fromEntries(COLOR_TOKENS.map((name) => [name + "?", hex])),
    ...Object.fromEntries(FONT_TOKENS.map((name) => [name + "?", font])),
    "corner?": number(0, 1000),
  },
});
/** A look, with the fonts this instance offers; without them, any font name (a stored look may come from another one). */
export const lookFields = (fonts?: readonly string[]): Fields => ({
  name: words(80),
  tokens: TOKENS(
    fonts
      ? {
          type: "custom",
          check: (value, label) => (canonical(fonts, value) ? null : `${label} must be a font this instance offers.`),
          schema: { type: "string", maxLength: 80, description: "A font this instance offers." },
        }
      : words(80),
  ),
});

const color: ValueSpec = { type: "enum", values: COLOR_TOKENS };
export const WEARS: Fields = { "fill?": color, "text?": color, "border?": color, "font?": { type: "enum", values: FONT_TOKENS } };

const share = number(0, 1);
const SHOWN = number(0.001, 1);
const CROP: Fields = { x: share, y: share, w: SHOWN, h: SHOWN, "rotate?": number(-360, 360), "flipX?": { type: "boolean" }, "flipY?": { type: "boolean" } };
/** A crop, or what is wrong with it: also that the part shown lies in the picture. */
export function cropErrors(value: any, label: string, saved?: boolean): string[] {
  const errors = valueErrors({ type: "fields", fields: CROP }, value, label, saved);
  if (!errors.length && (value.x + value.w > 1.000001 || value.y + value.h > 1.000001)) errors.push(`${label} must lie inside the picture: x + w and y + h are at most 1.`);
  return errors;
}
export const cropFields = CROP;

/** What is wrong with a whole page record beyond its fields: a size a note cannot have, or an edge that leaves no page. */
export function pageProblem(page: Omit<PageSize, "v">, label: string): string | null {
  for (const side of ["w", "h"] as const) {
    const units = page[side] * UNITS_PER[page.unit];
    if (units < NOTE_UNITS.least || units > NOTE_UNITS.most + 0.01) {
      const at = (n: number) => Math.floor((n / UNITS_PER[page.unit]) * 100) / 100;
      return `${label}.${side} is ${page[side]} ${page.unit}; a page is at most ${at(NOTE_UNITS.most)} ${page.unit} on a side, and at least ${NOTE_UNITS.least} canvas units.`;
    }
  }
  const half = Math.min(page.w, page.h) / 2;
  for (const edge of ["bleed", "margin"] as const) if ((page[edge] ?? 0) >= half) return `${label}.${edge} must be less than half the page's shorter side (${half} ${page.unit}).`;
  return null;
}

const one: ValueSpec = { type: "custom", check: (value, label) => (value === 1 ? null : `${label} must be 1.`), schema: { type: "integer", enum: [1] } };
const record = (fields: Fields): ValueSpec => ({ type: "fields", fields: { v: one, ...fields } });

const TEXT_SET: ValueSpec = {
  type: "fields",
  fields: {
    k: words(64),
    size: number(0.1, 5000),
    lines: {
      type: "custom",
      check: (value, label) =>
        Array.isArray(value) && value.length <= 2000 && value.every((line) => typeof line === "string") && value.join("").length <= 20000 ? null : `${label} must be a list of lines.`,
      schema: { type: "array", items: { type: "string" } },
    },
  },
};

/** What is wrong with a stored value, by the option it is stored under. */
const STORED: { [K in keyof Required<DesignFields>]: (value: any) => string[] } = {
  page: (value) => {
    const errors = valueErrors(record(SIZE), value, "page", true);
    return errors.length ? errors : [pageProblem(value, "page") ?? []].flat();
  },
  pageName: (value) => valueErrors(PAGE_NAME, value, "pageName"),
  pageIndex: (value) => valueErrors(PAGE_INDEX, value, "pageIndex"),
  pageSet: (value) => valueErrors(NOTE_REF, value, "pageSet"),
  set: (value) => valueErrors(record(PURPOSE), value, "set", true),
  look: (value) => valueErrors(record(lookFields()), value, "look", true),
  pageId: (value) => valueErrors(NOTE_REF, value, "pageId"),
  partName: (value) => valueErrors(PART_NAME, value, "partName"),
  slot: (value) => valueErrors(SLOT, value, "slot"),
  imageCrop: (value) => cropErrors(value, "imageCrop", true),
  textFit: (value) => valueErrors(TEXT_FIT, value, "textFit"),
  textSet: (value) => valueErrors(TEXT_SET, value, "textSet", true),
  styleRefs: (value) => valueErrors({ type: "fields", fields: WEARS }, value, "styleRefs", true),
};
export const DESIGN_FIELDS = Object.keys(STORED) as Array<keyof DesignFields>;

/**
 * Whether a field may hold this value. A field inside a record that this version does not know is no fault (a later
 * version wrote it, and it is kept); it is looked at in a copy, because the check takes such fields out.
 */
export function fieldTakes(key: string, value: unknown): boolean {
  if (!owns(STORED, key) || value === null || value === undefined) return false;
  return !STORED[key as keyof DesignFields](isObject(value) ? JSON.parse(JSON.stringify(value)) : value).length;
}

/** A note's field, or undefined when it has none or one that cannot be read. */
export function field<K extends keyof DesignFields>(options: Record<string, any>, key: K): DesignFields[K] | undefined {
  return fieldTakes(key, options?.[key]) ? options[key] : undefined;
}

/** The fields of a package that a note cannot hold (link.ts takeFields) go back to what was there. */
export function checkFields(options: Record<string, any>, sent: Record<string, any>, was: Record<string, any>): void {
  for (const key of DESIGN_FIELDS) if (key in sent) {
    // Another change may have come since: that one stands.
    if (sent[key] !== null && options[key] === sent[key] && !fieldTakes(key, sent[key])) options[key] = was[key];
    if (options[key] === undefined) delete options[key];
  }
}

/**
 * Pictures and words on a live slate (content.ts), a chunk fetched after this one. Named here, in a module a server's
 * build has too, so index.ts stays a list of names and the design part one file.
 */
export const loadContent = () => import("./content");
