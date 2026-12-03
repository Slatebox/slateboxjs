/**
 * The artwork sanitizer (E4, docs/infographics-engine-contract.md section 4.2).
 *
 * Pure: no DOM and no DOMParser, so it runs on the app server under plain Node as well as in the
 * browser. A small parser of its own reads one <svg> element, checks every element and attribute
 * against an allowlist, and writes the markup back out in one canonical form (the same input always
 * gives the same output, and sanitizing that output again changes nothing).
 *
 * It refuses, never strips: markup with anything outside the allowlist fails with a sentence naming
 * the first problem, so a caller sees why its artwork was not stored.
 */
import { ARTWORK_ELEMENTS, ARTWORK_LIMITS } from "./infographic";

export type ArtworkViewBox = [number, number, number, number];

export type SanitizeResult = { ok: true; svg: string; viewBox: ArtworkViewBox } | { ok: false; message: string };

/** One parsed element. Attribute values are decoded (entities resolved). */
export interface ArtworkElement {
  name: string;
  attrs: Array<[string, string]>;
  children: ArtworkChild[];
}
export type ArtworkChild = ArtworkElement | { text: string };

const SVG_NS = "http://www.w3.org/2000/svg";
const XLINK_NS = "http://www.w3.org/1999/xlink";

const ELEMENTS = new Set<string>(ARTWORK_ELEMENTS);
/** Only these may hold words (a title or description for screen readers). */
const TEXT_ELEMENTS = new Set(["title", "desc"]);

/** Attributes any kept element may carry. Presentation attributes only: no style, no class. */
const ATTRIBUTES = new Set([
  "id",
  // geometry
  "x", "y", "width", "height", "rx", "ry", "cx", "cy", "r", "fx", "fy", "fr",
  "x1", "y1", "x2", "y2", "d", "points", "pathLength", "transform", "viewBox", "preserveAspectRatio",
  // presentation
  "fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap",
  "stroke-linejoin", "stroke-miterlimit", "stroke-dasharray", "stroke-dashoffset", "opacity", "color",
  "visibility", "display", "clip-path", "clip-rule", "mask", "filter", "stop-color", "stop-opacity", "offset",
  "vector-effect", "shape-rendering", "color-interpolation", "color-interpolation-filters", "paint-order",
  // gradients, patterns, clips and masks
  "gradientUnits", "gradientTransform", "spreadMethod", "href", "xlink:href",
  "clipPathUnits", "maskUnits", "maskContentUnits", "patternUnits", "patternContentUnits", "patternTransform",
  // filters
  "filterUnits", "primitiveUnits", "in", "in2", "result", "stdDeviation", "dx", "dy", "flood-color",
  "flood-opacity", "operator", "k1", "k2", "k3", "k4", "mode", "type", "values", "baseFrequency",
  "numOctaves", "seed", "stitchTiles", "edgeMode",
  // the root
  "xmlns", "xmlns:xlink", "version",
]);

/** Filter attributes held to bounds a browser draws quickly: [lowest, highest] for each number in the value. */
const FILTER_BOUNDS: Record<string, [number, number]> = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1],
};

/** Token slots: the attribute names and the elements each may sit on (null: any). */
const TOKEN_ATTRIBUTES: Record<string, string | null> = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop",
};

const LOCAL_REF = /^#[A-Za-z_][\w.-]{0,127}$/;
const URL_CALL = /url\(\s*([^)]*?)\s*\)/gi;
const LOCAL_URL_TARGET = /^#[A-Za-z_][\w.-]{0,127}$/;
const ID_VALUE = /^[A-Za-z_][\w.-]{0,127}$/;
const FORBIDDEN_VALUE = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i;
const NAME = /^[A-Za-z_][\w:.-]*$/;
/** One attribute and its quoted value, read in place (sticky) so a long document is never copied. */
const ATTR = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y;
/** Deeper nesting than this is refused: real artwork never comes near it. */
const MAX_DEPTH = 64;
/** Raw input over this is refused before it is read (the stored limit applies to the output). */
const MAX_INPUT_CHARS = ARTWORK_LIMITS.maxChars * 2;

class Refusal extends Error {}
const refuse = (message: string): never => {
  throw new Refusal(message);
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(raw: string, where: string): string {
  return raw.replace(/&([^;\s&]{1,12});|&/g, (whole, name: string | undefined) => {
    if (!name) return refuse(`Artwork has a bare "&" in ${where}; write it as &amp;.`);
    if (ENTITIES[name] !== undefined) return ENTITIES[name];
    const numeric = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(name);
    if (numeric) {
      const code = numeric[1][0].toLowerCase() === "x" ? parseInt(numeric[1].slice(1), 16) : parseInt(numeric[1], 10);
      if (code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)) return String.fromCodePoint(code);
    }
    return refuse(`Artwork uses the entity ${whole} in ${where}, which is not allowed.`);
  });
}

const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const escapeText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Parse SVG markup into a tree, refusing anything outside the allowlist. Throws Refusal.
 * Comments and an XML declaration are skipped; a doctype, CDATA or processing instruction is refused.
 */
function parse(input: string): ArtworkElement {
  let at = 0;
  const roots: ArtworkElement[] = [];
  const stack: ArtworkElement[] = [];
  let elementCount = 0;
  let filterCount = 0;
  const len = input.length;

  while (at < len) {
    const lt = input.indexOf("<", at);
    const textEnd = lt === -1 ? len : lt;
    if (textEnd > at) {
      const raw = input.slice(at, textEnd);
      const parent = stack[stack.length - 1];
      if (raw.trim()) {
        if (!parent) refuse("Artwork must be one <svg> element, with nothing before or after it.");
        if (!TEXT_ELEMENTS.has(parent!.name)) refuse(`Artwork has words inside <${parent!.name}>; only <title> and <desc> may hold words.`);
        parent!.children.push({ text: decode(raw, `<${parent!.name}>`) });
      }
      at = textEnd;
    }
    if (lt === -1) break;

    if (input.startsWith("<!--", lt)) {
      const end = input.indexOf("-->", lt + 4);
      if (end === -1) refuse("Artwork has a comment that never ends.");
      at = end + 3;
      continue;
    }
    if (input.startsWith("<?xml", lt) && !stack.length && !roots.length) {
      const end = input.indexOf("?>", lt);
      if (end === -1) refuse("Artwork has an XML declaration that never ends.");
      at = end + 2;
      continue;
    }
    if (input.startsWith("<!", lt) || input.startsWith("<?", lt)) {
      const what = input.startsWith("<![CDATA[", lt) ? "a CDATA section" : input.startsWith("<!DOCTYPE", lt) || input.startsWith("<!doctype", lt) ? "a doctype" : "a processing instruction";
      refuse(`Artwork may not contain ${what}.`);
    }

    if (input[lt + 1] === "/") {
      const close = input.indexOf(">", lt);
      if (close === -1) refuse("Artwork has a closing tag that never ends.");
      const name = input.slice(lt + 2, close).trim();
      const open = stack.pop();
      if (!open || open.name !== name) refuse(`Artwork closes </${name}> where ${open ? `</${open.name}>` : "nothing"} was expected.`);
      at = close + 1;
      continue;
    }

    // An opening tag: its name, then its attributes, until > or />.
    let p = lt + 1;
    const nameMatch = /^[^\s/>]+/.exec(input.slice(p, p + 200));
    if (!nameMatch) refuse("Artwork has a tag without a name.");
    const name = nameMatch![0];
    p += name.length;
    if (!NAME.test(name)) refuse(`Artwork has a tag with an unreadable name: <${name.slice(0, 40)}>.`);
    if (!ELEMENTS.has(name)) refuse(`Artwork may not contain <${name}>. Allowed: ${ARTWORK_ELEMENTS.join(", ")}.`);
    if (stack.length === 0 && roots.length > 0) refuse("Artwork must be one <svg> element, with nothing before or after it.");
    if (stack.length === 0 && name !== "svg") refuse(`Artwork must start with <svg>, not <${name}>.`);
    if (stack.length >= MAX_DEPTH) refuse(`Artwork nests deeper than ${MAX_DEPTH} levels.`);
    elementCount += 1;
    if (elementCount > ARTWORK_LIMITS.maxElements) refuse(`Artwork has more than ${ARTWORK_LIMITS.maxElements} elements.`);
    // Filters cost every viewer a redraw: a few of them, never thousands.
    if (name.startsWith("fe") || name === "filter") {
      filterCount += 1;
      if (filterCount > ARTWORK_LIMITS.maxFilterElements) refuse(`Artwork has more than ${ARTWORK_LIMITS.maxFilterElements} filter elements.`);
    }

    const element: ArtworkElement = { name, attrs: [], children: [] };
    const seen = new Set<string>();
    let selfClosing = false;
    for (;;) {
      while (p < len && /\s/.test(input[p])) p++;
      if (p >= len) refuse(`Artwork has a <${name}> tag that never ends.`);
      if (input[p] === ">") {
        p++;
        break;
      }
      if (input[p] === "/" && input[p + 1] === ">") {
        p += 2;
        selfClosing = true;
        break;
      }
      ATTR.lastIndex = p;
      const attrMatch = ATTR.exec(input);
      if (!attrMatch) refuse(`Artwork has an attribute on <${name}> without a quoted value.`);
      const attr = attrMatch![1];
      const raw = attrMatch![3] ?? attrMatch![4] ?? "";
      p += attrMatch![0].length;
      if (seen.has(attr)) refuse(`Artwork gives <${name}> the attribute ${attr} twice.`);
      seen.add(attr);
      element.attrs.push([attr, checkAttribute(name, attr, decode(raw, `${attr} on <${name}>`))]);
    }

    const parent = stack[stack.length - 1];
    if (parent) parent.children.push(element);
    else roots.push(element);
    if (!selfClosing) stack.push(element);
    at = p;
  }

  if (stack.length) refuse(`Artwork never closes <${stack[stack.length - 1].name}>.`);
  if (roots.length !== 1) refuse("Artwork must be one <svg> element.");
  return roots[0];
}

/** Check one attribute; returns its value (unchanged) or throws Refusal. */
function checkAttribute(element: string, attr: string, value: string): string {
  const lower = attr.toLowerCase();
  if (lower.startsWith("on")) refuse(`Artwork may not carry event attributes (${attr} on <${element}>).`);
  if (lower === "style" || lower === "class") refuse(`Artwork may not use ${lower} attributes (on <${element}>); use presentation attributes such as fill and stroke.`);
  if (attr in TOKEN_ATTRIBUTES) {
    const only = TOKEN_ATTRIBUTES[attr];
    if (only && element !== only) refuse(`${attr} goes on <${only}> only (found on <${element}>).`);
    if (!ARTWORK_LIMITS.tokenName.test(value)) refuse(`Artwork token name "${value.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`);
    return value;
  }
  if (!ATTRIBUTES.has(attr)) refuse(`Artwork may not use the attribute ${attr} (on <${element}>).`);
  if (attr === "xmlns") {
    if (value !== SVG_NS) refuse(`Artwork's xmlns must be ${SVG_NS}.`);
    return value;
  }
  if (attr === "xmlns:xlink") {
    if (value !== XLINK_NS) refuse(`Artwork's xmlns:xlink must be ${XLINK_NS}.`);
    return value;
  }
  if (attr === "id") {
    if (!ID_VALUE.test(value)) refuse(`Artwork id "${value.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`);
    return value;
  }
  if (attr === "href" || attr === "xlink:href") {
    if (!LOCAL_REF.test(value)) refuse(`Artwork may link only to its own parts (#id); ${attr} on <${element}> points elsewhere.`);
    return value;
  }
  // Filter values that would freeze whoever opens the slate (a blur thousands wide, noise of a thousand octaves).
  const bound = FILTER_BOUNDS[attr];
  if (bound) {
    const numbers = value.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (!numbers.length || numbers.some((n) => !Number.isFinite(n) || n < bound[0] || n > bound[1]))
      refuse(`Artwork's ${attr} on <${element}> must be from ${bound[0]} to ${bound[1]}.`);
  }
  if (FORBIDDEN_VALUE.test(value)) refuse(`Artwork's ${attr} on <${element}> holds a script, data or import address, which is not allowed.`);
  if (/url\s*\(/i.test(value)) {
    for (const match of value.matchAll(URL_CALL)) {
      const target = match[1].replace(/^['"]|['"]$/g, "");
      if (!LOCAL_URL_TARGET.test(target)) refuse(`Artwork may use url() only for its own parts, as url(#id); ${attr} on <${element}> points elsewhere.`);
    }
    // Every url( must have been a whole url(#id) call.
    if ((value.match(/url\s*\(/gi) || []).length !== (value.match(URL_CALL) || []).length) {
      refuse(`Artwork's ${attr} on <${element}> has an unfinished url().`);
    }
  }
  return value;
}

/** Write a tree back out as markup. */
export function serializeArtwork(element: ArtworkElement): string {
  const attrs = element.attrs.map(([name, value]) => ` ${name}="${escapeAttr(value)}"`).join("");
  if (!element.children.length) return `<${element.name}${attrs}/>`;
  const inner = element.children.map((child) => ("text" in child ? escapeText(child.text) : serializeArtwork(child))).join("");
  return `<${element.name}${attrs}>${inner}</${element.name}>`;
}

const attrOf = (element: ArtworkElement, name: string) => element.attrs.find(([key]) => key === name)?.[1];

function viewBoxOf(root: ArtworkElement): ArtworkViewBox {
  const raw = attrOf(root, "viewBox");
  if (raw !== undefined) {
    const parts = raw.trim().split(/[\s,]+/).map(Number);
    if (parts.length !== 4 || !parts.every(Number.isFinite) || parts[2] <= 0 || parts[3] <= 0) {
      return refuse(`Artwork's viewBox "${raw.slice(0, 60)}" must be four numbers with a positive width and height.`);
    }
    return parts as ArtworkViewBox;
  }
  const size = (name: string) => {
    const value = attrOf(root, name);
    const match = value !== undefined ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(value) : null;
    return match ? Number(match[1]) : NaN;
  };
  const width = size("width");
  const height = size("height");
  if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) return [0, 0, width, height];
  return refuse("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}

/** Every token name the markup uses. */
function tokensIn(element: ArtworkElement, into = new Set<string>()): Set<string> {
  for (const [name, value] of element.attrs) if (name in TOKEN_ATTRIBUTES) into.add(value);
  for (const child of element.children) if (!("text" in child)) tokensIn(child, into);
  return into;
}

function usesXlink(element: ArtworkElement): boolean {
  return element.attrs.some(([name]) => name === "xlink:href") || element.children.some((child) => !("text" in child) && usesXlink(child));
}

/**
 * Parse already-sanitized markup back into its tree (the renderer and the exporters read it this
 * way). Returns null when the markup is not acceptable artwork.
 */
export function parseArtwork(svg: string): ArtworkElement | null {
  try {
    return parse(svg);
  } catch (error) {
    if (error instanceof Refusal) return null;
    throw error;
  }
}

/**
 * Check and normalize artwork markup. On success: the canonical markup (the root carries the SVG
 * namespace, and the XLink namespace when it links with xlink:href) and its viewBox. On failure:
 * the sentence naming the first problem.
 */
export function sanitizeArtwork(svg: string): SanitizeResult {
  if (typeof svg !== "string" || !svg.trim()) return { ok: false, message: "Artwork must be SVG markup: one <svg> element." };
  if (svg.length > MAX_INPUT_CHARS) return { ok: false, message: `Artwork is longer than ${MAX_INPUT_CHARS} characters.` };
  try {
    const root = parse(svg.replace(/^﻿/, ""));
    const viewBox = viewBoxOf(root);
    const tokens = tokensIn(root);
    if (tokens.size > ARTWORK_LIMITS.maxTokens) refuse(`Artwork uses ${tokens.size} token names; at most ${ARTWORK_LIMITS.maxTokens} are allowed.`);
    // The root always names its namespaces, first, so the markup stands alone as a file.
    const rest = root.attrs.filter(([name]) => name !== "xmlns" && name !== "xmlns:xlink");
    root.attrs = [["xmlns", SVG_NS], ...(usesXlink(root) ? [["xmlns:xlink", XLINK_NS] as [string, string]] : []), ...rest];
    const out = serializeArtwork(root);
    if (out.length > ARTWORK_LIMITS.maxChars) refuse(`Artwork is ${out.length} characters once cleaned; at most ${ARTWORK_LIMITS.maxChars} are allowed.`);
    return { ok: true, svg: out, viewBox };
  } catch (error) {
    if (error instanceof Refusal) return { ok: false, message: error.message };
    throw error;
  }
}
