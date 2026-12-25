/**
 * groupRotate.ts: the rotate knob on a group selection's outline. The slate draws the outline itself
 * (Slate.createGroupResizeRotate) and hands the knob over through ./groupRotateLink; slateboxjs/canvas fetches this
 * module on the first group selection (core/groupRotateLazy.ts). The turn itself, by pointer and by keyboard, is
 * turning.ts, fetched as the first of these knobs is drawn.
 */
import { isSecondaryPress } from "./secondaryPress";
import { createRotateKnob, layoutRotateKnob, withTurning } from "./RotateKnob";

/**
 * Put an interactive rotate knob on the group-selection outline. Dragging it rotates every selected node about the
 * group centre: each member's centre is revolved around the group centre and the same delta is added to the member's
 * own rotationAngle, so the whole selection turns rigidly (Miro group rotate). A double click sets it to 0 degrees.
 */
export function addGroupRotateHandle(slate: any, g: any, groupBBox: { x: number; y: number; width: number; height: number }): void {
  if (!g) return;
  // A rendering affordance must never break selection — any SVG hiccup here is
  // swallowed so the outline still shows and the selection stays usable.
  try {
    // The same knob as one note's (RotateKnob.ts): a screen-sized white circle with a
    // rotate arrow outside the selection's top-right corner, hidden or shrunk for a
    // selection that is tiny on screen.
    const kg = g.group().addClass("slatebox-group-rotate");
    createRotateKnob(kg);
    const el = kg.node as unknown as SVGGElement;
    el.setAttribute("aria-label", "Rotate selection");
    // One knob for the whole selection: Tab reaches it after the notes.
    el.setAttribute("role", "slider");
    el.setAttribute("tabindex", "0");
    el.style.touchAction = "none";
    const { x, y, width: w, height: h } = groupBBox;
    const cx = x + w / 2, cy = y + h / 2;
    const points: [number, number][] = [
      [x, y], [cx, y], [x + w, y], [x + w, cy],
      [x + w, y + h], [cx, y + h], [x, y + h], [x, cy],
    ];
    const scale = () => {
      const m = (g.node as any as SVGGraphicsElement).getScreenCTM?.();
      const sc = m ? Math.hypot(m.a, m.b) : 1;
      return sc > 0 && Number.isFinite(sc) ? sc : 1;
    };
    const layout = () => layoutRotateKnob(kg, points, scale());
    (kg as any).__relayout = layout;
    (el as any).__relayout = layout;
    layout();

    withTurning((m) => m.keyGroup(slate, g, el));
    kg.on("pointerdown", (e: any) => {
      // A secondary press on the knob (right button, a Mac's Control-press) does not rotate the group.
      if (isSecondaryPress(e)) return;
      e.preventDefault?.();
      e.stopPropagation?.();
      // (pressed before the code for it is here: it turns from there on, if the press still holds)
      let up = false;
      const let_go = () => (up = true);
      window.addEventListener("pointerup", let_go, { once: true });
      withTurning((m) => up || m.grabGroup(slate, g, el, e));
    });
  } catch (e) {
    /* rotate knob is best-effort; selection remains usable without it */
  }
}
