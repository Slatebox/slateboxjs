/**
 * groupRotateLazy.ts: the canvas entry's stand-in for groupRotateLink.ts (vite.canvas.config.ts swaps it in for the
 * slate's "./groupRotateLink" import). A group selection's rotate knob (groupRotate.ts) is a chunk of its own, fetched
 * by the first group selection; the knob's drawing and angle maths (RotateKnob.ts) are the chunk it shares with a
 * selected note's handles, which are fetched once the page is idle (core/resizeRotateLazy.ts). The slate draws the
 * outline at once; the knob is drawn on it as soon as its code is here (at once from then on). A page that only shows
 * slates never selects a group, so it never loads it.
 */
type GroupRotateModule = typeof import("./groupRotate");
let knob: GroupRotateModule | null = null;
let loading: Promise<GroupRotateModule> | null = null;

/** Fetch the knob's code (once; again after a failed try). */
function loadGroupRotate(): Promise<GroupRotateModule> {
  loading ??= import("./groupRotate").then(
    (m) => (knob = m),
    (error) => {
      loading = null;
      console.warn("[slatebox] a group selection's rotate knob could not load", error);
      throw error;
    },
  );
  return loading;
}

/** Put the rotate knob on group outline `g` (the slate's groupResizeRotate), framing `box`: now, or once it lands. */
export function groupRotate(slate: any, g: any, box: { x: number; y: number; width: number; height: number }): void {
  if (knob) return knob.addGroupRotateHandle(slate, g, box);
  loadGroupRotate().then((m) => {
    // The selection changed while the code was on its way: that outline is gone, or another took its place.
    if (slate.groupResizeRotate === g) m.addGroupRotateHandle(slate, g, box);
  }, () => {});
}
