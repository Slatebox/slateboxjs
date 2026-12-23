/**
 * How much a browser draws for a drawing: its elements, and again those of every pattern, mask, clip, filter and marker for
 * each element painted with it, and of every part for each <use>. A real drawing comes to a few times its own size.
 *
 * Each part is counted once and then known, so it is linear in the drawing's length. What the markup leaves open counts as
 * more, never as less: a definition where it stands, and a group's paint for everything in the group. A part drawn with
 * itself comes to Infinity, for browsers differ in what they do with one; a paint that only the group around it hands to
 * it is not drawn there. A gradient costs nothing. Pure.
 */
export interface SvgPart {
  name: string;
  attrs: Array<[string, string]>;
  children: Iterable<SvgPart | { text: string }>;
  /** (an element of the page's has its words here) */
  textContent?: string | null;
}

const PAINT = /^(fill|stroke|marker-.*)$/;
/** What is drawn again where it is used. */
const USED = /^(pattern|mask|clipPath|filter|marker)$/;
/** What "inherit" takes over from the group around it, to be drawn anew for each element. */
const ANEW = /^(-webkit-)?(mask|clip-path|filter|all)/;

/** The id a link means, as a browser reads an address: without line breaks and the blanks at its end, %20 as a blank. */
const idOf = (link: string) => {
  const id = new URL("a:#" + link).hash.slice(1).replace(/%(?![0-9a-f]{2})/gi, "%25");
  try {
    return decodeURIComponent(id);
  } catch {
    // (codes that are no letters are read byte by byte)
    return unescape(id);
  }
};

/** The ids a value's url()s point at, or a link's (as written, and as a browser reads it). */
export const idsIn = (value: string, link?: boolean) =>
  Array.from(value.matchAll(link ? /#([^]+)/g : /url\(\s*(?:"\s*#([^"]+)|'\s*#([^']+)|#([^)]+))/gi), ([, a, b, c]) => [a ?? b ?? c, idOf(a ?? b ?? c)]);

/** [what is drawn, the drawing's own elements]. missing: gets the ids the drawing points at and does not hold. */
export function drawnParts(root: SvgPart, missing?: Set<string>): [drawn: number, own: number] {
  const named = new Map<string, SvgPart>();
  // What each element is painted with by the groups around it.
  const around = new Map<SvgPart, string>();
  // What is drawn in all; the elements (and letters) a paint is handed down to; the points a marker may stand on.
  const known = new Map<SvgPart, number[]>();
  // Every paint there is, for a marker that takes the paint of what it stands on.
  const any: SvgPart = { name: "g", attrs: [], children: [] };
  let taken: string;
  const inside = (part: SvgPart) => Array.from(part.children).filter((child): child is SvgPart => "attrs" in child);

  const index = (part: SvgPart, paint: string) => {
    around.set(part, paint);
    for (const [name, value] of part.attrs) {
      if (name === "id" && !named.has(value)) named.set(value, part);
      if (PAINT.test(name) && /\(/.test(value)) {
        paint += value;
        if (!/^m/.test(name)) any.attrs.push([name, value]);
      }
      if (/context-/i.test(value)) taken = "marker";
      // (or it is longer than any drawing's)
      if (paint.length > 4e3 || (ANEW.test(name) && /inherit/i.test(value))) known.set(part, [1e9, 1, 1]);
    }
    for (const child of inside(part)) index(child, paint);
  };
  const count = (part: SvgPart): number[] => {
    const ready = known.get(part);
    if (ready) return ready;
    known.set(part, [Infinity, 1, 1]);
    const { name: tag, attrs } = part;
    const sums = [1, /^text/.test(tag) ? 1 + (part.textContent?.length ?? 0) : 1, 1];
    const add = (more: number[], ...times: number[]) => times.forEach((n, i) => (sums[i] += n * more[i]));
    for (const child of inside(part)) add(count(child), 1, 1, 1);
    // (what is handed down to it, on its points as well: a marker may be in it)
    const handed = USED.test(tag) ? around.get(part)! : "";
    const own = handed ? [...attrs, ["fill", handed], ["marker-mid", handed]] : attrs;
    // The points and what a link shows first, then the markers on them, and last the paint of all that.
    for (const step of [/^(d|points|.*href)$/, /^marker/, /^(?!d$|points|marker|style|.*href)/])
      for (const [name, value] of own)
        if (step.test(name)) {
          const link = /href/.test(name);
          const on = sums[name === "marker-mid" ? 2 : 1];
          if (/^(d|points)$/.test(name)) sums[2] += value.length / 2;
          else for (const [id, read] of idsIn(value, link)) {
            const target = named.get(read);
            if (!target) missing?.add(id);
            else if (target === part && value === handed) continue;
            else if (tag === "use" || USED.test(target.name)) add(count(target), ...(link ? [1, 1, 1] : /^marker/.test(name) ? [on, on] : [PAINT.test(name) ? on : 1]));
          }
        }
    if (tag === taken) add(count(any), sums[1]);
    known.set(part, sums);
    return sums;
  };
  index(root, "");
  return [count(root)[0], around.size];
}

/** Whether a drawing comes to more than a browser draws at once: 50,000 parts, and five times its own elements, of which it has 100,000 at most. */
export const drawsTooMuch = ([drawn, own]: [number, number]): boolean => own > 1e5 || drawn > 5e4 + own * 5;
