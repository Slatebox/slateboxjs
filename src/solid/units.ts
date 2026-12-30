/** Real units: what a slate unit is in millimeters, and lengths as people type and read them. Pure. */
import type { Space3d, Unit } from "./types";

/** Millimeters in one of each unit; exact by definition. */
export const MM_PER: Readonly<Record<Unit, number>> = Object.freeze({ mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 });
export const UNITS = Object.freeze(Object.keys(MM_PER)) as readonly Unit[];

/** What may be stored (slate units, but mmPerUnit). A thickness, a hole's depth and space3d.thickness share a range. */
export const SOLID_LIMITS = Object.freeze({
  thickness: Object.freeze({ min: 0.01, max: 5000 }),
  base: Object.freeze({ min: -5000, max: 5000 }),
  mmPerUnit: Object.freeze({ min: 0.0001, max: 100000 }),
  /** Past any of these an outline is refused with too_complex, never worked on. */
  pathCharactersPerSlate: 400_000,
  segmentsPerSlate: 60_000,
  segmentsPerNote: 5_000,
  solidsPerFile: 1_500,
});

export const isUnit = (value: unknown): value is Unit => typeof value === "string" && Object.prototype.hasOwnProperty.call(MM_PER, value);
export const toMm = (value: number, unit: Unit): number => value * MM_PER[unit];
export const fromMm = (mm: number, unit: Unit): number => mm / MM_PER[unit];

/** The scale that makes `units` slate units `length` long in real life, or null when it cannot be stored. */
export function mmPerUnitFor(units: number, length: number, unit: Unit): number | null {
  const scale = toMm(length, unit) / units;
  const { min, max } = SOLID_LIMITS.mmPerUnit;
  return units > 0 && scale >= min && scale <= max ? scale : null;
}

/** Whether the slate has a real size that can be used. */
export const hasRealSize = (space: Pick<Space3d, "mmPerUnit"> | null | undefined): boolean => {
  const scale = space?.mmPerUnit;
  return typeof scale === "number" && scale >= SOLID_LIMITS.mmPerUnit.min && scale <= SOLID_LIMITS.mmPerUnit.max;
};

/**
 * A number as text files take it: at most `decimals` (6) places, no exponent, no trailing zeros and never "-0". The
 * same geometry worked out in two browsers differs in its last bits; written like this it reads the same.
 */
export function numberText(value: number, decimals = 6): string {
  if (!Number.isFinite(value)) throw new RangeError(`Not a number a file can hold: ${value}`);
  if (Math.abs(value) >= 1e15) throw new RangeError(`Too large for a file: ${value}`);
  const text = value.toFixed(decimals);
  const short = text.includes(".") ? text.replace(/\.?0+$/, "") : text;
  return short === "-0" ? "0" : short;
}

/** Decimals a length is shown with, so a hundredth of a millimeter still shows. */
const SHOWN: Readonly<Record<Unit, number>> = { mm: 2, cm: 3, m: 4, in: 3, ft: 4 };

/** "120", "4.724": a length given in mm, in `unit`, as people read it. */
export const lengthNumber = (mm: number, unit: Unit): string => numberText(fromMm(mm, unit), SHOWN[unit]);
/** "120 mm" */
export const formatLength = (mm: number, unit: Unit): string => `${lengthNumber(mm, unit)} ${unit}`;
/** "120 x 80 x 3 mm" */
export const formatSize = (mm: { x: number; y: number; z?: number }, unit: Unit): string =>
  `${[mm.x, mm.y, ...(mm.z === undefined ? [] : [mm.z])].map((side) => lengthNumber(side, unit)).join(" x ")} ${unit}`;

const UNIT_WORDS: Readonly<Record<string, Unit>> = {
  mm: "mm", millimeter: "mm", millimeters: "mm", millimetre: "mm", millimetres: "mm",
  cm: "cm", centimeter: "cm", centimeters: "cm", centimetre: "cm", centimetres: "cm",
  m: "m", meter: "m", meters: "m", metre: "m", metres: "m",
  in: "in", inch: "in", inches: "in", '"': "in", "”": "in", "″": "in",
  ft: "ft", foot: "ft", feet: "ft", "'": "ft", "’": "ft", "′": "ft",
};
const NUMBER = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d*)?|\.\d+)`;
// (made when one is read: a worker that reads none leaves them out)
const LENGTH = () => new RegExp(`^(${NUMBER})\\s*([a-z]+|["”″'’′])?$`, "i");
const FEET_INCHES = () => new RegExp(`^(\\d+)\\s*(?:ft|feet|foot|['’′])\\s*(${NUMBER})\\s*(?:in|inch|inches|["”″])?$`, "i");

function amount(text: string): number {
  const [whole, fraction] = /\s/.test(text) ? text.split(/\s+/) : text.includes("/") ? ["0", text] : [text, ""];
  if (!fraction) return Number(whole);
  const [top, bottom] = fraction.split("/").map(Number);
  return Number(whole) + top / bottom;
}

/**
 * A length as a person types it: "120", "3.5 mm", "4 1/2 in", "5' 3\"", "1.2m". A number alone is in `unit`. null when
 * it is not one positive length, so a box can say so instead of guessing (a comma is never read: 1,200 and 1,2 differ).
 */
export function parseLength(text: string, unit: Unit): { mm: number; value: number; unit: Unit } | null {
  const input = String(text ?? "").trim();
  if (input.length > 40) return null;
  let value: number, found: Unit = unit;
  const both = FEET_INCHES().exec(input);
  if (both) {
    found = "ft";
    value = Number(both[1]) + amount(both[2]) / 12;
  } else {
    const match = LENGTH().exec(input);
    if (!match) return null;
    if (match[2]) {
      const word = match[2].toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(UNIT_WORDS, word)) return null;
      found = UNIT_WORDS[word];
    }
    value = amount(match[1]);
  }
  return Number.isFinite(value) && value > 0 ? { mm: toMm(value, found), value, unit: found } : null;
}

/** The scales offered when a slate gets its real size, each with what its largest note (5000 units) then measures. */
export const SUGGESTED_SCALES: ReadonlyArray<{ id: "parts" | "sheets" | "rooms"; label: string; mmPerUnit: number; limit: string }> = Object.freeze([
  { id: "parts", label: "Small parts", mmPerUnit: 0.1, limit: "One note up to 500 mm" },
  { id: "sheets", label: "Sheet goods", mmPerUnit: 0.5, limit: "One note up to 2.5 m" },
  { id: "rooms", label: "Rooms", mmPerUnit: 10, limit: "One note up to 50 m" },
]);
