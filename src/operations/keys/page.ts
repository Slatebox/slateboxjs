/**
 * Note key `page`: what makes a note a page of a design, or the set note that holds pages together. It takes a change: a
 * field left out stays as it is, null takes it off, and null in place of the whole makes it an ordinary note again. A
 * read gives the fields that are set, or null, so it can be sent back as it is. Part of the design chunk (src/design):
 * keys/node.ts holds the name and asks for the rest.
 */
import type { NodeKey } from "./node";
import { isObject, valueErrors, type ValueSpec } from "./values";
import { OperationPlanError } from "../planError";
import { field, lookFields, NOTE_REF, orNull, PAGE_INDEX, PAGE_NAME, pageProblem, PURPOSE, SIZE } from "../../design/fields";
import { fromUnits, tidy, UNITS_PER } from "../../design/size";
import type { Look, PageChange, PageSize } from "../../design/types";

const SIZE_FIELDS = Object.keys(SIZE).map((name) => name.replace("?", ""));
/** The lengths of a page, which change with its unit. */
const LENGTHS = ["w", "h", "bleed", "margin"] as const;

/** The option each plan field is stored under. A set is an id on a page (pageSet) and a record on a set note (set). */
export const PAGE_STORED: Record<string, string[]> = {
  ...Object.fromEntries(SIZE_FIELDS.map((name) => [name, ["page"]])),
  name: ["pageName"],
  index: ["pageIndex"],
  set: ["pageSet", "set"],
  look: ["look"],
};

/** The set a page is in (its id), or what this note is as a set itself. */
const SET: ValueSpec = {
  type: "custom",
  check: (value, label, saved) => (value === null ? null : isObject(value) ? valueErrors({ type: "fields", fields: PURPOSE }, value, label, saved) : valueErrors(NOTE_REF, value, label)),
  schema: {
    type: ["string", "object", "null"],
    description: "On a page: the id of its set note. {purpose?} makes this note a set, the card its pages belong to; its text is its name.",
    maxLength: 200,
    additionalProperties: false,
    properties: { purpose: { type: "string", maxLength: 200 } },
  },
};

/** The page as it stands after a change to its size fields, or undefined when it is no longer one. */
function resized(options: Record<string, any>, change: PageChange): PageSize | undefined {
  const was = field(options, "page");
  if (change.unit === null && change.w === null && change.h === null) return undefined;
  const unit = change.unit ?? (change.unit === null ? "px" : (was?.unit ?? "px"));
  // Not a page yet: it takes the size the note has.
  const page: Record<string, any> = was ? { ...was } : { v: 1, unit, w: fromUnits(Number(options.width ?? 120), unit), h: fromUnits(Number(options.height ?? 80), unit) };
  // Another unit alone is another way to say the same size.
  if (was && unit !== was.unit) {
    for (const key of LENGTHS) if (was[key] !== undefined) page[key] = tidy((was[key]! * UNITS_PER[was.unit]) / UNITS_PER[unit], 6);
  }
  page.unit = unit;
  for (const key of ["w", "h", "dpi", "bleed", "margin", "safe"] as const) {
    const value = change[key];
    if (value === undefined) continue;
    if (value !== null) page[key] = value;
    else if (key === "w" || key === "h") page[key] = fromUnits(Number(options[key === "w" ? "width" : "height"]), unit);
    else delete page[key];
  }
  return page as PageSize;
}

const names = (change: PageChange, fields: readonly string[]) => fields.some((name) => change[name as keyof PageChange] !== undefined);
/** Whether a change says anything of the page's size. */
export const namesSize = (change: unknown) => isObject(change) && names(change, SIZE_FIELDS);

const put = (options: Record<string, any>, key: string, value: any) => {
  if (value === null) delete options[key];
  else if (value !== undefined) options[key] = value;
};

export const PAGE_KEY: NodeKey = {
  description:
    "Makes the note a page of a design, or a set of pages. {unit: px, in or mm, w, h (the finished size), dpi, bleed, margin, safe (safe lines: story), name, index (its place in the set), set, look}. The note takes the page's size: 1 canvas unit to a px, 96 to an inch. A set note ({set: {purpose?}, look: {name, tokens}}) holds the colors and fonts its pages wear. A field left out stays as it is; null makes it an ordinary note.",
  spec: (lists) => ({
    type: "fields",
    nullable: true,
    fields: {
      ...Object.fromEntries(Object.entries(SIZE).map(([name, spec]) => [name.replace("?", "") + "?", orNull(spec)])),
      "name?": orNull(PAGE_NAME),
      "index?": orNull(PAGE_INDEX),
      "set?": SET,
      "look?": { type: "fields", nullable: true, fields: lookFields(lists.fonts) },
    },
  }),
  store: (options, change: PageChange | null) => {
    if (change === null) {
      for (const key of new Set(Object.values(PAGE_STORED).flat())) delete options[key];
      return;
    }
    if (names(change, SIZE_FIELDS)) {
      const page = resized(options, change);
      const problem = page && pageProblem(page, "page");
      if (problem) throw new OperationPlanError("invalid_operation_plan", 400, problem, { errors: [problem] });
      put(options, "page", page ?? null);
    }
    put(options, "pageName", typeof change.name === "string" ? change.name.trim() : change.name);
    put(options, "pageIndex", change.index);
    if (change.set !== undefined) {
      const { set } = change, own = isObject(set) ? { v: 1, ...set } : null;
      put(options, "set", own);
      put(options, "pageSet", own ? null : set);
    }
    put(options, "look", change.look && { v: 1, name: change.look.name.trim(), tokens: { ...change.look.tokens } });
  },
  read: (options) => {
    const page = field(options, "page"), set = field(options, "set"), look = field(options, "look");
    const read: Record<string, any> = {};
    if (page) for (const key of SIZE_FIELDS) if ((page as any)[key] !== undefined) read[key] = (page as any)[key];
    const rest = { name: field(options, "pageName"), index: field(options, "pageIndex"), set: field(options, "pageSet") ?? (set && withoutVersion(set)), look: look && withoutVersion<Look>(look) };
    for (const [key, value] of Object.entries(rest)) if (value !== undefined) read[key] = value;
    return Object.keys(read).length ? read : null;
  },
};

function withoutVersion<T extends { v: 1 }>(record: T): Omit<T, "v"> {
  const { v: _, ...rest } = copyOf(record);
  return rest;
}
const copyOf = <T>(value: T): T => JSON.parse(JSON.stringify(value));

/** The page after its note was sized another way (a width, a new outline): it follows, without an edge it has no room for. */
export function pageFromBox(page: PageSize, options: Record<string, any>): PageSize {
  const next = { ...page, w: fromUnits(Number(options.width), page.unit), h: fromUnits(Number(options.height), page.unit) };
  const half = Math.min(next.w, next.h) / 2;
  for (const edge of ["bleed", "margin"] as const) if ((next[edge] ?? 0) >= half) delete next[edge];
  return next;
}

/** The options a `page` change writes. */
export const pageOptions = (change: PageChange | null) => [...new Set(Object.entries(PAGE_STORED).flatMap(([name, keys]) => (!change || change[name as keyof PageChange] !== undefined ? keys : [])))];
