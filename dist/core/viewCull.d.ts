/**
 * viewCull.ts - leave out of the page's layout the notes (and their connectors) far outside the view.
 *
 * Every viewbox write makes the browser lay the whole SVG out again: Chromium re-shapes every SVG text on the slate
 * whatever moved (measured 2026-12-05 on the AI course, 1,275 notes on a 67k x 9k slate: a full relayout of ~10,800
 * layout objects per frame, 21-35ms a frame on an M4 Pro, 140ms at 4x CPU throttling). A note marked `data-sb-culled` is `display: none`
 * (slateboxjs.css), which takes it out of style, layout and paint and out of the accessibility tree, so a frame
 * costs what the view shows, not what the slate holds.
 *
 * - Which notes are near the view comes from their model boxes (options x, y, width, height, grown for a rotation) in
 *   a uniform grid, never from getBBox or getBoundingClientRect: a query reads no layout and costs what it finds.
 * - A note is shown once it comes within `margin` of the view (a share of the view's shorter side) and set aside
 *   only once it is beyond `keep` (a wider band), so nothing pops at the edges of a fast pan and a note at the edge
 *   does not flicker in and out.
 * - The view is followed through the canvas's own viewBox attribute (a MutationObserver: it runs before the frame is
 *   drawn), so a flight, a wheel or touch pan, a pinch, a fit or a host's own write are all covered.
 * - The cull runs on every write, before that frame is drawn, so whatever a frame shows is always there: the margin
 *   only saves work (fewer notes come and go), it is not what keeps the view whole. A flight (core/Camera.ts) is culled
 *   frame by frame like any other move: measured, that beats showing the whole area a flight sweeps at its start
 *   (63.6 against 16.9 frames a second for long flights over the AI course at 4x CPU throttling).
 * - Writes are batched: one pass per change of view, only the notes whose state changes are touched.
 *
 * It is a host's choice (`slate.viewCull.enable()`, core/viewCullHandle.ts, which fetches this module on first use): a
 * slate that never enables it is untouched and loads none of it. While it is on, a
 * note's box must come from its options (a note moved by a drag updates them); `refresh()` rebuilds the index after a
 * host moves notes some other way. Off-screen notes leave find-in-page and the accessibility tree, as they would on a
 * map that draws only what it shows; what is on screen reads as before. Exports clone the canvas: the attribute has no
 * rule outside slateboxjs.css, and `Export` strips it besides.
 */
export interface CullBox {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface ViewCullOptions {
    /** Share of the view's shorter side added on each side before a note is shown. Default 0.35. */
    margin?: number;
    /** Share of the shorter side kept on each side before a shown note is set aside again (wider than margin). Default 0.75. */
    keep?: number;
    /** Below this many notes the cull does nothing (the whole slate is cheap enough). Default 150. */
    minNotes?: number;
    /**
     * A Tab pressed in the canvas turns the cull off for good (default true): a keyboard user tabs through every note,
     * and a note set aside cannot take focus. 'hold' keeps the cull on instead: the note a Tab goes to is laid out before
     * focus moves, and the focused note is held (never set aside) while it has focus. false: Tab is left alone.
     */
    keyboard?: boolean | 'hold';
    /**
     * An editor (default false): the selection is held (a drag, rotation or resize of notes off screen moves laid-out
     * notes), the index is refreshed every frame while a pointer is down (a drag, a rotation, a resize, a connector drawn
     * to a note), and every `poll` ms besides, so a note an undo, an agent or a collaborator moves into view shows.
     */
    editor?: boolean;
    /** Editor only: how often (ms) the cull looks for notes moved some way it did not see. Default 250. */
    poll?: number;
}
import { CULLED } from './viewCullHandle';
export { CULLED };
export declare class ViewCull {
    private slate;
    private on;
    private opts;
    private items;
    private grid;
    /** Each indexed note's item by its element (moved() reads the slate's notes as they are now through it). */
    private byEl;
    private shown;
    private observer;
    private dirty;
    private mark;
    private indexedCount;
    /** The index was just rebuilt (everything shown): the next pass sets aside by the margin alone, not the keep band. */
    private fresh;
    /** A region (slate units) whose notes are never set aside (pin()). */
    private pinned;
    private keys;
    /** Turned off by a Tab: it stays off. */
    private byKeys;
    /** Editor mode: what follows gestures, focus and the poll (undone by disable()). */
    private undo;
    /** The note elements a Tab is going to (held until focus lands, or the next pass after). */
    private tabbed;
    /** A pointer is down in an editor: the index is refreshed every frame. */
    private frame;
    constructor(slate: any);
    enabled(): boolean;
    enable(options?: ViewCullOptions): void;
    /**
     * Editor mode: hold the selection and the focused note, refresh the index every frame a pointer is down (a drag, a
     * rotation, a resize, a connector drawn to a note), and look for notes moved some other way every `poll` ms.
     */
    private follow;
    /**
     * A Tab in the canvas with the cull holding (keyboard 'hold'): the element focus goes to next, in the canvas's tab
     * order, is laid out now (before the browser moves focus), so every note stays reachable from the keyboard.
     */
    private tabTo;
    /** The notes held laid out whatever the view: the pin's (a box), plus, in an editor, the selection and the focus. */
    private heldEls;
    /** The ids of the notes held laid out now (editor mode: the selection, the focused note, a note Tab goes to). */
    held(): string[];
    disable(): void;
    /** The notes moved, came or went some way the cull did not see: rebuild its index at the next view change. */
    refresh(): void;
    /**
     * Never set aside the notes meeting `box` (slate units), wherever the view goes: what a host measures on screen while
     * the person may look elsewhere (a course stop's question and reveal). null lets go.
     */
    pin(box: CullBox | null): void;
    /** Run `fn` with every note laid out (a host measuring notes), then set aside again what is far from the view. */
    measure<T>(fn: () => T): T;
    /** How many notes are left out now, of how many (for hosts and tests). */
    stats(): {
        culled: number;
        total: number;
    };
    private noteBox;
    private rebuild;
    private showAll;
    /**
     * A note moved, resized or drawn again since the index was built (a drag, a growing card): its box is stale. No layout.
     */
    private moved;
    /** The items meeting `r`, each once. */
    private query;
    /** Show what is within the margin of the view, set aside what is beyond the keep band. */
    /** A pass asked for while a measure has notes laid out runs once they are set aside again (viewCullHandle layOut). */
    private later;
    update(): void;
    destroy(): void;
}
/**
 * The rule that hides a set-aside note, put in the page the canvas is in (once): slateboxjs.css carries it too, but a
 * host that does not load that stylesheet (a Meteor app bundles only what its modules import) would mark notes and
 * hide nothing. In a shadow root it goes there, else in the document's head.
 */
export declare const CULL_RULE_ID = "sb-view-cull";
