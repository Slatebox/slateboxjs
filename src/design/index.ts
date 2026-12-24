/**
 * slateboxjs/design: pages, looks and the checks of a design. Pure: no DOM, no drawing. A slate with no page never loads
 * it (link.ts); a server has it with slateboxjs/operations.
 */
export type * from "./types";
export { PAGE_KEY } from "../operations/keys/page";
export { DESIGN_KEY } from "../operations/keys/design";
export { settle, sizeOf, lookOf, designPackages, designDiff, WORN_IN } from "./settle";
export { loadContent, checkFields, DESIGN_FIELDS, field, fieldTakes, PAGE_UNITS, SLOTS, TEXT_FITS, COLOR_TOKENS, FONT_TOKENS } from "./fields";
export { UNITS_PER, NOTE_UNITS, SAFE_LINES, pageBox, keepIn, toUnits, fromUnits } from "./size";
export type { SafeLines, Sides } from "./size";
export { wordsKey, freshTextSet } from "./wordsKey";
export { wear, restyle } from "./look";
export type { Restyle } from "./look";
export { checkPage } from "./check";
/** What goes along with a page (view.ts and the plans). */
export * as pages from "./along";
