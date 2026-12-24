/**
 * Which page a note is on, on a canvas. No DOM. `pageId` is the truth, never where a note lies: a person's drop changes it
 * (homesOf), and what goes along with a page is what names it (along.ts).
 */
import type { Point } from "./along";
import { rules } from "./rules";

type Options = Record<string, any>;
type Note = { options: Options };

/** The page a note is on, when it is there. One whose page is gone is an ordinary note. */
export function pageOf<T extends Note>({ pageId }: Options, notes: readonly T[]): T | undefined {
  return pageId === undefined ? undefined : notes.find(({ options }) => options.id === pageId && rules.pageIn(options));
}

const middleOf = (options: Options): Point => {
  const frame = rules.frameOf(options);
  return rules.outOf(frame, [frame.width / 2, frame.height / 2]);
};
const on = (page: Options, point: Point) => {
  const frame = rules.frameOf(page), [x, y] = rules.into(frame, point);
  return x >= 0 && y >= 0 && x <= frame.width && y <= frame.height;
};
/** Whether one note lies wholly round another, and is larger. */
const holds = (outer: Options, inner: Options) => {
  const frame = rules.frameOf(outer), box = rules.boundsOf(rules.cornersOf(rules.frameOf(inner)).map((corner) => rules.into(frame, corner)));
  return frame.width * frame.height > inner.width * inner.height && box.l >= 0 && box.t >= 0 && box.r <= frame.width && box.b <= frame.height;
};
/** A page, a set's card and a comment are on no page. */
const never = (options: Options) => Boolean(rules.pageIn(options) || options.set || options.isComment);

/** The page this note lies on, by its middle (or the middle of what it is grouped with): the one on top, where two overlap. */
export function pageUnder(options: Options, notes: readonly Note[], middle = middleOf(options)): string | undefined {
  if (never(options)) return undefined;
  const pages = notes.filter((note) => rules.pageIn(note.options)), under = pages.filter((page) => on(page.options, middle));
  const found = under[under.length - 1];
  if (!found) return undefined;
  // A note round a page is on it when it was put over it, as a picture larger than the page is; one that frames several
  // pages, or frames this one from behind, is not.
  const framed = pages.filter((page) => holds(options, page.options)).map((page) => notes.indexOf(page));
  const at = notes.findIndex((note) => note.options.id === options.id);
  return framed.length > 1 || (framed.length && !options.image && at >= 0 && at < framed[0]) ? undefined : found.options.id;
}

/**
 * Where notes that a person has just put down belong: the page for each one that is now on another, or undefined for one
 * that is on none any more. Notes that came with their page stay on it, and notes grouped together go together.
 */
export function homesOf(moved: readonly Note[], notes: readonly Note[]): Map<string, string | undefined> {
  const ids = new Set(moved.map(({ options }) => options.id)), homes = new Map<string, string | undefined>(), middles = new Map<string, Point>();
  for (const { options } of moved) {
    if (never(options) || (ids.has(options.pageId) && pageOf(options, notes))) continue;
    const { groupId } = options;
    if (groupId && !middles.has(groupId)) {
      const { l, t, r, b } = rules.boundsOf(moved.filter((note) => note.options.groupId === groupId).flatMap((note) => rules.cornersOf(rules.frameOf(note.options))));
      middles.set(groupId, [(l + r) / 2, (t + b) / 2]);
    }
    const home = pageUnder(options, notes, middles.get(groupId));
    if (home !== options.pageId) homes.set(options.id, home);
  }
  return homes;
}
