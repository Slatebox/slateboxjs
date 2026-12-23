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
export const idsIn = (value: string, spend: (cost: number) => void, link?: boolean) =>
  Array.from(value.matchAll(link ? /#([^]+)/g : /url\(\s*(?:"\s*#([^"]+)|'\s*#([^']+)|#([^)]+))/gi), ([, a, b, c]) => {
    const id = a ?? b ?? c;
    spend(12 + id.length / 2);
    return [id, idOf(id)];
  });

/**
 * [what is drawn, the drawing's own elements]. missing: gets the ids the drawing points at and does not hold. work: what
 * the count may still do (characters, parts, attributes and ids to read and visit): many times what the busiest real
 * drawing takes. Past it, it comes to 1e9.
 */
export function drawnParts(root: SvgPart, missing?: Set<string>, work: { left: number } = { left: 6e6 }): [drawn: number, own: number] {
  const named = new Map<string, SvgPart>();
  // For each element its letters, read once (the page puts them together each time they are asked for), half the length of
  // its line, and the paints the groups around it hand down to it, but for those that draw nothing (a gradient).
  const around = new Map<SvgPart, [words: number, line: number, handed?: Array<[string, string]>]>();
  // What is drawn in all; the elements (and letters) a paint is handed down to; the points a marker may stand on.
  const known = new Map<SvgPart, number[]>();
  // Every paint there is, for a marker that takes the paint of what it stands on.
  const any: SvgPart = { name: "g", attrs: [], children: [] };
  let taken: string, cut: boolean, written = 0;
  const spend = (n: number): undefined => {
    if ((work.left -= n) < 0) throw 0;
  };
  const index = (part: SvgPart, handed?: Array<[string, string]>) => {
    spend(1);
    // (its line is read here twice, half of it each time)
    const own: [number, number, typeof handed] = [0, 0, handed];
    if (handed && /^text/.test(part.name)) own[0] = part.textContent?.length ?? 0;
    around.set(part, own);
    for (const attr of part.attrs) {
      const [name, value] = attr;
      // (a picture held in the drawing is long, and quickly read)
      spend(2 + (name + value).length / 128);
      if (name === "id" && !named.has(value)) named.set(value, part);
      if (/^(d|points)$/.test(name)) own[1] += value.length / 2;
      if (handed && PAINT.test(name) && idsIn(value, spend).some(([, read]) => USED.test(named.get(read)?.name!))) {
        // (the list is longer for every group in a group)
        handed = [...handed, attr];
        spend(4 * handed.length);
        if (!/^m/.test(name)) any.attrs.push(attr);
      }
      if (/context-/i.test(value)) taken = "marker";
      // (drawn anew for each element)
      if (ANEW.test(name) && /inherit/i.test(value)) spend(1e9);
    }
    written += own[0] + own[1];
    for (const child of part.children) if ("attrs" in child) index(child, handed);
  };
  const count = (part: SvgPart): number[] => {
    // (each time it is come to is work: once something was left out it is counted again)
    spend(6);
    if (known.get(part)) return known.get(part)!;
    known.set(part, [Infinity, 1, 1]);
    const { name: tag, attrs } = part;
    const [words, line, handed] = around.get(part) ?? [0, 0];
    const sums = [1 + (words + line * 2) / 128, 1 + words, 1 + line];
    // (all three of what a link shows, two for a marker, the first for a paint)
    const add = (more: SvgPart, step: number, on: number) => count(more).forEach((n, i) => i + step < 3 && (sums[i] += n * on));
    for (const child of part.children) if ("attrs" in child) add(child, 0, 1);
    // The points and what a link shows first, then the markers on them, and last the paint of all that.
    for (const step of [0, 1, 2]) {
      const [, each, points] = sums;
      [...attrs, ...((USED.test(tag) && handed) || [])].forEach(([name, value], at) => {
        spend(2 + (name + value).length / 128);
        if (name !== "style" && step === (/href$/.test(name) ? 0 : /^marker/.test(name) ? 1 : 2))
          idsIn(value, spend, !step).forEach(([id, read]) => {
            const target = named.get(read);
            if (!target) missing?.add(id);
            // (handed down to what it is drawn with: a browser leaves that out)
            else if (at >= attrs.length && known.get(target)?.[0] === Infinity) cut = true;
            // (as it does a part that names itself)
            else if (target !== part && (tag === "use" || USED.test(target.name)))
              add(target, step, PAINT.test(name) ? (/mid/.test(name) ? points : each) : 1);
          });
      });
    }
    if (tag === taken) add(any, 2, sums[1]);
    // (known by then only if nothing was left out)
    known.set(part, (!cut && sums) as number[]);
    return sums;
  };
  try {
    // (once for the names, and again for what is handed down)
    index(root);
    index(root, []);
    // (128 letters, or characters of a line, drawn again count as one part; drawn once, they count nothing)
    return [count(root)[0] - written / 128, around.size];
  } catch {
    // (or its groups lie deeper than can be told)
    return [1e9, around.size];
  }
}

/** Whether a drawing comes to more than a browser draws at once: 50,000 parts, and five times its own elements, of which it has 100,000 at most. */
// (a count that is not a number is refused too)
export const drawsTooMuch = ([drawn, own]: [number, number]): boolean => own > 1e5 || !(drawn <= 5e4 + own * 5);
