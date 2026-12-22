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

import { loadsNothing } from "../operations/svg-value";

const NS = "http://www.w3.org/2000/svg";
// (feImage loads a picture by address; every other fe* element only computes)
const TAGS = /^(?:svg|g|defs|title|desc|metadata|symbol|use|switch|a|style|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|textPath|image|linearGradient|radialGradient|stop|pattern|clipPath|mask|marker|filter|fe(?!Image)[A-Z][A-Za-z]+)$/;
// An attribute is kept when it is one this kind of element has (its own SVG interface names it: viewBox, gradientUnits,
// cx), a CSS property (fill, stroke-width), or one of these, which the interfaces name otherwise (in1, stdDeviationX).
const NAMES = /^(?:d|in|orient|order|radius|stdDeviation|baseFrequency|xml:space)$/;
type Styled = Element & ElementCSSInlineStyle & { css?: string };

/**
 * What a shape's <style> sheets say, written onto the elements it is for: a stronger selector's or a later rule's after the
 * others', an element's own style last of all. The app's reader of a deck's drawing has the same rule (svg-sheet.mjs):
 *   - a selector is a tag, .class, #id or several of those together, in at most four steps down (g .a rect.b). Any other,
 *     and every @ rule, is left out;
 *   - it is matched here, with an index of the elements, up to MAX_MATCHING; what it writes is counted, up to three times
 *     the drawing's own length and 2,000,000 characters. Past either, the shape is drawn without its sheets' styles, never with half of them;
 *   - only drawing properties are written, and made() checks each value.
 */
const MAX_MATCHING = 3e5;
const DRAWS = /^(fill|stroke|stop|flood|lighting|color|font|text|letter|word|white|writing|direction|unicode|dominant|alignment|baseline|paint|opacity|display|visibility|marker|clip|mask|filter|transform|vector|shape|image|mix|isolation)(-|$)/;
function inlineStyles(doc: Document, well: Element, length: number): void {
  const rules: [number, string[][], string][] = [];
  const index = new Map<string, Set<Styled>>();
  const all = well.querySelectorAll<Styled>("*");
  for (const el of all) {
    for (const key of [el.localName, "#" + el.id, ...Array.from(el.classList, (name) => "." + name)]) {
      if (!index.has(key)) index.set(key, new Set());
      index.get(key)!.add(el);
    }
  }
  for (const el of well.querySelectorAll("style")) {
    doc.head.append(el);
    for (const { selectorText, style } of (/print/.test(el.media) ? [] : (el.sheet?.cssRules ?? [])) as Iterable<CSSStyleRule>) {
      for (const name of Array.from(style ?? [])) if (!DRAWS.test(name)) style.removeProperty(name);
      // (a list inside a selector is not a list of selectors: a rule with one is left out whole)
      for (const selector of /[([\\]/.test(selectorText) ? [] : (selectorText?.split(", ") ?? [])) {
        const count = (mark: string) => selector.split(mark).length;
        // (a part is a tag, a .class or an #id)
        if (/^[-\w.# \x80-\uffff]+$/.test(selector) && count(" ") < 5) rules.push([count("#") * 1e8 + count(".") * 1e4 + count(" "), selector.split(" ").map((step) => step.match(/[.#]?[^.#]+/g)!), style.cssText]);
      }
    }
  }
  let work = MAX_MATCHING, written = Math.min(length * 3 + 1e4, 2e6);
  const is = (el: Element, step: string[]) => step.every((part) => (work--, index.get(part)?.has(el as Styled)));
  for (const [, steps, text] of rules.sort((a, b) => a[0] - b[0])) {
    const last = steps.pop()!;
    for (const el of index.get(last[0]) ?? []) {
      // (the nearest element above that fits a step is as good as any above it)
      let left = is(el, last) ? steps.length : -1;
      for (let at = el.parentElement; left > 0 && at && work > 0; at = at.parentElement) if (is(at, steps[left - 1])) left--;
      if (!left) {
        written -= text.length;
        el.css = (el.css ?? "") + text;
      }
      if (written < 0 || work < 0) return;
    }
  }
  for (const el of all) if (el.css) el.style.cssText = el.css + el.style.cssText;
}

/** A node made again from the names above; "" for one that is left out. Throws for one no shape is drawn with. */
function made(from: Node): Node | string {
  if (from.nodeType === 3) return from.nodeValue!;
  if (from.nodeType !== 1) return "";
  const { localName: tag, attributes, style } = from as Styled;
  // (an editor's own element, sodipodi:namedview)
  if (/^(?!svg:)\w+:/.test(tag)) return "";
  if ((from as Element).namespaceURI !== NS || !TAGS.test(tag)) throw tag;
  const el = document.createElementNS(NS, tag) as Styled;
  for (const { name, value, namespaceURI } of attributes) {
    const link = /^(?:xlink:)?href$/.test(name);
    // A picture by its address, or a part of the shape by its id. A link is drawn without its address.
    if (/^on/.test(name) || (link && !/^(?:\s*(?:(?:https?|mailto):|data:image\/)|[^:]*$)/i.test(value))) throw name;
    if (link ? tag === "image" || (tag !== "a" && /^\s*#/.test(value)) : name !== "style" && (NAMES.test(name) || name in from || name in style) && loadsNothing(value)) el.setAttributeNS(namespaceURI, name, value);
  }
  for (const name of Array.from(style)) {
    const value = style.getPropertyValue(name);
    if (loadsNothing(value)) el.style.setProperty(name, value);
  }
  el.append(...Array.from(from.childNodes, made));
  return /^(?:metadata|style)$/.test(tag) ? "" : el;
}

/** A legacy shape made again to be drawn; null when its markup holds anything a shape is not drawn with. */
export function legacySvg(svg: unknown): SVGGElement | null {
  try {
    const doc = document.implementation.createHTMLDocument("");
    const well = doc.createElementNS(NS, "g");
    well.innerHTML = svg as string;
    inlineStyles(doc, well, (svg as string).length);
    return made(well) as SVGGElement;
  } catch {
    return null;
  }
}

/** A legacy shape's markup written from what legacySvg made, for the ghost; null as legacySvg. */
export const legacySvgMarkup = (svg: unknown): string | null => legacySvg(svg)?.innerHTML ?? null;

/** Whether a legacy shape's markup holds nothing but a shape. */
export const legacySvgDrawable = (svg: unknown): boolean => Boolean(legacySvg(svg));
