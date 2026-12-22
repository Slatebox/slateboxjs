/**
 * slateboxjs/solid: a slate's notes as solids with real thickness and holes, checked and written as files. No DOM, no
 * graphics library; the mesh kernel is passed in and only some slates need it. Run it in a worker: a large slate takes
 * longer than a frame. The browser view is slateboxjs/solid/view.
 *
 * What is here is small enough for a page to import for its units and file names alone. The work is fetched on first
 * use: by solidEngine, or all at once by loadSolids.
 */
export * from "./types";
export { SOLID_FORMATS } from "./write/formats";
export type { SolidFormatInfo } from "./write/formats";
export { loadKernel } from "./kernel";
export { loadSolids, solidEngine } from "./engine";
export { SolidRefusal, isSolidRefusal } from "./refusal";
export {
  MM_PER, UNITS, SOLID_LIMITS, SUGGESTED_SCALES, isUnit, toMm, fromMm, mmPerUnitFor, hasRealSize,
  formatLength, formatSize, lengthNumber, parseLength,
} from "./units";
export { safeFileName } from "./escape";
