/**
 * groupRotateLink.ts: how the slate gets a group selection's rotate knob (groupRotate.ts) in the main entry and the unit
 * tests: part of this module, drawn as the outline is. slateboxjs/canvas swaps in groupRotateLazy.ts
 * (vite.canvas.config.ts), which draws it with a selected note's handles, once their chunk is here.
 */
import { addGroupRotateHandle } from "./groupRotate";

/** Put the rotate knob on group outline `g` (the slate's groupResizeRotate), framing `box`. */
export function groupRotate(slate: any, g: any, box: { x: number; y: number; width: number; height: number }): void {
  addGroupRotateHandle(slate, g, box);
}
