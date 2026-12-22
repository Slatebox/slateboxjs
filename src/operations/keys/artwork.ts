/**
 * Artwork, role and part keys (owner: engine builder Y; E4, plus the role groups E5 exports).
 * See docs/infographics-engine-contract.md for the keys, their values and their live packages.
 *
 * NODE_KEYS (keys/node.ts) spreads ARTWORK_KEYS; SlateOperations.nodePackages calls artworkPackages.
 */
import type { NodeKey } from "./node";
import { checkValue, isObject, schemaFor, type ValueSpec } from "./values";
import { sanitizeArtwork } from "../artwork-sanitize";
import { checkPart, isNotePart } from "./part";
import { checkCite, copyCite, isNoteCite } from "./cite";
export { checkPart, isNotePart, checkCite, isNoteCite };
import { ARTWORK_ALIGNS, ARTWORK_FITS, ARTWORK_LIMITS, NOTE_ROLES, type StoredArtwork } from "../infographic";

const ARTWORK: ValueSpec = {
  type: "fields",
  nullable: true,
  fields: {
    svg: {
      type: "custom",
      check: (value, label) => {
        if (typeof value !== "string") return `${label} must be SVG markup: one <svg> element.`;
        const clean = sanitizeArtwork(value);
        return clean.ok ? null : `${label} is not usable: ${clean.message}`;
      },
      schema: {
        type: "string",
        maxLength: ARTWORK_LIMITS.maxChars,
        description:
          "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it.",
      },
    },
    "fit?": { type: "enum", values: ARTWORK_FITS, description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
    "align?": { type: "enum", values: ARTWORK_ALIGNS, description: "Where it sits when it does not fill the note (default xMidYMid)." },
    "tokens?": {
      type: "custom",
      check: (value, label) => {
        if (!isObject(value)) return `${label} must be an object of token names and colors.`;
        const entries = Object.entries(value);
        if (entries.length > ARTWORK_LIMITS.maxTokens) return `${label} may name at most ${ARTWORK_LIMITS.maxTokens} tokens.`;
        for (const [name, color] of entries) {
          if (!ARTWORK_LIMITS.tokenName.test(name)) return `${label} has the name "${name.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
          const problem = checkValue({ type: "color" }, color, `${label}.${name}`);
          if (problem) return problem;
        }
        return null;
      },
      schema: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 },
      },
    },
  },
};
/** The error sentence for an artwork value (null is allowed: it takes the artwork off), or null. */
export const checkArtwork = (value: unknown, label: string): string | null => checkValue(ARTWORK, value, label);

/** The part and cite schemas; part.ts and cite.ts check them. */
const PART: ValueSpec = {
  type: "fields",
  nullable: true,
  fields: {
    section: { type: "id" },
    slot: { type: "custom", check: () => null, schema: { type: "string", pattern: "^[a-z0-9-]{1,40}$" } },
    "index?": { type: "number", min: 0, max: 999, whole: "whole number" },
    "manual?": { type: "boolean" },
  },
};
const FACT: ValueSpec = {
  type: "fields",
  fields: {
    id: { type: "id" },
    display: { type: "string", minLength: 1, maxLength: 80 },
    status: { type: "enum", values: ["sourced", "unsourced", "changed"] },
    "text?": { type: "string", maxLength: 300 },
    "value?": { type: "custom", check: () => null, schema: { type: "number" } },
    "source?": {
      type: "fields",
      fields: { kind: { type: "enum", values: ["url", "doc"] }, "ref?": { type: "string", maxLength: 2000 }, "title?": { type: "string", maxLength: 200 } },
    },
  },
};
const CITE: ValueSpec = {
  type: "fields",
  nullable: true,
  fields: { facts: { type: "custom", check: () => null, schema: { type: "array", minItems: 1, maxItems: 12, items: schemaFor(FACT) } } },
};

/** artwork, role, part, cite. */
export const ARTWORK_KEYS: Record<string, NodeKey> = {
  artwork: {
    spec: () => ARTWORK,
    description:
      "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (options, value) => {
      const clean = value === null ? null : sanitizeArtwork(value.svg);
      if (clean && !clean.ok) return;
      delete options.svgString; // the same drawing under its old name (core/compat.ts), as a saved slate may hold it
      if (!clean) {
        delete options.svgContent;
        delete options.artwork;
        return;
      }
      const stored: StoredArtwork = {
        fit: value.fit ?? "meet",
        align: value.align ?? "xMidYMid",
        tokens: Object.fromEntries(Object.entries((value.tokens ?? {}) as Record<string, string>).map(([name, color]) => [name, color.trim()])),
        viewBox: clean.viewBox,
        v: 1,
      };
      options.svgContent = clean.svg;
      options.artwork = stored;
    },
    read: (options) => {
      const art = options.artwork;
      if (!isObject(art) || typeof options.svgContent !== "string") return null;
      return { fit: art.fit, align: art.align, tokens: { ...(art.tokens || {}) }, viewBox: Array.isArray(art.viewBox) ? [...art.viewBox] : null, chars: options.svgContent.length };
    },
  },
  role: {
    spec: () => ({ type: "enum", values: NOTE_ROLES, nullable: true }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (options, value) => {
      if (value === null) delete options.sbRole;
      else options.sbRole = value;
    },
    read: (options) => ((NOTE_ROLES as readonly string[]).includes(options.sbRole) ? options.sbRole : null),
  },
  part: {
    spec: () => ({ type: "custom", check: checkPart, schema: schemaFor(PART) }),
    description:
      "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (options, value) => {
      if (value === null) delete options.sbPart;
      else options.sbPart = { section: value.section, slot: value.slot, ...(value.index !== undefined ? { index: value.index } : {}), ...(value.manual !== undefined ? { manual: value.manual } : {}) };
    },
    read: (options) => (isNotePart(options.sbPart) ? { ...options.sbPart } : null),
  },
  cite: {
    spec: () => ({ type: "custom", check: checkCite, schema: schemaFor(CITE) }),
    description:
      "The facts the note shows and where each comes from: {facts: [{id, display, status (sourced, unsourced or changed), text?, value?, source? {kind url or doc, ref?, title?}}]}, 1 to 12 facts. Kept, copied and exported with the note; the engine never reads it. null for none.",
    store: (options, value) => {
      if (value === null) delete options.cite;
      else options.cite = copyCite(value);
    },
    read: (options) => (isNoteCite(options.cite) ? copyCite(options.cite) : null),
  },
};

/**
 * The live packages: onNodeArtworkChanged {id, svgContent, artwork} for artwork, and
 * onNodeOptionsChanged {id, options: {sbRole} | {sbPart}} for role and part.
 */
export function artworkPackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[] {
  const packages: any[] = [];
  if (changes.artwork !== undefined) {
    packages.push({ type: "onNodeArtworkChanged", data: { id, svgContent: options.svgContent ?? null, artwork: options.artwork ?? null } });
  }
  if (changes.role !== undefined) packages.push({ type: "onNodeOptionsChanged", data: { id, options: { sbRole: options.sbRole ?? null } } });
  if (changes.part !== undefined) packages.push({ type: "onNodeOptionsChanged", data: { id, options: { sbPart: options.sbPart ?? null } } });
  if (changes.cite !== undefined) packages.push({ type: "onNodeOptionsChanged", data: { id, options: { cite: options.cite ?? null } } });
  return packages;
}
