/**
 * legacySheets.ts: the <style> sheets of a legacy shape (legacySvg.ts). The canvas entry takes legacySheetsLazy.ts in its
 * place, for few icons have one.
 */
export type Styled = Element & ElementCSSInlineStyle & {
    css?: string;
};
declare function writeSheets(well: Element, length: number): void;
/** What writes a shape's sheets onto its elements. (again: the canvas entry's, which calls it once this is here.) */
export declare const sheetWriter: (_again?: () => void) => typeof writeSheets | undefined;
export {};
