/**
 * An SVG picture held in its own address (data:image/svg+xml,…), read for what it comes to when it is drawn
 * (svg-parts.ts). The picture is only counted: what is drawn, and what is stored, stays as it was written.
 *
 * It is read as a tree of parts. What a browser would add to it is added: a style sheet's paint on every element its
 * rule may fit, an animation's values on what it moves, and a picture inside it as a part it uses. What can't be told
 * counts as more, never as less. A picture that is not quite XML may be read wrong here: no browser draws one.
 * Linear in the picture's length, and it keeps no more of it than the largest drawing needs: a drawing and all it holds
 * have one budget (Budget, spend), and reading stops where it ends. Pure, for the engine and for a server, which reads a
 * long one in steps (…InSteps) and answers others in between.
 */
import { drawnParts, drawsTooMuch, idsIn, type SvgPart } from "./svg-parts";

/** More than any browser draws. */
class TooMuch extends Error {}

/** The most parts a drawing may have with the pictures it holds: about ten times the busiest real drawing's. */
export const MOST_PARTS = 25e4;
/** What there still is for what is read: its parts, the work of reading them, and that of counting them (svg-parts.ts). */
export type Budget = { parts: number; work: number; left: number };
// (left: what drawnParts in svg-parts.ts does at most)
export const budget = (): Budget => ({ parts: MOST_PARTS, work: 2e6, left: 6e6 });

/** A text's parts (tags, attributes, declarations, rules) counted roughly, before it is read: each <, =, ; and {. Past most, most + 1. */
export function roughParts(text: string, most = MOST_PARTS): number {
  let count = 0;
  for (const sign of "<=;{") for (let at = -1; (at = text.indexOf(sign, at + 1)) >= 0; ) if (++count > most) return count;
  return count;
}

type Part = SvgPart & { children: Array<Part | { text: string }> };
const part = (name: string, attrs: Array<[string, string]> = [], children: Part["children"] = []): Part => ({ name, attrs, children });

// Encodings in which the marks of a tag are written as in plain text.
const PLAIN = /^(utf-?8|us-ascii|ascii|latin1|iso-8859-\d+|windows-125\d)$/i;

const HEX = /^[0-9a-f]{2}$/i;
/** The bytes a percent-coded text stands for. */
function bytesOf(text: string): Uint8Array {
  const given = new TextEncoder().encode(text);
  if (!text.includes("%")) return given;
  let length = 0;
  for (let i = 0; i < given.length; i++) {
    const hex = given[i] === 37 ? String.fromCharCode(given[i + 1], given[i + 2]) : "";
    const coded = hex && HEX.test(hex);
    given[length++] = coded ? parseInt(hex, 16) : given[i];
    if (coded) i += 2;
  }
  return given.subarray(0, length);
}

/** The text of an SVG held in its address; null for any other address (a browser draws no SVG under another type). */
export function heldSvg(address: unknown): string | null {
  const given = typeof address === "string" ? address.trimStart().replace(/^[\0-\x20]+/, "") : "";
  if (!/^d\s*a\s*t\s*a\s*:/i.test(given)) return null;
  const comma = given.indexOf(",");
  let head = given.slice(0, Math.max(comma, 0)).replace(/[\0-\x20]/g, "");
  // (as it is written: a coded one is no mark)
  const coded = /;base64$/i.test(head);
  try {
    head = decodeURIComponent(head);
  } catch {}
  if (!/^data:image\/svg\+xml(;|$)/i.test(head)) return null;
  let bytes = bytesOf(given.slice(comma + 1).replace(/#[^]*/, ""));
  if (coded)
    try {
      const letters = atob(new TextDecoder().decode(bytes));
      bytes = new Uint8Array(letters.length);
      for (let i = 0; i < bytes.length; i++) bytes[i] = letters.charCodeAt(i);
    } catch {
      return null;
    }
  const start = String.fromCharCode(...bytes.subarray(0, 300));
  const named = [/;charset=["']?([^;"']*)/i.exec(head)?.[1], /^[^<]{0,9}<\?xml[^>]*?encoding\s*=\s*["']([^"']*)/.exec(start)?.[1]].map((name) => name?.trim()).filter(Boolean);
  const wide = /^\xfe\xff|^\0/.test(start) ? "utf-16be" : /^\xff\xfe|^[^]\0/.test(start) ? "utf-16le" : "";
  if (!wide && !named.every((name) => PLAIN.test(name!))) throw new TooMuch();
  return new TextDecoder(wide || named[0] || "utf-8").decode(bytes);
}

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
// (each one that is not closed ends with the text, so the text is walked once. A document type is read in the forms drawing
// programs write: its name and address, and entities that stand for plain text.)
const TOKEN = /<!--[^]*?(?:-->|$)|<!\[CDATA\[([^]*?)(?:\]\]>|$)|<\?[^]*?(?:\?>|$)|<!DOCTYPE\s+svg(?:\s+(?:PUBLIC\s+["']-\/\/W3C\/\/DTD SVG [^"'&<]*["']|SYSTEM)\s+(?:"[^"]*"|'[^']*'))?\s*(?:\[(?:\s|<!ENTITY\s+[\w.:-]+\s+(?:"[^"<&%]*"|'[^'<&%]*')\s*>)*\]\s*)?>|<\/([^\s<>]+)\s*>|<([^\s<>/!?]+)(?=[\s/>])((?:"[^"<]*"|'[^'<]*'|[^<>"'])*)>|([^<]+)|</gi;
const ATTRIBUTE = /([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g;
const local = (name: string) => name.slice(name.indexOf(":") + 1);

const STRING = `"(?:\\\\[^]|[^"\\\\\\n\\r\\f])*(?:"|$)?|'(?:\\\\[^]|[^'\\\\\\n\\r\\f])*(?:'|$)?`;
const COMMENT = new RegExp(`(${STRING}|url\\(\\s*[^"'\\s)][^)]*)|/\\*[^]*?(?:\\*/|$)`, "gi");
/** CSS without its comments, and with its escapes read; one that stands for a mark of the sheet's own reads as "[". */
const plainCss = (css: string) => {
  if (!/\\|\/\*/.test(css)) return css;
  return css
    .replace(COMMENT, (_, kept) => kept ?? " ")
    .replace(/\\(?:([0-9a-f]{1,6})\s?|([^]))/gi, (_, hex, letter) => {
      const read = hex ? String.fromCodePoint(Math.min(parseInt(hex, 16), 0x10ffff)) : letter;
      return /["'(){};\\*.#,\s>+~]/.test(read) ? "[" : read;
    });
};
const BRACKETS = `(?<=url)\\(\\s*(?!["'\\s])[^)]*(?:\\)|$)|\\((?:${STRING}|[^)"'])*(?:\\)|$)`;
const PIECE = new RegExp(`(?:${STRING}|${BRACKETS}|[^;"'(])+`, "gi");
const SHEET = new RegExp(`${STRING}|${BRACKETS}|[{};]|[^{};"'(]+`, "gi");

const HOLDS = /^(svg|g|a|switch|symbol|defs|use|pattern|mask|clipPath|marker|filter)$/;
/** A value's addresses: all of it as one, in its brackets, or in its quotes. */
function* addresses(value: string): Generator<Array<string | undefined>> {
  yield [, value];
  yield* value.matchAll(/url\(\s*([^"'\s)][^)]*)|"([^"]*)(?:"|$)|'([^']*)(?:'|$)/gi);
}
/** Declarations, each by itself: [property, value]. */
function declared(css: string, spend: (cost: number) => void): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  for (const [one] of css.matchAll(PIECE)) {
    spend(4);
    const at = one.indexOf(":");
    const name = one.slice(0, Math.max(at, 0)).trim().toLowerCase();
    const value = one.slice(at + 1);
    const names = name === "marker" ? ["marker-start", "marker-mid", "marker-end"] : name ? [name] : [];
    for (const each of names) out.push([each, value]);
  }
  return out;
}

type Steps<T> = Generator<void, T>;
const finish = <T>(steps: Steps<T>): T => {
  for (;;) {
    const { done, value } = steps.next();
    if (done) return value as T;
  }
};

/** A drawing's markup as a tree of parts, with the pictures it holds; null when it holds no element. */
export const svgTree = (markup: string) => finish(treeInSteps(markup, budget()));
function* treeInSteps(markup: string, budget: Budget): Steps<SvgPart | null> {
  // Each held picture by its address: a part of its own, used where the address stands. (No markup holds \x01.)
  const held = new Map<string, string>();
  const toRead: Array<[text: string, id: string]> = [];
  const defs = part("defs");
  let elements = 0;
  const spend = (cost: number) => {
    if ((budget.work -= cost) < 0) throw new TooMuch();
  };
  let step = 0;
  function* read(text: string, scope: string): Steps<Part | null> {
    spend(text.length / 64);
    if ((budget.parts -= roughParts(text, budget.parts)) < 0) throw new TooMuch();
    const entities: Record<string, string> = Object.assign(Object.create(null), NAMED);
    const plain = (value: string) =>
      value.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([^\s;&#]+));/gi, (_, ten, hex, name) => {
        spend(5);
        if (!name) return String.fromCodePoint(Math.min(ten ? +ten : parseInt(hex, 16), 0x10ffff));
        // (nbsp: an element of the page's is written with it; a picture may give it a meaning of its own)
        const its = entities[name] ?? (name === "nbsp" ? "\xa0" : undefined);
        // (one that is not told: a browser may leave it out)
        if (its === undefined) throw new TooMuch();
        spend(its.length);
        return its;
      });
    const uses = (address: string): Part[] => {
      spend(1 + address.length / 64);
      if (!held.has(address)) {
        const inside = heldSvg(address);
        const id = "\x01" + held.size;
        held.set(address, inside === null ? "" : id);
        if (inside !== null) toRead.push([inside, id]);
      }
      const id = held.get(address);
      return id ? [part("use", [["href", "#" + id]])] : [];
    };
    const linked = (address: string): { attrs: Array<[string, string]>; children: Part[] } => {
      const id = /^[\0-\x20]*#([^]+)/.exec(address)?.[1];
      return id ? { attrs: [["href", "#" + scope + id]], children: [] } : { attrs: [], children: uses(address) };
    };
    // Each custom property is a part of its own, which holds all it is ever given, and is used where it is read.
    const customs = new Map<string, Part>();
    let pointing = false;
    const customId = (name: string) => "\x01v" + scope + name.toLowerCase();
    // What a value paints with: a part of the drawing, or a picture it holds.
    const painted = (name: string, given: string): { attrs: Array<[string, string]>; children: Part[] } => {
      spend(1 + given.length / 16);
      const value = plainCss(given);
      for (const _ of value.matchAll(/url\(/gi)) spend(8);
      if (/url\(/i.test(value)) spend(value.length / 4);
      const children: Part[] = [];
      // (an id with a mark written as an escape in it)
      if (/\\/.test(given) && idsIn(value, spend).some(([id]) => id.includes("["))) throw new TooMuch();
      if (/a\s*:/i.test(value)) for (const [, bare, one, two] of addresses(value)) {
        spend(4);
        children.push(...uses((bare ?? one ?? two)!));
      }
      if (children.length && /^(fill|stroke|marker)/.test(name)) throw new TooMuch();
      const read = value.replace(/url\(\s*(?:["']\s*)?#/gi, "$&" + scope).replace(/(?:var|inherit)\(\s*(--[^\s,)]*)/gi, (_, custom) => {
        spend(8);
        if (name === "d") throw new TooMuch();
        return `url(#${encodeURIComponent(customId(custom))}) `;
      });
      if (!/^--/.test(name)) return { attrs: [[name, read]], children };
      spend(4 + children.length + read.length / 16);
      if (children.length || /url\(|context-/i.test(value)) pointing = true;
      let custom = customs.get(name);
      if (!custom) customs.set(name, (custom = part("mask", [["id", customId(name)], ["marker", ""]])));
      custom.attrs[1][1] += " " + read;
      custom.children.push(...children);
      return { attrs: [], children: [] };
    };
    const give = (to: Part, { attrs, children }: { attrs: Array<[string, string]>; children: Part[] }) => {
      spend(4 + children.length);
      for (const [, value] of attrs) spend(value.length / 16);
      to.attrs.push(...attrs);
      to.children.push(...children);
    };

    const all: Part[] = [];
    const ids = new Map<string, Part>();
    const index = new Map<string, Part[]>();
    const list = (key: string, one: Part) => {
      spend(4);
      index.get(key)?.push(one) ?? index.set(key, [one]);
    };
    // (a browser joins a sheet's texts, whatever stands between them)
    const sheets = new Map<Part, string>();
    const moves: Array<[Part, Array<[string, string]>]> = [];
    const stack: Part[] = [];
    let root: Part | null = null;

    for (const { 0: token, 1: cdata, 2: closing, 3: name, 4: attributes, 5: words, index: at } of text.matchAll(TOKEN)) {
      if (++step % 1000 === 0) yield;
      const parent = stack[stack.length - 1];
      if (/^<\?xml-stylesheet[^]*([&#]|a\s*:)/i.test(token)) throw new TooMuch();
      // (any other document type: what it would add to the picture is not known)
      if (token === "<" && text[at + 1] === "!") throw new TooMuch();
      if (/^<!doctype/i.test(token)) {
        spend(token.length / 4);
        for (const [, key, one, two] of token.matchAll(/<!ENTITY\s+(\S+)\s+(?:"([^"]*)"|'([^']*)')/gi)) entities[key] ??= (spend(8), one ?? two);
      } else if (name) {
        const tag = local(name);
        // (an element a filter shows is used by it)
        const made = part(tag === "feImage" ? "use" : tag);
        const attrs: Array<[string, string]> = [];
        // (only a plain id names a part. As many as a drawing may have: drawsTooMuch)
        if (++elements > 1e5) throw new TooMuch();
        for (const [, key, one, two] of (attributes ?? "").matchAll(ATTRIBUTE)) {
          spend(4);
          if (!/^xmlns/.test(key)) attrs.push([/:id$/.test(key) ? key : local(key), plain(one ?? two ?? "")]);
        }
        list(tag.toLowerCase(), made);
        for (const [key, value] of attrs) {
          if (key === "id") {
            if (!ids.has(value)) ids.set(value, made);
            list("#" + value, made);
            made.attrs.push(["id", scope + value]);
          } else if (key === "style") for (const one of (spend(value.length / 16), declared(plainCss(value), spend))) give(made, painted(...one));
          else if (key === "href" || key === "src") {
            if (tag === "link" && /a\s*:/i.test(value)) throw new TooMuch();
            give(made, linked(value));
          } else if (key === "class") {
            for (const [word] of value.matchAll(/\S+/g)) list("." + word, made);
          }
          else if (/^(src(set|doc)|imagesrcset)$/i.test(key) && /svg/i.test(value)) throw new TooMuch();
          else give(made, painted(key, value));
        }
        all.push(made);
        // (an animation gives its values to what it moves)
        if (/^(set|animate\w*)$/.test(tag)) moves.push([parent ?? made, attrs]);
        if (parent) parent.children.push(made);
        else root ??= made;
        if (!/\/>$/.test(token.slice(-2))) stack.push(made);
        // (deeper than any drawing)
        if (stack.length > 2000) throw new TooMuch();
      } else if (closing) stack.pop();
      else if (parent && (cdata ?? words)) {
        const said = cdata ?? plain(words);
        if (parent.name === "style") sheets.set(parent, (sheets.get(parent) ?? "") + said);
        else if (/^t(ext|span|extPath)$/.test(parent.name)) {
          spend(stack.length);
          for (const above of stack) if (/^text/.test(above.name)) above.textContent = (above.textContent ?? "") + said;
        }
      }
    }

    for (const [parent, attrs] of moves) {
      if (++step % 1000 === 0) yield;
      const of = (key: string) => attrs.filter(([name]) => name === key).map(([, value]) => value);
      const named = of("href").map((link) => ids.get(link.trim().slice(1))).filter((one): one is Part => !!one);
      const targets = named.length ? named : [parent];
      const values = ["to", "from", "by"].flatMap(of), lists = of("values");
      for (const name of of("attributeName").map((one) => local(one.trim()))) {
        spend(values.length + lists.length);
        for (const list of lists) {
          spend(list.length / 4);
          for (let at = 0; (at = list.indexOf(";", at) + 1); ) spend(8);
        }
        for (const value of [...values, ...(/^(href|d|points)$/.test(name) ? lists.flatMap((list) => list.split(";")) : lists)])
          for (const target of targets) {
            spend(1 + value.length / 16);
            if (name === "class") for (const [word] of value.matchAll(/[^\s;]+/g)) list("." + word, target);
            else give(target, name === "href" ? linked(value) : painted(name, value));
          }
      }
    }

    // A rule gives its paint to every element its last step may fit; one that can't be told, to all of them. (Once all
    // sheets are read: what a custom property holds may stand further on.)
    const given: Array<[steps: string[], paint: ReturnType<typeof painted>]> = [];
    for (const sheet of sheets.values()) {
      yield;
      spend(sheet.length / 16);
      const css = plainCss(sheet);
      if (/@import/i.test(css) && /a\s*:/i.test(css)) throw new TooMuch();
      const heads: string[] = [];
      let said: string[] = [];
      // (what is still open at the end is closed there)
      const tokens = css.matchAll(SHEET);
      for (let ends = 0; ends < 2; ) {
        const next = tokens.next();
        const token = next.done ? "}" : next.value[0];
        if (next.done && !heads.length) ends++;
        spend(4);
        if (++step % 1000 === 0) yield;
        if (!/^[{};]$/.test(token) || token === ";") {
          said.push(token);
          continue;
        }
        // The declarations before a rule inside, or up to the end of this one.
        const head = token === "{" ? said.splice(said.lastIndexOf(";") + 1).join("").trim() : "";
        const own = heads.length ? declared(said.join(""), spend) : [];
        said = [];
        const rules = heads.filter((one) => !/^@(media|supports|layer|container)\b/i.test(one));
        const first = rules[0] ?? "";
        const property = /^@property\s+(--\S+)/i.exec(first)?.[1].toLowerCase();
        if (/^@function/i.test(first)) throw new TooMuch();
        if (property) for (const [name, value] of own) if (name === "initial-value") painted(property, value);
        if (own.length && !/^@(font-face|page|property|counter-style)\b/i.test(first)) {
          spend(first.length / 4);
          const steps = rules.length === 1 && !/^@|[:&[(|]/.test(first) ? first.split(",").map((one) => one.trim().split(/[\s>+~]+/).pop()!) : ["*"];
          for (const [name, value] of own)
            if (/url\(|image-set|path\(|context-|var\(|inherit\(/i.test(value) || name === "d" || (/^(-webkit-)?(mask|clip-path|filter|all)/.test(name) && /inherit/i.test(value))) {
              const paint = painted(name, value);
              if (paint.attrs.length) given.push([steps, paint]);
            }
        }
        if (token === "}") heads.pop();
        else if (heads.push(head) > 50) throw new TooMuch();
      }
    }
    if (pointing) defs.children.push(...customs.values());
    let last: string[] | undefined;
    const fits = new Set<Part>();
    for (const [steps, paint] of given) {
      if (++step % 100 === 0) yield;
      if (steps !== last) {
        last = steps;
        fits.clear();
        for (const one of steps) {
          spend(1 + one.length / 4);
          // (every one of its names has to fit: the rarest of them tells)
          const names = one.match(/[.#]?[^.#*]+/g)?.map((name) => index.get(/^[.#]/.test(name) ? name : name.toLowerCase()) ?? []) ?? [all];
          const rarest = names.reduce((a, b) => (b.length < a.length ? b : a));
          spend(rarest.length + 1);
          for (const fit of rarest) fits.add(fit);
        }
      }
      spend(fits.size + steps.length / 16);
      // (a part is never painted with itself: no browser draws that)
      const its = new Set<unknown>();
      const add = (one: Part | { text: string }) => {
        if ("text" in one || its.has(one)) return;
        spend(1);
        its.add(one);
        one.children.forEach(add);
      };
      const reach = (value: string) => {
        spend(value.length / 16);
        for (const [, id] of idsIn(value, spend)) {
          const custom = id.startsWith(customId("")) && customs.get(id.slice(customId("").length));
          const one = custom || ids.get(id.slice(scope.length));
          if (!one || its.has(one)) continue;
          add(one);
          if (custom) reach(custom.attrs[1][1]);
        }
      };
      reach(paint.attrs[0][1]);
      // (where every element has it, none hands it down as well)
      const each = { ...paint, attrs: paint.attrs.map(([, value]): [string, string] => ["mask", value]) };
      const every = steps.includes("*");
      for (const one of fits) if (!its.has(one)) give(one, every && HOLDS.test(one.name) ? each : paint);
    }
    return root;
  }
  const root = yield* read(markup.replace(/\x01/g, ""), "");
  for (const [inside, id] of toRead) {
    yield;
    const tree = yield* read(inside, id + "/");
    if (tree) defs.children.push(part("g", [["id", id]], [tree]));
  }
  return root && part("svg", [], [defs, root]);
}

/** Whether a drawing with the pictures it holds comes to more than a browser draws at once. What was read is taken off the budget. */
export function* markupInSteps(markup: string, left = budget()): Steps<boolean> {
  try {
    const tree = yield* treeInSteps(markup, left);
    yield;
    // (a picture with marks in it, but no element that can be told)
    return tree ? drawsTooMuch(drawnParts(tree, undefined, left)) : markup.includes("<");
  } catch {
    // (deeper, or in more parts, than can be told)
    return true;
  }
}
export const markupDrawsTooMuch = (markup: string) => finish(markupInSteps(markup));

/** Whether a picture's address holds an SVG that comes to more than a browser draws at once. */
export function* pictureInSteps(address: unknown, budget?: Budget): Steps<boolean> {
  try {
    const svg = heldSvg(address);
    yield;
    return svg !== null && (yield* markupInSteps(svg, budget));
  } catch {
    return true;
  }
}
export const pictureDrawsTooMuch = (address: unknown) => finish(pictureInSteps(address));
