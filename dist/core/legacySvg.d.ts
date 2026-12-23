/**
 * legacySvg.ts: draws a legacy shape's svgContent (icons and shapes from before artwork notes). Every note with
 * svgContent asks, so this stays in the canvas's first load; the artwork code (Artwork.ts) does not.
 *
 * The markup is never put into the page. The browser reads it in a document of its own, where nothing runs or loads, and
 * the shape is built again from what it read: only the elements and attributes named here, made one by one. Nothing is
 * written out as markup and read a second time, so no two readers can take it differently.
 *
 * A shape with any other element of the page's, an event attribute or an address that is not a page's is not drawn at
 * all. An attribute that is not named here is left out, and so is an editor's own element (sodipodi:namedview, rdf:RDF).
 * A <style>'s rules are written onto the elements they match, so a shape's style never reaches the page or another shape.
 */
/**
 * A legacy shape made again to be drawn; null when its markup holds anything a shape is not drawn with, or comes to more
 * than a browser draws at once (svg-parts.ts), the pictures it holds among it. own: gives it ids of its own, as every shape
 * put in the page has; one whose pictures or sheets can't be read yet is null, and again() is called when they can.
 */
export declare function legacySvg(svg: unknown, own?: boolean, again?: () => void): SVGGElement | null;
/** A legacy shape's markup written from what legacySvg made, for the ghost; null as legacySvg. */
export declare const legacySvgMarkup: (svg: unknown, own?: boolean) => string | null;
/** Whether a legacy shape's markup holds nothing but a shape. */
export declare const legacySvgDrawable: (svg: unknown) => boolean;
