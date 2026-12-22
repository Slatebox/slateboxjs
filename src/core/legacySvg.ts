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
type Styled = Element & ElementCSSInlineStyle;

/**
 * Each <style> rule's declarations, onto the elements it matches: a stronger selector's or a later rule's after the
 * others', an element's own style last of all. The rules are matched and written up to MAX_WORK, far past any drawing's
 * sheet (1,000 class rules over 5,000 shapes); past it, or past MAX_TIME, the shape is not drawn.
 *
 * A selector is one a drawing's sheet has: short, of a few parts (.cls-1, #id, g .a, a + b, rect:not(.b)), with the states
 * named here and nothing but one plain name, state, attribute or number in a bracket. Any other is left out: one that looks
 * at an element's inside or at all it stands beside (:has, a ~ b, :nth-last-child), or from within a bracket (:not(g g)),
 * reads the drawing over and over. The app's reader of a deck's drawing has the same rule (svg-values.mjs plainSheet).
 */
const MAX_WORK = 4e7;
const MAX_TIME = 2000;
// 200 characters, a mark or a state not named above, or an eighth part.
const LEFT_OUT = /^.{200}|[()~]|:(?!not|is|where|nth-child|(first|last|only)-)|([ >+]+[^ >+]+){7}/;
function inlineStyles(doc: Document, well: Element): void {
  const rules: [number, string, string][] = [];
  for (const sheet of well.querySelectorAll<SVGStyleElement>("style")) {
    doc.head.append(sheet);
    for (const { selectorText, style } of (sheet.sheet?.cssRules ?? []) as Iterable<CSSStyleRule>) {
      for (const selector of selectorText?.split(",") ?? []) {
        // (as the browser writes it: one space between parts, \( for a bracket in a name)
        if (LEFT_OUT.test(selector.replace(/\\.|\([-+\w.#:[\]="]{1,99}\)/g, ""))) continue;
        // ids, then classes, attributes and states, then names (close enough for a drawing's own sheet)
        const count = (part: string | RegExp) => selector.split(part).length;
        rules.unshift([count("#") * 999 + count(/[.[:]/) * 99 + count(/\b[ >+]/), selector, style.cssText]);
      }
    }
  }
  const all = well.querySelectorAll<Styled & { css?: string }>("*");
  const end = Date.now() + MAX_TIME;
  let left = MAX_WORK;
  for (const [, selector, css] of rules.sort((a, b) => b[0] - a[0])) {
    // (a browser may count a shape's place among the others anew for each)
    left -= selector.length * all.length * (/nth/.test(selector) ? all.length / 16 : 1);
    if (left < 0 || Date.now() > end) throw left;
    for (const el of well.querySelectorAll<Styled & { css?: string }>(selector)) {
      if ((left -= css.length * 9) < 0) throw left;
      el.css = css + (el.css ?? el.style.cssText);
    }
  }
  for (const el of all) if (el.css) el.style.cssText = el.css;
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
    inlineStyles(doc, well);
    return made(well) as SVGGElement;
  } catch {
    return null;
  }
}

/** A legacy shape's markup written from what legacySvg made, for the ghost; null as legacySvg. */
export const legacySvgMarkup = (svg: unknown): string | null => legacySvg(svg)?.innerHTML ?? null;

/** Whether a legacy shape's markup holds nothing but a shape. */
export const legacySvgDrawable = (svg: unknown): boolean => Boolean(legacySvg(svg));
