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
type Styled = Element & ElementCSSInlineStyle & { css?: string };
type Made = Element & ElementCSSInlineStyle & SvgPart & { children: HTMLCollection };

/**
 * What a shape's <style> sheets say, written onto the elements it is for: a stronger selector's or a later rule's after the
 * others', an element's own style last of all. The app's reader of a deck's drawing has the same rule (svg-sheet.mjs):
 *   - a selector is a tag, .class, #id or several of those together, in at most four steps down (g .a rect.b). Any other,
 *     and every @ rule, is left out;
 *   - it is matched here, with an index of the elements, up to MAX_MATCHING; what it writes is counted, up to three times
 *     the drawing's own length and 2,000,000 characters. Past either, the shape is drawn without its sheets' styles, never with half of them;
 *   - only drawing properties are written, and made() checks each value;
 *   - the browser never reads a sheet, only what is written onto an element: the sheet's text is taken apart here.
 */
const MAX_MATCHING = 3e5;
const DRAWS = /^\s*(fill|stroke|stop|flood|lighting|color|font|text|letter|word|white|writing|direction|unicode|dominant|alignment|baseline|paint|opacity|display|visibility|marker|clip|mask|filter|transform|vector|shape|image|mix|isolation)\b/i;
function inlineStyles(well: Element, length: number): void {
  const rules: [number, string[][], string][] = [];
  const index = new Map<string, Set<Styled>>();
  const all = well.querySelectorAll<Styled>("*");
  for (const el of all) {
    el.css = "";
    for (const key of [el.localName, "#" + el.id, ...Array.from(el.classList, (name) => "." + name)]) {
      index.set(key, (index.get(key) ?? new Set()).add(el));
    }
  }
  for (const el of well.querySelectorAll("style")) {
    let depth = 0, text = "", head = "";
    // (without its comments; and it may end in the middle of its last rule)
    if (!/print/.test(el.media)) for (const piece of (el.textContent!.replace(/\/\*[^]*?(\*\/|$)/g, "") + "}").split(/([{}])/)) {
      if (piece === "{") {
        // (what stands before a rule, in a rule or after an @import, is a piece of its own, and no declaration)
        if (!depth++) head = text.split(";").pop()!;
        text += ";";
      } else if (piece !== "}") {
        if (depth < 2) text += piece;
      } else if (depth && !--depth) {
        const css = text.split(";").filter((one) => DRAWS.test(one)).join(";") + ";";
        text = "";
        // (a list inside a selector is not a list of selectors: a rule with one is left out whole)
        for (const selector of head.split(/[([]/.test(head) ? "{" : ",")) {
          const steps = selector.trim().split(/\s+/);
          // (a part is a tag, a .class or an #id)
          if (steps.length < 5 && /^[-\w.#\s\x80-\uffff]{0,1000}$/.test(selector)) rules.push([steps.length + selector.split(".").length * 1e4 + selector.split("#").length * 1e8, steps.map((step) => step.split(/(?=[.#])/)), css]);
        }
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
        el.css += text;
      }
      if (written < 0 || work < 0) return all.forEach((one) => (one.css = ""));
    }
  }
}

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
 * than a browser draws at once (svg-parts.ts). own: gives it ids of its own, as every shape put in the page has.
 */
export function legacySvg(svg: unknown, own?: boolean): SVGGElement | null {
  scope = own ? `sb${++shapes}-` : "";
  try {
    const doc = document.implementation.createHTMLDocument("");
    const well = doc.createElementNS(NS, "g");
    well.innerHTML = (svg as string).replace(/(?<!-)style(?=\s*=)/gi, "$&\x01");
    inlineStyles(well, (svg as string).length);
    const shape = made(well) as SVGGElement;
    return drawsTooMuch(drawnParts(shape as unknown as SvgPart)) ? null : shape;
  } catch {
    return null;
  }
}

/** A legacy shape's markup written from what legacySvg made, for the ghost; null as legacySvg. */
export const legacySvgMarkup = (svg: unknown, own?: boolean): string | null => legacySvg(svg, own)?.innerHTML ?? null;

/** Whether a legacy shape's markup holds nothing but a shape. */
export const legacySvgDrawable = (svg: unknown): boolean => Boolean(legacySvg(svg));
