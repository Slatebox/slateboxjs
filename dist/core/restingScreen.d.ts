/**
 * The element's screen matrix at rest: what it would be with no node animation
 * running (an animation's frame moves the drawn shape, never the note). Readers
 * that place things from a note (connector ends, the sibling and its preview)
 * use this so a note that is mid-animation, or whose entrance is still
 * playing, is measured where it stands.
 */
export declare function restingScreenCTM(el: SVGGraphicsElement | null | undefined): DOMMatrix | null;
