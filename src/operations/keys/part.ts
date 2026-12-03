/**
 * The part a note plays in an infographic section (keys/artwork.ts part): its check, with no
 * imports beyond the shared types, so the canvas's Invoker checks a room's package without the key
 * tables in its first load.
 */
import type { NotePart } from "../infographic";

const PART_FIELDS = ["section", "slot", "index", "manual"];
const SECTION = /^[A-Za-z0-9_-]{1,64}$/;
const SLOT = /^[a-z0-9-]{1,40}$/;
const isObject = (value: unknown): value is Record<string, any> => Boolean(value) && typeof value === "object" && !Array.isArray(value);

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

