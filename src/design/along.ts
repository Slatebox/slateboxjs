/**
 * What goes along with a page, and where notes lie. Pure: no DOM, the same rules on the canvas and where a plan is applied.
 *
 * `pageId` says which page a note is on, never where it lies. A page that moves, is copied or is deleted takes the notes
 * that name it, locked ones too: a lock holds a note still on its page. Which page a dropped note joins is pages.ts, which
 * only a canvas asks.
 */
import { DESIGN_FIELDS, field } from "./fields";
import type { PageSize } from "./types";
export { field };
export { fromUnits, keepIn, tidy, toUnits, UNITS_PER } from "./size";
export { pageFromBox } from "../operations/keys/page";

/**
 * The size of a note that is a page, or undefined for one that is not: also for one whose `page` cannot be read, since a
 * file or an agent may hold anything there. The record is always written whole, so each is looked at once.
 */
export const pageIn = ({ page }: Options): PageSize | undefined => {
  if (!page || typeof page !== "object") return undefined;
  if (!read.has(page)) read.set(page, field({ page }, "page"));
  return read.get(page);
};
const read = new WeakMap<object, PageSize | undefined>();

export type Point = readonly [number, number];
type Options = Record<string, any>;
type Note = { options: Options };
export interface Frame { x: number; y: number; width: number; height: number; angle: number }

/** A note's box as it is drawn: its place before it is turned, its size, and its turn about its middle. */
export const frameOf = (options: Options): Frame => ({
  x: Number(options.x ?? options.xPos) || 0, y: Number(options.y ?? options.yPos) || 0, width: Number(options.width) || 0, height: Number(options.height) || 0, angle: Number(options.rotate?.rotationAngle) || 0,
});

const turn = (frame: Frame, [x, y]: Point, degrees: number): Point => {
  const a = (degrees * Math.PI) / 180, cx = frame.width / 2, cy = frame.height / 2;
  return [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];
};
/** A point of the slate in the frame's own space: from its top left corner, before it is turned. */
export const into = (frame: Frame, [x, y]: Point): Point => turn(frame, [x - frame.x, y - frame.y], -frame.angle);
/** And back. */
export const outOf = (frame: Frame, point: Point): Point => {
  const [x, y] = turn(frame, point, frame.angle);
  return [x + frame.x, y + frame.y];
};

/** The four corners on the slate, of the box grown by `by` on every side. */
export const cornersOf = (frame: Frame, by = 0): Point[] =>
  ([[-by, -by], [frame.width + by, -by], [frame.width + by, frame.height + by], [-by, frame.height + by]] as Point[]).map((point) => outOf(frame, point));

export const boundsOf = (points: readonly Point[]) => {
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y);
  return { l: Math.min(...xs), t: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) };
};

/** These notes, and the ones on the pages among them, in the order they are stacked in. */
export function withParts<T extends Note>(chosen: readonly T[], notes: readonly T[]): T[] {
  const pages = new Set(chosen.filter(({ options }) => pageIn(options)).map(({ options }) => options.id));
  if (!pages.size) return [...chosen];
  const all = new Set(chosen);
  return notes.filter((note) => all.has(note) || (pages.has(note.options.pageId) && !pageIn(note.options)));
}

/**
 * What goes along when pages move: call it before they do, and what it returns once they have. That gives each note on
 * them with the place it now belongs in.
 */
export function followers<T extends Note>(notes: readonly T[]): () => Array<{ note: T; x: number; y: number }> {
  const was = new Map(notes.filter(({ options }) => pageIn(options)).map((page) => [page, frameOf(page.options)]));
  return () => {
    const by = new Map<string, { x: number; y: number }>();
    for (const [{ options }, before] of was) {
      const now = frameOf(options);
      if (now.x !== before.x || now.y !== before.y) by.set(options.id, { x: now.x - before.x, y: now.y - before.y });
    }
    return !by.size ? [] : notes.flatMap((note) => {
      const step = !pageIn(note.options) && by.get(note.options.pageId), { x, y } = frameOf(note.options);
      return step ? [{ note, x: x + step.x, y: y + step.y }] : [];
    });
  };
}

/**
 * How far from these notes their copies go when pages are among them: beside them, clear of every other page. Nothing
 * for notes with no page.
 */
export function beside(sources: readonly Options[], notes: readonly Note[]): { x: number; y: number } | undefined {
  const pages = sources.filter(pageIn).map(frameOf), all = notes.filter(({ options }) => pageIn(options)).map(({ options }) => frameOf(options));
  if (!pages.length) return undefined;
  const gap = Math.max(40, Math.round(pages[0].width * 0.08)), left = Math.min(...pages.map(({ x }) => x));
  let x = Math.max(...pages.map((page) => page.x + page.width)) - left + gap;
  for (let turn = 0; turn < all.length; turn += 1) {
    const past = pages.flatMap((page) => all.filter((other) => page.x + x < other.x + other.width + gap && page.x + x + page.width + gap > other.x && page.y < other.y + other.height && page.y + page.height > other.y).map((other) => other.x + other.width + gap - page.x));
    if (!past.length) break;
    x = Math.max(...past);
  }
  return { x, y: 0 };
}

/**
 * Copies made with their pages (`copied` knows those): where the notes they are from were a group, they are one of their
 * own, which `name` gives its id. Call what this returns with each copy, while it still says which page it is from.
 */
export function regroup(copied: { has(id: string): boolean }, name: (options: Options) => string): (options: Options) => Options {
  const groups = new Map<string, string>();
  return (options) => {
    const { groupId, pageId } = options;
    // (a page can be in the group of what is on it: its copy goes with theirs)
    if (!groupId || !(copied.has(pageId) || pageIn(options))) return options;
    if (!groups.has(groupId)) groups.set(groupId, name(options));
    options.groupId = groups.get(groupId);
    return options;
  };
}

/** Copies made together: each is on the copy of its page, and each page in the copy of its set, where those were copied too. */
export function rejoin(options: Options, copyOf: Map<string, string>): void {
  for (const key of ["pageId", "pageSet"]) if (options[key]) options[key] = copyOf.get(options[key]) ?? options[key];
}

/** What a note made from another by its connection handles takes: not which page, set or part the other one is. */
export function withoutOwn<T extends Options>(options: T): T {
  for (const key of DESIGN_FIELDS) if (!/Id|Crop|Fit|Refs/.test(key)) delete options[key];
  return options;
}

/** "Cover", or "Page" with no name; and "1080 × 1350 px". */
export const labelWords = (options: Options): [name: string, size: string] => {
  const { w, h, unit } = pageIn(options)!;
  return [field(options, "pageName")?.trim() || "Page", `${w} × ${h} ${unit}`];
};

/** Whether white reads better than black on a slate's background; one that says no plain color is light. */
export function isDark(color: unknown): boolean {
  const hex = String(color ?? "").match(/^#(?:([0-9a-f]{6})|([0-9a-f]{3}))$/i);
  if (!hex) return false;
  const [r, g, b] = (hex[1] ? hex[1].match(/../g)! : [...hex[2]].map((digit) => digit + digit)).map((pair) => (parseInt(pair, 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.18;
}

/** The new places of the notes that came along with their pages, from before to after: the ones on a page that are not in `but`. */
export function moves(before: readonly Note[], after: readonly Note[], but: readonly string[]): Array<{ id: string; x: number; y: number }> {
  const was = new Map(before.map(({ options }) => [options.id, options]));
  return after.flatMap(({ options }) => {
    const from = options.pageId && !but.includes(options.id) && was.get(options.id);
    if (!from) return [];
    const one = frameOf(from), { x, y } = frameOf(options);
    return one.x !== x || one.y !== y ? [{ id: options.id, x, y }] : [];
  });
}
