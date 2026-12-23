/**
 * How much a browser draws for a drawing: its elements, and again those of every pattern, mask, clip, filter and marker for
 * each element painted with it, and of every part for each <use>. A real drawing comes to a few times its own size.
 *
 * Each part is counted once and then known, so it is linear in the drawing's length. What the markup leaves open counts as
 * more, never as less: a definition where it stands, and a group's paint for everything in the group. A part drawn with
 * itself comes to Infinity, for browsers differ in what they do with one. A gradient costs nothing. Pure.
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

/** [what is drawn, the drawing's own elements]. missing: gets the ids the drawing points at and does not hold. */
export function drawnParts(root: SvgPart, missing?: Set<string>): [drawn: number, own: number] {
  const named = new Map<string, SvgPart>();
  // What each element is painted with by the groups around it.
  const around = new Map<SvgPart, string>();
  // What is drawn in all; the elements (and letters) a paint is handed down to; the points a marker may stand on.
  const known = new Map<SvgPart, number[]>();
  const inside = (part: SvgPart) => Array.from(part.children).filter((child): child is SvgPart => "attrs" in child);

  const index = (part: SvgPart, paint: string) => {
    around.set(part, paint);
    for (const [name, value] of part.attrs) {
      if (name === "id" && !named.has(value)) named.set(value, part);
      if (PAINT.test(name) && /\(/.test(value)) paint += value;
    }
    // (longer than any drawing's)
    if (paint.length > 4e3) known.set(part, [Infinity, 1, 1]);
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
    const own = USED.test(tag) ? [...attrs, ["fill", around.get(part)!]] : attrs;
    // The points and what a link shows first, then the markers on them, and last the paint of all that.
    for (const step of [/^(d|points|.*href)$/, /^marker/, /^(?!d$|points|marker|style|.*href)/])
      for (const [name, value] of own)
        if (step.test(name)) {
          const link = /href/.test(name);
          const on = sums[name === "marker-mid" ? 2 : 1];
          if (/^(d|points)$/.test(name)) sums[2] += value.length / 2;
          else for (const [, id] of value.matchAll(link ? /#(\S+)/g : /url\(\s*["']?#([^)'"\s]+)/gi)) {
            let target;
            // (a browser reads an id's %20, too; one it can't read names nothing)
            try {
              target = named.get(decodeURIComponent(id));
            } catch {}
            if (!target) missing?.add(id);
            else if (tag === "use" || USED.test(target.name)) add(count(target), ...(link ? [1, 1, 1] : /^marker/.test(name) ? [on, on] : [PAINT.test(name) ? on : 1]));
          }
        }
    known.set(part, sums);
    return sums;
  };
  index(root, "");
  return [count(root)[0], around.size];
}

/** Whether a drawing comes to more than a browser draws at once: 50,000 parts, and five times its own elements. */
export const drawsTooMuch = ([drawn, own]: [number, number]): boolean => !(drawn <= 5e4 + own * 5);
