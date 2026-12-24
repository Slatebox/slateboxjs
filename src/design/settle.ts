/**
 * What follows from a change to a page or a part, said out loud: a page's note takes its size, and a note that wears a
 * token of the look takes its color or font. Those go into the plan as it is carried out, so a page that knows nothing of
 * designs, a second machine and an undo all draw the same box and the same color.
 */
import { designOptions } from "../operations/keys/design";
import { namesSize, pageFromBox, PAGE_KEY, pageOptions } from "../operations/keys/page";
import { canonical, isObject, type Lists } from "../operations/keys/values";
import { field } from "./fields";
import { pageBox } from "./size";
import type { DesignChange, Look, PageChange, StyleRefs } from "./types";

type Options = Record<string, any>;
type Notes = ReadonlyArray<{ options: Options }>;

/** The plan key each worn token is seen in. */
export const WORN_IN: Record<keyof StyleRefs, string> = { fill: "backgroundColor", text: "foregroundColor", border: "borderColor", font: "fontFamily" };

/** The look a note's page wears: its set's, or the page's own when it is in no set. */
export function lookOf(options: Options, notes: Notes): Look | undefined {
  const at = (id: unknown) => (id === undefined ? undefined : notes.find((note) => note.options.id === id)?.options);
  const page = options.page || options.set ? options : at(options.pageId);
  return page && field(at(page.pageSet) ?? page, "look");
}

/** The size a new note takes from the page it is to be, given the size it would have had. */
export function sizeOf(change: PageChange | null | undefined, width: number, height: number): { width: number; height: number } {
  const options: Options = { width, height };
  if (!change || !namesSize(change)) return options as { width: number; height: number };
  PAGE_KEY.store(options, change, { shapes: [], fonts: [], animations: [], effects: [], noteMin: 2 });
  return pageBox(options.page);
}

/** What else changes on a note once `changes` are stored on it, as more keys of the same kind. */
export function settle(options: Options, changes: Record<string, any>, notes: Notes, lists: Lists): Record<string, any> {
  const more: Record<string, any> = {};
  const page = field(options, "page");
  if (page) {
    if (namesSize(changes.page)) Object.assign(more, pageBox(page));
    else if (["width", "height", "shape"].some((key) => changes[key] !== undefined)) {
      const box = pageBox(page);
      if (options.width !== box.width || options.height !== box.height) {
        const { w, h, bleed = null, margin = null } = pageFromBox(page, options);
        more.page = { ...changes.page, w, h, ...(page.bleed !== undefined && { bleed }), ...(page.margin !== undefined && { margin }) };
        Object.assign(more, pageBox({ unit: page.unit, w, h }));
      }
    }
  }
  const wears = (changes.design as DesignChange | undefined)?.wears;
  const tokens = wears && lookOf(options, notes)?.tokens;
  if (tokens) {
    for (const [part, token] of Object.entries(wears) as Array<[keyof StyleRefs, keyof typeof tokens]>) {
      const key = WORN_IN[part], value = part === "font" ? canonical(lists.fonts, tokens[token]) : tokens[token];
      // A value given in the same change stands; a font this instance does not offer cannot be given.
      if (value !== undefined && changes[key] === undefined) more[key] = value;
    }
  }
  return more;
}

/** The live package of a `page` or `design` change: the options it writes, as they are now (null: gone). */
export function designPackages(id: string, changes: Record<string, any>, options: Options): any[] {
  const keys = [...(changes.page === undefined ? [] : pageOptions(changes.page)), ...(changes.design === undefined ? [] : designOptions(changes.design))];
  return keys.length ? [{ type: "onNodeOptionsChanged", data: { id, options: Object.fromEntries(keys.map((key) => [key, options[key] ?? null])) } }] : [];
}

/**
 * The `page` (or `design`) change that takes a note from one read of the key to another, with null for a field that went
 * away; null when nothing differs. Swap the two for the change that undoes it.
 */
export function designDiff<T extends PageChange | DesignChange>(before: T | null | undefined, after: T | null | undefined): T | null {
  const at = (value: any, key: string) => value?.[key] ?? null;
  const keys = [...new Set([before, after].flatMap((value) => (isObject(value) ? Object.keys(value) : [])))].filter((key) => JSON.stringify(at(before, key)) !== JSON.stringify(at(after, key)));
  return keys.length ? (Object.fromEntries(keys.map((key) => [key, at(after, key)])) as T) : null;
}
