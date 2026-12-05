/**
 * viewCullHandle.ts - `slate.viewCull`: the view cull (core/viewCull.ts) is fetched the first time a host enables it,
 * so a slate that never culls loads none of it (the canvas entry's first load stays in its budget).
 */
import type { ViewCull, ViewCullOptions } from "./viewCull";

/** The attribute a set-aside note carries (slateboxjs.css hides it and everything in it). */
export const CULLED = "data-sb-culled";

export interface ViewCullHandle {
  /** Leave notes far outside the view out of layout and paint; resolves once the cull runs. */
  enable(options?: ViewCullOptions): Promise<void>;
  /** Show every note again and stop following the view. */
  disable(): void;
  enabled(): boolean;
  /** The notes moved, came or went some way the cull did not see: rebuild its index. */
  refresh(): void;
  /** How many notes are set aside now, of how many indexed. */
  stats(): { culled: number; total: number };
  destroy(): void;
}

export function viewCullHandle(slate: any): ViewCullHandle {
  let cull: ViewCull | null = null;
  let loading: Promise<ViewCull | null> | null = null;
  // The last thing the host asked for: a disable before the code arrived wins over the enable that fetched it.
  let wanted = false;
  let gone = false;
  const load = () =>
    (loading ||= import("./viewCull").then(
      (m) => (gone ? null : (cull = new m.ViewCull(slate))),
      (error) => {
        loading = null;
        console.warn("SLATE: the view cull could not load", error);
        return null;
      },
    ));
  return {
    async enable(options) {
      wanted = true;
      const c = await load();
      if (c && wanted && !gone) c.enable(options);
    },
    disable() {
      wanted = false;
      cull?.disable();
    },
    enabled: () => Boolean(cull?.enabled()),
    refresh: () => cull?.refresh(),
    stats: () => cull?.stats() ?? { culled: 0, total: 0 },
    destroy() {
      gone = true;
      wanted = false;
      cull?.destroy();
      cull = null;
    },
  };
}
