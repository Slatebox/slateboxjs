/**
 * How much a browser draws for a drawing: its elements, and again those of every pattern, mask, clip, filter and marker for
 * each element painted with it, and of every part for each <use>. A real drawing comes to a few times its own size.
 *
 * Each part is counted once and then known, so it is linear in the drawing's length. What the markup leaves open counts as
 * more, never as less: a definition where it stands, and a group's paint for everything in the group. A part that names
 * itself is not drawn there, as in a browser; parts drawn with each other in a circle come to Infinity. A gradient costs
 * nothing. Pure.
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

/** The ids a value's url()s point at, or a link's (as written, and as a browser reads it). spend: what each costs to read. */
export const idsIn = (value: string, link?: boolean, spend?: (cost: number) => void) =>
  Array.from(value.matchAll(link ? /#([^]+)/g : /url\(\s*(?:"\s*#([^"]+)|'\s*#([^']+)|#([^)]+))/gi), ([, a, b, c]) => {
    const id = a ?? b ?? c;
    spend?.(20 + id.length);
    return [id, idOf(id)];
  });

/** How much a count may read and visit: characters, parts, attributes and ids. Many times the busiest real drawing. */
export const MOST_WORK = 6e6;

/**
 * [what is drawn, the drawing's own elements]. missing: gets the ids the drawing points at and does not hold. work: what
 * the count may still do; past it, it comes to 1e9.
 */
export function drawnParts(root: SvgPart, missing?: Set<string>, work: { left: number } = { left: MOST_WORK }): [drawn: number, own: number] {
  const named = new Map<string, SvgPart>();
  // The ids of the paints the groups around each element hand down to it, read once where they are written.
  const around = new Map<SvgPart, string[][]>();
  // What is drawn in all; the elements (and letters) a paint is handed down to; the points a marker may stand on.
  const known = new Map<SvgPart, number[]>();
  // Every paint there is, for a marker that takes the paint of what it stands on.
  const any: SvgPart = { name: "g", attrs: [], children: [] };
  let taken: string;
  const spend = (n: number) => {
    if ((work.left -= n) < 0) throw 0;
  };
  const inside = (part: SvgPart) => Array.from(part.children).filter((child): child is SvgPart => "attrs" in child);

  const index = (part: SvgPart, handed: string[][]) => {
    spend(9);
    around.set(part, handed);
    for (const [name, value] of part.attrs) {
      // (a picture held in the drawing is long, and quickly read)
      spend(9 + value.length / 8);
      if (name === "id" && !named.has(value)) named.set(value, part);
      if (PAINT.test(name) && /\(/.test(value)) {
        handed = handed.concat(idsIn(value, false, spend));
        spend(handed.length * 4);
        if (!/^m/.test(name)) any.attrs.push([name, value]);
      }
      if (/context-/i.test(value)) taken = "marker";
      // (drawn anew for each element)
      if (ANEW.test(name) && /inherit/i.test(value)) spend(1e9);
    }
    for (const child of inside(part)) index(child, handed);
  };
  const count = (part: SvgPart): number[] => {
    const ready = known.get(part);
    if (ready) return ready;
    known.set(part, [Infinity, 1, 1]);
    const { name: tag, attrs } = part;
    const sums = [1, /^text/.test(tag) ? 1 + (part.textContent?.length ?? 0) : 1, 1];
    const add = (more: number[], ...times: number[]) => times.forEach((n, i) => (sums[i] += n * more[i]));
    for (const child of inside(part)) add(count(child), 1, 1, 1);
    // The points and what a link shows first, then the markers on them, and last the paint of all that.
    for (const step of [0, 1, 2]) {
      const paint = (found: string[][], on: number) => {
        for (const [id, read] of found) {
          spend(9);
          const target = named.get(read);
          if (!target) missing?.add(id);
          // (a part that names itself: a browser leaves that out)
          else if (target !== part && (tag === "use" || USED.test(target.name))) add(count(target), ...[[1, 1, 1], [on, on], [on]][step]);
        }
      };
      for (const [name, value] of attrs) {
        spend(1);
        if (/^(d|points)$/.test(name)) sums[2] += step ? 0 : value.length / 2;
        else if (name !== "style" && step === (/href$/.test(name) ? 0 : /^marker/.test(name) ? 1 : 2))
          paint(idsIn(value, !step, spend), step < 2 || PAINT.test(name) ? sums[name === "marker-mid" ? 2 : 1] : 1);
      }
      // (what is handed down to it, on its points as well: a marker may be in it)
      if (step && USED.test(tag)) paint(around.get(part)!, sums[3 - step]);
    }
    if (tag === taken) add(count(any), sums[1]);
    known.set(part, sums);
    return sums;
  };
  try {
    index(root, []);
    return [count(root)[0], around.size];
  } catch {
    // (or its groups lie deeper than can be told)
    return [1e9, around.size];
  }
}

/** Whether a drawing comes to more than a browser draws at once: 50,000 parts, and five times its own elements, of which it has 100,000 at most. */
// (a count that is not a number is refused too)
export const drawsTooMuch = ([drawn, own]: [number, number]): boolean => own > 1e5 || !(drawn <= 5e4 + own * 5);
