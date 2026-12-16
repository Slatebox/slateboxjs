/**
 * knobBasics.ts: the rotate knob's size table and the relayout a zoom asks for. The slate reads the full knob's sizes
 * from the start (to keep the selection frame clear of it); the knob itself, its drawing and its angle maths
 * (RotateKnob.ts) come with a selected note's handles, which slateboxjs/canvas fetches on their own.
 */

/** Visible knob diameter, in screen px. */
export const KNOB_SIZE = 28;
/** Hit target, in screen px (WCAG 2.5.5 / Apple HIG touch size). */
export const KNOB_HIT = 44;
/** Knob centre offset from the corner, along each of the note's local axes, in screen px. */
export const KNOB_OFFSET = 20;
/** A note whose shorter side is under this many screen px gets no knob (it would dwarf it). */
export const KNOB_HIDE_BELOW = 24;
/** A note whose shorter side is under this many screen px gets the small knob. */
export const KNOB_SMALL_BELOW = 48;
/** The small knob, its hit target and offset, in screen px. */
export const KNOB_SIZE_SMALL = 20;
export const KNOB_HIT_SMALL = 32;
export const KNOB_OFFSET_SMALL = 15;

/** Re-size every rotate knob under `root` for the current zoom (they are sized in screen px). */
export function relayoutRotateKnobs(root: ParentNode | null | undefined) {
  root?.querySelectorAll?.("[data-rotate-knob]").forEach((el) => {
    try {
      (el as any).__relayout?.();
    } catch {
      /* a knob being torn down */
    }
  });
}
