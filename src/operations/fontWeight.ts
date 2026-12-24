import { FONT_WEIGHTS } from "./infographicBasics";

/**
 * A stored weight as a number from 100 to 900: numbers as stored, the legacy "bold" as 700, and
 * "normal", nothing or anything unreadable as 400.
 */
export function readFontWeight(value: unknown): number {
  if (typeof value === "number" && (FONT_WEIGHTS as readonly number[]).includes(value)) return value;
  if (typeof value === "string") {
    const word = value.trim().toLowerCase();
    if (word === "bold") return 700;
    const n = Number(word);
    if ((FONT_WEIGHTS as readonly number[]).includes(n)) return n;
  }
  return 400;
}
