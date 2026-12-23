/** Where a note stands while it is animated. A module of its own: only the canvas needs it, not the operations. */
import { ANIMATION_HOST_ATTR, isNestedSvg } from "./Animations";

/**
 * The element's screen matrix at rest: what it would be with no node animation
 * running (an animation's frame moves the drawn shape, never the note). Readers
 * that place things from a note (connector ends, the sibling and its preview)
 * use this so a note that is mid-animation, or whose entrance is still
 * playing, is measured where it stands.
 */
export function restingScreenCTM(el: SVGGraphicsElement | null | undefined): DOMMatrix | null {
  if (!el || typeof el.getScreenCTM !== "function") return null;
  const ctm = el.getScreenCTM();
  if (!ctm) return null;
  try {
    // A nested <svg> animated through its host: undo the host's frame.
    let node: Element | null = el;
    while (node && node.nodeType === 1) {
      if ((node as Element).hasAttribute?.(ANIMATION_HOST_ATTR)) {
        const host = node as SVGGElement;
        const hostCtm = host.getScreenCTM();
        const parentCtm = (host.parentNode as SVGGraphicsElement | null)?.getScreenCTM?.();
        if (!hostCtm || !parentCtm) return ctm;
        return parentCtm.multiply(hostCtm.inverse()).multiply(ctm);
      }
      if (node.tagName?.toLowerCase() === "svg" && !(node as SVGSVGElement).ownerSVGElement) break;
      node = node.parentNode as Element | null;
    }
    // An element animated directly (a rectangle or circle note): its own
    // transform attribute is the resting one, the animation only overrides it.
    if (el.classList?.contains("sb-node-animation") && !isNestedSvg(el)) {
      const parentCtm = (el.parentNode as SVGGraphicsElement | null)?.getScreenCTM?.();
      if (!parentCtm) return ctm;
      const own = el.transform?.baseVal?.consolidate?.()?.matrix;
      return own ? parentCtm.multiply(DOMMatrix.fromMatrix(own as any)) : parentCtm;
    }
  } catch {
    /* fall back to the drawn matrix */
  }
  return ctm;
}
