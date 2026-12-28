/** slateboxjs/solid/view: the slate in 3D, in the browser. It brings its graphics library with it. */
import type { SolidView, SolidViewOptions } from "../types";
import { frameOf, lookAt, FLAT } from "./camera";
import { NO_STAGE, View } from "./view";

export type { Margins, SolidCast, SolidComing, SolidEngine, SolidGhost, SolidLamp, SolidPeer, SolidShot, SolidTimed, SolidView, SolidViewOptions, ViewBox, ViewName, ViewProblem } from "../types";

/**
 * Draws the slate in `host` (which has a size) until destroy(). With no WebGL2 it draws nothing and calls onProblem
 * with "no_webgl"; the handle it gives back can still be used, and does nothing.
 */
export function mountSolidView(host: HTMLElement, options: SolidViewOptions): SolidView {
  try {
    return new View(host, options);
  } catch (error) {
    host.querySelector(":scope > .sbv")?.remove();
    if ((error as Error)?.message !== "no_webgl") console.warn("Slatebox 3D could not start.", error);
    options.onProblem("no_webgl");
    const nothing = () => {}, screen = { width: host.clientWidth || 1, height: host.clientHeight || 1 };
    const place = () => options.startView ?? frameOf({ ...FLAT, ...lookAt({ x: 0, y: 0, width: 800, height: 600 }, screen) }, screen);
    return { ...NO_STAGE, refresh: nothing, invalidate: nothing, frame: () => null, setPeers: nothing, setGhosts: nothing, select: nothing, view: nothing, fit: nothing, setGrid: nothing, setCover: nothing, setLayers: nothing, cast: nothing, scenes: async () => null, frameFor: place, frame2d: place, destroy: nothing };
  }
}
