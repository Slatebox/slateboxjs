/**
 * Note keys `page` and `design` as every page has them: names in the key table (operations/keys/node.ts) that ask the
 * design part for the rest (operations/keys/page.ts, design.ts).
 */
import type { NodeKey } from "../operations/keys/node";
import type { ValueSpec } from "../operations/keys/values";
import { designNow, loadDesign } from "./link";

/**
 * Until the design part is here a plan that names one of these keys is refused, never applied without them: a canvas that
 * drew the rest of a run would save the slate without its pages.
 */
const WAITING: ValueSpec = { type: "custom", check: (_, label) => `${label} needs the design part of the engine: await designReady(plan), then apply it.`, schema: {} };
const key = (name: "PAGE_KEY" | "DESIGN_KEY"): NodeKey => ({
  get description() {
    return designNow()?.[name].description;
  },
  spec: (lists) => designNow()?.[name].spec(lists) ?? WAITING,
  store: (options, value, lists) => designNow()?.[name].store(options, value, lists),
  read: (options) => designNow()?.[name].read(options) ?? null,
});
export const DESIGN_KEYS = { page: key("PAGE_KEY"), design: key("DESIGN_KEY") };

/** Resolves when a plan can be applied: at once, unless it names a page or a design and the design part is not here yet. */
export async function designReady(plan?: { operations?: any[] }): Promise<void> {
  if (!plan || plan.operations?.some((o) => [o?.style, o?.changes].some((keys) => keys && ("page" in keys || "design" in keys)))) await loadDesign();
}
