import type { SolidFormat } from "../types";
export interface SolidFormatInfo {
    /** The words people choose it by. */
    label: string;
    mimeType: string;
    extension: string;
    /** false: with no real size, 1 slate unit counts as 1 mm and the page says so. */
    needsScale: boolean;
}
/** The eight file types, in the order people are offered them. */
export declare const SOLID_FORMATS: Readonly<Record<SolidFormat, SolidFormatInfo>>;
