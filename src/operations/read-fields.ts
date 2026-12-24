/** What the readers of a note's content share (media, photo, ink): a value's fields, its text and its sizes. */

/** Why a value is not an object with these fields alone, or "". what: "the photo's url, width and height". */
export function fieldsProblem(value: unknown, what: string, allowed: readonly string[]): string {
  if (!value || typeof value !== "object" || Array.isArray(value)) return `must be an object with ${what}.`;
  const unknown = Object.keys(value).filter((key) => !allowed.includes(key));
  return unknown.length ? `has fields it does not take: ${unknown.join(", ")}.` : "";
}

/** A value as one line of text, at most max long; undefined for anything else. */
export const cleanText = (value: unknown, max: number): string | undefined => {
  if (typeof value !== "string") return undefined;
  // eslint-disable-next-line no-control-regex
  const text = value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
  return text || undefined;
};

/** A picture's width or height as a whole number; undefined for anything else. */
export const dimension = (value: unknown) => (typeof value === "number" && Number.isFinite(value) && value > 0 && value <= 10000 ? Math.round(value) : undefined);
