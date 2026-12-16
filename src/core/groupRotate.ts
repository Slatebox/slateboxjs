/**
 * groupRotate.ts: the rotate knob on a group selection's outline. The slate draws the outline itself
 * (Slate.createGroupResizeRotate) and hands the knob over through ./groupRotateLink; slateboxjs/canvas fetches this
 * module on the first group selection (core/groupRotateLazy.ts).
 */
import type { Node } from "./Node";
import { v2NodeToV1 } from "./compat";
import { isSecondaryPress } from "./secondaryPress";
import { AngleReadout, ROTATE_CURSOR, clientPoint, createRotateKnob, layoutRotateKnob, normalizeAngle, snapAngle } from "./RotateKnob";

/**
 * Attach an interactive rotate knob to the group-selection outline. Dragging it
 * rotates every selected node about the group centre: each member's centre is
 * revolved around the group centre and the same delta is added to the member's
 * own rotationAngle, so the whole selection turns rigidly (Miro group rotate).
 *
 * Angle math is done in SCREEN space (invariant to the uniform viewBox zoom/pan),
 * then the delta is applied in world space to positions + per-node angles.
 */
export function addGroupRotateHandle(slate: any, g: any, groupBBox: { x: number; y: number; width: number; height: number }): void {
  if (!g) return;
  // A rendering affordance must never break selection — any SVG hiccup here is
  // swallowed so the outline still shows and the selection stays usable.
  try {
    const cx = groupBBox.x + groupBBox.width / 2;
    const cy = groupBBox.y + groupBBox.height / 2;

    // The same knob as one note's (RotateKnob.ts): a screen-sized white circle with a
    // rotate arrow outside the selection's top-right corner, hidden or shrunk for a
    // selection that is tiny on screen.
    const kg = g.group().addClass("slatebox-group-rotate");
    createRotateKnob(kg);
    const el = kg.node as unknown as SVGGElement;
    el.setAttribute("aria-label", "Rotate selection");
    el.style.touchAction = "none";
    const { x, y, width: w, height: h } = groupBBox;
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

    const readout = new AngleReadout();
    let dragging = false;
    let startAngle = 0;
    let pivot = { x: 0, y: 0 };
    let snapshot: { node: Node; cx: number; cy: number; angle: number }[] = [];

    const pivotScreen = () => {
      const m = (g.node as any as SVGGraphicsElement).getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      return { x: m.a * cx + m.c * cy + m.e, y: m.b * cx + m.d * cy + m.f };
    };

    // Turn every member by `deltaDeg` about the group centre, from the snapshot.
    const turn = (deltaDeg: number) => {
      const rad = (deltaDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      snapshot.forEach((s) => {
        const dx = s.cx - cx;
        const dy = s.cy - cy;
        const ncx = cx + dx * cos - dy * sin;
        const ncy = cy + dx * sin + dy * cos;
        const w = s.node.options.width || 0;
        const h = s.node.options.height || 0;
        const rot = (s.node.options.rotate =
          s.node.options.rotate || ({} as any));
        rot.rotationAngle = deltaDeg ? normalizeAngle(s.angle + deltaDeg) : s.angle;
        s.node.position(ncx - w / 2, ncy - h / 2);
      });
    };

    let delta = 0;
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      slate.frameGestureStart("group-rotate");
      const cur = Math.atan2(e.clientY - pivot.y, e.clientX - pivot.x);
      const coarse = e.pointerType === "touch";
      // Shift: 15° steps; a finger sticks to right angles; otherwise whole degrees.
      delta = snapAngle(((cur - startAngle) * 180) / Math.PI, { shift: e.shiftKey, coarse });
      turn(delta);
      const p = clientPoint(e);
      if (p) readout.show(delta, p.x, p.y, coarse);
    };

    const stop = () => {
      dragging = false;
      readout.hide();
      document.documentElement.style.cursor = "";
      el.removeAttribute("data-state");
      (el as any).__paintKnob?.();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("keydown", onKey, true);
    };

    const onUp = () => {
      if (!dragging) return;
      stop();
      slate.broadcast("onNodesMove", {
        nodeOptions: slate.selectedNodes.map((n: Node) => v2NodeToV1(n.options)),
      });
      slate.announce(`Rotated the selection by ${Math.round(delta)} degrees`);
      // Redraw the outline to wrap the freshly-rotated group.
      slate.updateSelectionResizeRotate();
      slate.frameGestureEnd("group-rotate");
    };

    // Escape while turning: every member goes back where it was, nothing is saved,
    // and the selection stays.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !dragging) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      stop();
      turn(0);
      slate.announce("Rotate cancelled");
      slate.updateSelectionResizeRotate();
      slate.frameGestureEnd("group-rotate");
    };

    kg.on("pointerdown", (e: any) => {
      // A secondary press on the knob (right button, a Mac's Control-press) does not rotate the group.
      if (isSecondaryPress(e)) return;
      e.preventDefault?.();
      e.stopPropagation?.();
      dragging = true;
      delta = 0;
      pivot = pivotScreen();
      startAngle = Math.atan2(e.clientY - pivot.y, e.clientX - pivot.x);
      snapshot = slate.selectedNodes.map((n: Node) => ({
        node: n,
        cx: (n.options.x || 0) + (n.options.width || 0) / 2,
        cy: (n.options.y || 0) + (n.options.height || 0) / 2,
        angle: n.options.rotate?.rotationAngle || 0,
      }));
      el.setAttribute("data-state", "active");
      (el as any).__paintKnob?.();
      layout();
      // Hold the rotate cursor on the whole page until release.
      document.documentElement.style.cursor = ROTATE_CURSOR;
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      window.addEventListener("keydown", onKey, true);
    });
  } catch (e) {
    /* rotate knob is best-effort; selection remains usable without it */
  }
}
