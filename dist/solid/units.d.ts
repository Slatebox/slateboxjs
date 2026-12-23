/** Real units: what a slate unit is in millimeters, and lengths as people type and read them. Pure. */
import type { Space3d, Unit } from "./types";
/** Millimeters in one of each unit; exact by definition. */
export declare const MM_PER: Readonly<Record<Unit, number>>;
export declare const UNITS: readonly Unit[];
/** What may be stored (slate units, but mmPerUnit). A thickness, a hole's depth and space3d.thickness share a range. */
export declare const SOLID_LIMITS: Readonly<{
    thickness: Readonly<{
        min: 0.01;
        max: 5000;
    }>;
    base: Readonly<{
        min: -5000;
        max: 5000;
    }>;
    mmPerUnit: Readonly<{
        min: 0.0001;
        max: 100000;
    }>;
    /** Past any of these an outline is refused with too_complex, never worked on. */
    pathCharactersPerSlate: 400000;
    segmentsPerSlate: 60000;
    segmentsPerNote: 5000;
    solidsPerFile: 1500;
}>;
export declare const isUnit: (value: unknown) => value is Unit;
export declare const toMm: (value: number, unit: Unit) => number;
export declare const fromMm: (mm: number, unit: Unit) => number;
/** The scale that makes `units` slate units `length` long in real life, or null when it cannot be stored. */
export declare function mmPerUnitFor(units: number, length: number, unit: Unit): number | null;
/** Whether the slate has a real size that can be used. */
export declare const hasRealSize: (space: Pick<Space3d, "mmPerUnit"> | null | undefined) => boolean;
/**
 * A number as text files take it: at most `decimals` (6) places, no exponent, no trailing zeros and never "-0". The
 * same geometry worked out in two browsers differs in its last bits; written like this it reads the same.
 */
export declare function numberText(value: number, decimals?: number): string;
/** "120", "4.724": a length given in mm, in `unit`, as people read it. */
export declare const lengthNumber: (mm: number, unit: Unit) => string;
/** "120 mm" */
export declare const formatLength: (mm: number, unit: Unit) => string;
/** "120 x 80 x 3 mm" */
export declare const formatSize: (mm: {
    x: number;
    y: number;
    z?: number;
}, unit: Unit) => string;
/**
 * A length as a person types it: "120", "3.5 mm", "4 1/2 in", "5' 3\"", "1.2m". A number alone is in `unit`. null when
 * it is not one positive length, so a box can say so instead of guessing (a comma is never read: 1,200 and 1,2 differ).
 */
export declare function parseLength(text: string, unit: Unit): {
    mm: number;
    value: number;
    unit: Unit;
} | null;
/** The scales offered when a slate gets its real size, each with what its largest note (5000 units) then measures. */
export declare const SUGGESTED_SCALES: ReadonlyArray<{
    id: "parts" | "sheets" | "rooms";
    label: string;
    mmPerUnit: number;
    limit: string;
}>;
