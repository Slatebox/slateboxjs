/**
 * The facts a note shows and where each comes from (keys/artwork.ts cite, stored as options.cite, the app's key): its check, with
 * no imports beyond the shared types, so the canvas's Invoker checks a room's package without the key tables in its
 * first load. The engine stores, copies and exports it and never interprets it; the app's Facts and sources panel and
 * its facts actions own its meaning (app docs/infographics-contract.md, E1).
 */
const CITE_STATUS = ["sourced", "unsourced", "changed"];
const SOURCE_KINDS = ["url", "doc"];
const FACT_FIELDS = ["id", "text", "display", "value", "status", "source"];
const SOURCE_FIELDS = ["kind", "ref", "title"];
const ID = /^[A-Za-z0-9_-]{1,64}$/;
/** The most facts one note cites. */
export const CITE_MAX_FACTS = 12;
const isObject = (value: unknown): value is Record<string, any> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const shortText = (value: unknown, max: number) => typeof value === "string" && value.length <= max;

/** What a note cites: { facts: [{ id, display, status, text?, value?, source? }] }. */
export interface NoteCite {
  facts: Array<{ id: string; display: string; status: string; text?: string; value?: number; source?: Record<string, any> }>;
}

/** The error sentence for a cite value (null takes it off), or null. */
export function checkCite(value: unknown, label: string): string | null {
  if (value === null) return null;
  if (!isObject(value)) return `${label} must be an object {facts: [...]}, or null.`;
  const unknown = Object.keys(value).filter((key) => key !== "facts");
  if (unknown.length) return `${label} has an unknown field: ${unknown.join(", ")}.`;
  if (!Array.isArray(value.facts) || value.facts.length < 1 || value.facts.length > CITE_MAX_FACTS) return `${label}.facts must list 1 to ${CITE_MAX_FACTS} facts.`;
  for (const [i, fact] of value.facts.entries()) {
    const at = `${label}.facts[${i}]`;
    if (!isObject(fact)) return `${at} must be an object {id, display, status, text?, value?, source?}.`;
    const extra = Object.keys(fact).filter((key) => !FACT_FIELDS.includes(key));
    if (extra.length) return `${at} has an unknown field: ${extra.join(", ")}.`;
    if (typeof fact.id !== "string" || !ID.test(fact.id)) return `${at}.id must be 1 to 64 letters, digits, _ or -.`;
    if (!shortText(fact.display, 80) || !fact.display) return `${at}.display must be the number as printed, 1 to 80 characters.`;
    if (!CITE_STATUS.includes(fact.status)) return `${at}.status must be one of ${CITE_STATUS.join(", ")}.`;
    if (fact.text !== undefined && !shortText(fact.text, 300)) return `${at}.text must be at most 300 characters.`;
    if (fact.value !== undefined && !(typeof fact.value === "number" && Number.isFinite(fact.value))) return `${at}.value must be a number.`;
    if (fact.source !== undefined) {
      const source = fact.source;
      if (!isObject(source) || !SOURCE_KINDS.includes(source.kind)) return `${at}.source must be an object whose kind is one of ${SOURCE_KINDS.join(", ")}.`;
      const odd = Object.keys(source).filter((key) => !SOURCE_FIELDS.includes(key));
      if (odd.length) return `${at}.source has an unknown field: ${odd.join(", ")}.`;
      if (source.ref !== undefined && !shortText(source.ref, 2000)) return `${at}.source.ref must be at most 2000 characters.`;
      if (source.title !== undefined && !shortText(source.title, 200)) return `${at}.source.title must be at most 200 characters.`;
    }
  }
  return null;
}

/** True when a stored cite is one the engine keeps (the Invoker's check for a room's package). */
export const isNoteCite = (value: unknown): value is NoteCite => value !== null && checkCite(value, "cite") === null;

/** A cite as stored (a deep copy: nothing outside holds it). */
export const copyCite = (value: NoteCite): NoteCite => JSON.parse(JSON.stringify(value));
