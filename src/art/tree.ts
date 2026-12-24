/** Small tools over a parsed drawing (operations/artwork-sanitize.ts): build, find, measure, write back. No DOM. */
import type { ArtworkElement } from "../operations/artwork-sanitize";
import { measure, type Box } from "../draw/geometry";

export type { ArtworkElement, Box };
export type Child = ArtworkElement | { text: string };

export const isElement = (child: Child): child is ArtworkElement => !("text" in child);
export const attr = (element: ArtworkElement, name: string): string | undefined => element.attrs.find(([key]) => key === name)?.[1];
export const elements = (element: ArtworkElement): ArtworkElement[] => element.children.filter(isElement);
export const make = (name: string, attrs: Record<string, string | number>, children: Child[] = []): ArtworkElement => ({
  name, attrs: Object.entries(attrs).map(([key, value]) => [key, String(value)]), children,
});
export const copy = (element: ArtworkElement): ArtworkElement => ({
  name: element.name, attrs: element.attrs.map(([key, value]) => [key, value]), children: element.children.map((child) => (isElement(child) ? copy(child) : { ...child })),
});
export function setAttr(element: ArtworkElement, name: string, value: string): void {
  const at = element.attrs.findIndex(([key]) => key === name);
  if (at < 0) element.attrs.push([name, value]);
  else element.attrs[at] = [name, value];
}
export const dropAttr = (element: ArtworkElement, ...names: string[]): void => {
  element.attrs = element.attrs.filter(([key]) => !names.includes(key));
};
export function each(element: ArtworkElement, visit: (element: ArtworkElement) => void): void {
  visit(element);
  for (const child of elements(element)) each(child, visit);
}
export const count = (element: ArtworkElement): number => elements(element).reduce((sum, child) => sum + count(child), 1);

const escapeText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Markup of a tree. What it returns is sanitized again before anything keeps it. */
export function write(element: ArtworkElement): string {
  const attrs = element.attrs.map(([name, value]) => ` ${name}="${escapeText(value).replace(/"/g, "&quot;")}"`).join("");
  if (!element.children.length) return `<${element.name}${attrs}/>`;
  return `<${element.name}${attrs}>${element.children.map((child) => (isElement(child) ? write(child) : escapeText(child.text))).join("")}</${element.name}>`;
}

export const round = (n: number, places = 2): number => Math.round(n * 10 ** places) / 10 ** places + 0;

/** Drawn only where something points at them. */
export const DEFINITIONS = new Set(["clipPath", "mask", "pattern", "linearGradient", "radialGradient", "filter"]);
const SIDEWAYS = new Set(["x", "width", "cx", "rx", "x1", "x2", "r"]);
const DOWN = new Set(["y", "height", "cy", "ry", "y1", "y2"]);

/**
 * Every definition moved into one list, and percentages of the frame written as numbers, so that a part can be moved,
 * repeated or measured on its own. A definition keeps its meaning wherever it stands: its units are those of the part
 * that points at it. Changes `root`; returns the definitions.
 */
export function gather(root: ArtworkElement, frame: Box): ArtworkElement[] {
  const found: ArtworkElement[] = [];
  const [w, h] = [frame.x2 - frame.x1, frame.y2 - frame.y1];
  const visit = (element: ArtworkElement) => {
    element.children = element.children.filter((child) => {
      if (!isElement(child)) return true;
      if (DEFINITIONS.has(child.name)) {
        found.push(child);
        return false;
      }
      if (child.name === "defs") {
        found.push(...elements(child).filter((inner) => DEFINITIONS.has(inner.name)));
        return false;
      }
      child.attrs = child.attrs.map(([name, value]) => {
        const share = /^\s*(-?[\d.]+)%\s*$/.exec(value);
        if (!share || !(SIDEWAYS.has(name) || DOWN.has(name))) return [name, value];
        return [name, String(round((Number(share[1]) / 100) * (SIDEWAYS.has(name) ? w : h)))];
      });
      visit(child);
      return true;
    });
  };
  visit(root);
  return found;
}

/** The ids a part points at. */
export function refs(element: ArtworkElement): Set<string> {
  const out = new Set<string>();
  each(element, (here) => {
    for (const [name, value] of here.attrs) {
      for (const [, id] of value.matchAll(/url\(\s*['"]?#([^)'"\s]+)/g)) out.add(id);
      if ((name === "href" || name === "xlink:href") && value.startsWith("#")) out.add(value.slice(1));
    }
  });
  return out;
}

/** The definitions a part needs, those they need in turn included. */
export function needed(element: ArtworkElement, definitions: ArtworkElement[]): ArtworkElement[] {
  const want = refs(element);
  let grew = true;
  while (grew) {
    grew = false;
    for (const def of definitions) {
      if (!want.has(attr(def, "id") ?? "")) continue;
      for (const id of refs(def)) if (!want.has(id)) { want.add(id); grew = true; }
    }
  }
  return definitions.filter((def) => want.has(attr(def, "id") ?? ""));
}

const EVERYWHERE: Box = { x1: -1e6, y1: -1e6, x2: 1e6, y2: 1e6 };
/** Where a part is, its line's width included, under the groups around it (outermost first). Null when it shows nothing. */
export function boxOf(element: ArtworkElement, around: ArtworkElement[] = []): Box | null {
  const held = around.reduceRight<ArtworkElement>((inner, group) => ({ ...group, children: [inner] }), element);
  const { box } = measure(held, EVERYWHERE);
  if (!box) return null;
  let line = 0;
  for (const group of around) line = Math.max(line, attr(group, "stroke") ? parseFloat(attr(group, "stroke-width") ?? "1") || 0 : 0);
  each(element, (here) => {
    const stroke = attr(here, "stroke");
    if (stroke && stroke !== "none") line = Math.max(line, parseFloat(attr(here, "stroke-width") ?? "1") || 0);
  });
  return { x1: box.x1 - line / 2, y1: box.y1 - line / 2, x2: box.x2 + line / 2, y2: box.y2 + line / 2 };
}

/** No ids left on what is drawn: a part drawn more than once would repeat them. */
export function withoutIds(element: ArtworkElement): ArtworkElement {
  each(element, (here) => dropAttr(here, "id"));
  return element;
}

/** What every <title> and <desc> inside a drawing says is said once, by its root. */
export function withoutWords(element: ArtworkElement): ArtworkElement {
  element.children = element.children.filter((child) => !isElement(child) || (child.name !== "title" && child.name !== "desc"));
  for (const child of elements(element)) withoutWords(child);
  return element;
}

/** An id no definition has. */
export function freeId(base: string, definitions: ArtworkElement[]): string {
  const taken = new Set<string>();
  for (const def of definitions) each(def, (here) => taken.add(attr(here, "id") ?? ""));
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  return id;
}
