/** slateboxjs/solid/view: the slate in 3D, in the browser. It brings its graphics library with it. */
import type { SolidView, SolidViewOptions } from "../types";
export type { Margins, SolidCast, SolidComing, SolidEngine, SolidGhost, SolidLamp, SolidPeer, SolidShot, SolidTimed, SolidView, SolidViewOptions, ViewBox, ViewName, ViewProblem } from "../types";
/**
 * Draws the slate in `host` (which has a size) until destroy(). With no WebGL2 it draws nothing and calls onProblem
 * with "no_webgl"; the handle it gives back can still be used, and does nothing.
 */
export declare function mountSolidView(host: HTMLElement, options: SolidViewOptions): SolidView;
