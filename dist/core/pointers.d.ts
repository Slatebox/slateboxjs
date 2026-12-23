/**
 * pointers.ts: where people's pointers are, sent and drawn. Methods of a page's Collab, put on it as the room is joined
 * (with ownSteps.ts, in one file): nobody has a pointer to show before that, and a slate opens and saves without them.
 */
import type { CollabUser } from "./Collab";
export declare const pointerMethods: {
    /**
     * Track this client's pointer over the canvas and broadcast its WORLD
     * position (via the SVG CTM, so it's pan/zoom-independent) to peers. Remote
     * clients render it through renderCursor(). Throttled to ~25fps.
     */
    setupCursorTracking(this: any): void;
    /**
     * Render a remote cursor on the canvas, reusing its group across updates so
     * frequent cursor moves don't thrash the DOM.
     */
    renderCursor(this: any, user: CollabUser): void;
};
