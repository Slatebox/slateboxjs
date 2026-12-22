/**
 * edgePan.ts: while a governed note (a workshop's card) is held near an edge of the visible canvas, the canvas pans
 * that way, so the card can be carried to a place that started off screen. Node.ts fetches it with the first press on
 * such a note: nothing in a slate's first load needs it, and a card reaches an edge well after the press.
 */
import type { DragGesture } from "./DragPolicy";
import type { GovernedDrag } from "./Node";

/** A held governed note this close (CSS pixels) to an edge of the visible canvas pans the canvas that way. */
const EDGE_PAN_ZONE = 56;
/** How fast the canvas pans, in CSS pixels a second, with the pointer at the very edge. */
const EDGE_PAN_SPEED = 900;

/**
 * How fast the canvas should pan (CSS pixels a second, each axis) for a note held
 * at `gesture`: nothing in the middle of the visible canvas, faster the nearer the
 * pointer is to an edge. An edge only pulls once the pointer has travelled toward
 * it, so a note that starts beside an edge can be carried away from it in peace.
 */
function edgePanVelocity(node: any, drag: GovernedDrag, gesture: DragGesture): { x: number; y: number } {
  const rect = node.slate.element?.getBoundingClientRect?.();
  if (!rect || typeof window === "undefined") return { x: 0, y: 0 };
  const left = Math.max(rect.left, 0);
  const top = Math.max(rect.top, 0);
  const right = Math.min(rect.right, window.innerWidth || rect.right);
  const bottom = Math.min(rect.bottom, window.innerHeight || rect.bottom);
  const zone = Math.min(EDGE_PAN_ZONE, (right - left) / 4, (bottom - top) / 4);
  if (!(zone > 0)) return { x: 0, y: 0 };
  const pull = (distance: number) => {
    if (distance >= zone) return 0;
    const depth = Math.min(1, (zone - distance) / zone);
    return depth * depth * EDGE_PAN_SPEED;
  };
  const dx = gesture.clientX - drag.startClient.x;
  const dy = gesture.clientY - drag.startClient.y;
  return {
    x: (dx > 0 ? pull(right - gesture.clientX) : 0) - (dx < 0 ? pull(gesture.clientX - left) : 0),
    y: (dy > 0 ? pull(bottom - gesture.clientY) : 0) - (dy < 0 ? pull(gesture.clientY - top) : 0),
  };
}

/**
 * While a governed note is held near an edge of the visible canvas, pan the canvas
 * toward that edge so the note can be carried to a place that started off screen.
 * The note stays under the pointer and the policy hears each step as a move.
 */
export function panWhileHeldNearEdge(node: any, drag: GovernedDrag): void {
  if (drag.pan || !drag.started || !drag.last || typeof requestAnimationFrame === "undefined") return;
  if (node.slate?.capabilitiesOf?.(node)?.edgePan === false) return;
  const resting = edgePanVelocity(node, drag, drag.last.gesture);
  if (!resting.x && !resting.y) return;
  let before = performance.now();
  const step = () => {
    drag.pan = 0;
    if (node._governed !== drag || !drag.started || !drag.last || node._destroyed) return;
    const now = performance.now();
    const seconds = Math.min(64, now - before) / 1000;
    before = now;
    const velocity = edgePanVelocity(node, drag, drag.last.gesture);
    if (!velocity.x && !velocity.y) return;
    const zoom = node.slate.getZoom?.() || 1;
    node.slate.panBy({ x: (velocity.x * seconds) / zoom, y: (velocity.y * seconds) / zoom });
    node.followGovernedPointer(drag, drag.last.gesture);
    drag.pan = requestAnimationFrame(step);
  };
  drag.pan = requestAnimationFrame(step);
}
