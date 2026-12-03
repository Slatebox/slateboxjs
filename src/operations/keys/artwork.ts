/**
 * Artwork, role and part keys (owner: engine builder Y; E4, plus the role groups E5 exports).
 * See docs/infographics-engine-contract.md for the keys, their values and their live packages.
 *
 * NODE_KEYS (keys/node.ts) spreads ARTWORK_KEYS; SlateOperations.nodePackages calls artworkPackages.
 */
import type { NodeKey } from "./node";
import { checkValue, isObject } from "./values";
import { sanitizeArtwork } from "../artwork-sanitize";
import { ARTWORK_ALIGNS, ARTWORK_FITS, ARTWORK_LIMITS, NOTE_ROLES, type NotePart, type StoredArtwork } from "../infographic";

const ARTWORK_FIELDS = ["svg", "fit", "align", "tokens"];
const PART_FIELDS = ["section", "slot", "index", "manual"];
const SECTION = /^[A-Za-z0-9_-]{1,64}$/;
const SLOT = /^[a-z0-9-]{1,40}$/;

/** The error sentence for an artwork value (null is allowed: it takes the artwork off), or null. */
export function checkArtwork(value: unknown, label: string): string | null {
  if (value === null) return null;
  if (!isObject(value)) return `${label} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const unknown = Object.keys(value).filter((key) => !ARTWORK_FIELDS.includes(key));
  if (unknown.length) return `${label} has an unknown field: ${unknown.join(", ")}.`;
  if (value.fit !== undefined && !(ARTWORK_FITS as readonly unknown[]).includes(value.fit)) return `${label}.fit must be one of: ${ARTWORK_FITS.join(", ")}.`;
  if (value.align !== undefined && !(ARTWORK_ALIGNS as readonly unknown[]).includes(value.align)) return `${label}.align must be one of: ${ARTWORK_ALIGNS.join(", ")}.`;
  if (value.tokens !== undefined) {
    if (!isObject(value.tokens)) return `${label}.tokens must be an object of token names and colors.`;
    const entries = Object.entries(value.tokens);
    if (entries.length > ARTWORK_LIMITS.maxTokens) return `${label}.tokens may name at most ${ARTWORK_LIMITS.maxTokens} tokens.`;
    for (const [name, color] of entries) {
      if (!ARTWORK_LIMITS.tokenName.test(name)) return `${label}.tokens has the name "${name.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const problem = checkValue({ type: "color" }, color, `${label}.tokens.${name}`);
      if (problem) return problem;
    }
  }
  if (typeof value.svg !== "string") return `${label}.svg must be SVG markup: one <svg> element.`;
  const clean = sanitizeArtwork(value.svg);
  return clean.ok ? null : `${label}.svg is not usable: ${clean.message}`;
}

/** The error sentence for a part value (null takes it off), or null. */
export function checkPart(value: unknown, label: string): string | null {
  if (value === null) return null;
  if (!isObject(value)) return `${label} must be an object {section, slot, index?, manual?}, or null.`;
  const unknown = Object.keys(value).filter((key) => !PART_FIELDS.includes(key));
  if (unknown.length) return `${label} has an unknown field: ${unknown.join(", ")}.`;
  if (typeof value.section !== "string" || !SECTION.test(value.section)) return `${label}.section must be 1 to 64 letters, digits, _ or -.`;
  if (typeof value.slot !== "string" || !SLOT.test(value.slot)) return `${label}.slot must be 1 to 40 of a-z, 0-9 and -.`;
  if (value.index !== undefined && !(Number.isInteger(value.index) && value.index >= 0 && value.index <= 999)) return `${label}.index must be a whole number from 0 to 999.`;
  if (value.manual !== undefined && typeof value.manual !== "boolean") return `${label}.manual must be true or false.`;
  return null;
}

/** True when a stored part is one the engine draws (the Invoker's check for a room's package). */
export const isNotePart = (value: unknown): value is NotePart => value !== null && checkPart(value, "part") === null;

function artworkSchema(): Record<string, any> {
  return {
    type: ["object", "null"],
    additionalProperties: false,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: ARTWORK_LIMITS.maxChars,
        description:
          "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it.",
      },
      fit: { type: "string", enum: [...ARTWORK_FITS], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...ARTWORK_ALIGNS], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 },
      },
    },
  };
}

function partSchema(): Record<string, any> {
  return {
    type: ["object", "null"],
    additionalProperties: false,
    required: ["section", "slot"],
    properties: {
      section: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" },
      slot: { type: "string", pattern: "^[a-z0-9-]{1,40}$" },
      index: { type: "integer", minimum: 0, maximum: 999 },
      manual: { type: "boolean" },
    },
  };
}

/** artwork, role, part. */
export const ARTWORK_KEYS: Record<string, NodeKey> = {
  artwork: {
    spec: () => ({ type: "custom", check: checkArtwork, schema: artworkSchema() }),
    description:
      "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (options, value) => {
      if (value === null) {
        delete options.svgContent;
        delete options.artwork;
        return;
      }
      const clean = sanitizeArtwork(value.svg);
      if (!clean.ok) return;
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
    spec: () => ({ type: "custom", check: checkPart, schema: partSchema() }),
    description:
      "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (options, value) => {
      if (value === null) delete options.sbPart;
      else options.sbPart = { section: value.section, slot: value.slot, ...(value.index !== undefined ? { index: value.index } : {}), ...(value.manual !== undefined ? { manual: value.manual } : {}) };
    },
    read: (options) => (isNotePart(options.sbPart) ? { ...options.sbPart } : null),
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
  return packages;
}
