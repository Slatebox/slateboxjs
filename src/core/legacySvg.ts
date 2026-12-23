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

import { pictureReader } from "./heldPictures";
import { sheetWriter, type Styled } from "./legacySheets";
import { drawnParts, drawsTooMuch, type SvgPart } from "../operations/svg-parts";
import { deep, loadsNothing } from "../operations/svg-value";

const NS = "http://www.w3.org/2000/svg";
// (feImage loads a picture by address; every other fe* element only computes)
const TAGS = /^(svg|g|defs|title|desc|symbol|use|switch|a|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|textPath|image|linearGradient|radialGradient|stop|pattern|clipPath|mask|marker|filter|fe(?!Image)[A-Z][A-Za-z]+)$/;
// An attribute is kept when it is one this kind of element has (its own SVG interface names it: viewBox, gradientUnits,
// cx), a CSS property (fill, stroke-width), or one of these, which the interfaces name otherwise (in1, stdDeviationX).
const NAMES = /^(d|in|orient|order|radius|stdDeviation|baseFrequency|xml:space)$/;
// An element's own style is named style\x01 while the browser reads the markup, and is given back once its text was looked at.
// The words of a shape lose that mark again (made).
type Made = Element & ElementCSSInlineStyle & SvgPart & { children: HTMLCollection };

// What the ids of the shape being made start with, so that a part is found in its own shape and never in another note's.
let scope = "";
let shapes = 0;
const scoped = (value: string, link?: boolean) => value.replace(link ? /^\s*#/ : /url\(\s*["']?#/gi, "$&" + scope);

/** A node made again from the names above; "" for one that is left out. Throws for one no shape is drawn with. */
function made(from: Node): Node | string {
  if (from.nodeType === 3) return from.textContent!.replace(/\x01/g, "");
  if (from.nodeType !== 1) return "";
  let { localName: tag, attributes, style, css = "" } = from as Styled;
  // (an editor's own element, sodipodi:namedview; and what is not drawn)
  if (/^(?!svg:)\w+:|^(metadata|style)$/.test(tag)) return "";
  if ((from as Element).namespaceURI !== NS || !TAGS.test(tag)) throw tag;
  // (with its name, attributes and styles as they are counted: svg-parts.ts)
  const el = Object.assign(document.createElementNS(NS, tag), { name: tag, attrs: [] as [string, string][] }) as Element as Made;
  for (const { name, value, namespaceURI } of attributes) {
    const link = /^(xlink:)?href$/.test(name);
    // A picture by its address, or a part of the shape by its id. A link is drawn without its address.
    if (/^on/.test(name) || (link && !/^(\s*((https?|mailto):|data:image\/)|[^:]*$)/i.test(value))) throw name;
    if (name === "style\x01") css += value;
    if (link ? tag === "image" || (tag !== "a" && /^\s*#/.test(value)) : (NAMES.test(name) || name in from || name in style) && loadsNothing(value)) {
      const own = name === "id" ? scope + value : scoped(value, link);
      el.setAttributeNS(namespaceURI, name, own);
      el.attrs.push([name, own]);
    }
  }
  style.cssText = deep(css) ? "" : css;
  for (const name of Array.from(style)) {
    const value = style.getPropertyValue(name);
    // (a custom property is read again in every one that names it, so none holds a color-mix() or a part of the shape)
    if (loadsNothing(value) && !/^--.*(mix|url)/is.test(name + value)) {
      const own = scoped(value);
      el.style.setProperty(name, own);
      el.attrs.push([name, own]);
    }
  }
  el.append(...Array.from(from.childNodes, made));
  return el;
}

/**
 * A legacy shape made again to be drawn; null when its markup holds anything a shape is not drawn with, or comes to more
 * than a browser draws at once (svg-parts.ts), the pictures it holds among it. own: gives it ids of its own, as every shape
 * put in the page has; one whose pictures or sheets can't be read yet is null, and again() is called when they can.
 */
export function legacySvg(svg: unknown, own?: boolean, again = () => {}): SVGGElement | null {
  const reader = own && /image/i.test(svg as string) ? pictureReader(again) : null;
  const sheets = /<style/i.test(svg as string) ? sheetWriter(again) : null;
  scope = own ? `sb${++shapes}-` : "";
  if (reader !== undefined && sheets !== undefined) try {
    const doc = document.implementation.createHTMLDocument("");
    const well = doc.createElementNS(NS, "g");
    well.innerHTML = (svg as string).replace(/(?<!-)style(?=\s*=)/gi, "$&\x01");
    sheets?.(well, (svg as string).length);
    const shape = made(well) as SVGGElement;
    if (!drawsTooMuch(drawnParts(shape as unknown as SvgPart)) && !reader?.markupDrawsTooMuch(shape.outerHTML)) return shape;
  } catch {
    // (what made refuses is not drawn)
  }
  return null;
}

/** A legacy shape's markup written from what legacySvg made, for the ghost; null as legacySvg. */
export const legacySvgMarkup = (svg: unknown, own?: boolean): string | null => legacySvg(svg, own)?.innerHTML ?? null;

/** Whether a legacy shape's markup holds nothing but a shape. */
export const legacySvgDrawable = (svg: unknown): boolean => Boolean(legacySvg(svg));
