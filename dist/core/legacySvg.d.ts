/**
 * legacySvg.ts: whether a legacy shape's svgContent (icons and shapes from before artwork notes) may be drawn as it
 * is. Every note with svgContent asks, so this stays in the canvas's first load; the artwork code (Artwork.ts) does not.
 */
/** Whether a legacy shape's markup holds nothing that could run (it is drawn as it is; an unsafe one is not drawn). */
export declare function legacySvgDrawable(svg: string): boolean;
