/**
 * turning.ts - what turning notes by their rotate knob (RotateKnob.ts) shows and does beyond the turn itself:
 *
 * - Guides, in the look of the drag guides (alignGuides.ts). A thin dashed line runs through the middle of what turns
 *   when its angle is 0, 45, 90, 135 … degrees (with Shift: at each 15 degree step), and when it is parallel or square to
 *   another turned note in view, which then carries the same line along its own angle. The drag guides' own lines show
 *   where an edge of the turned box lines up with a neighbor. While one note turns its middle stays put, so a middle that
 *   lines up with a neighbor's says nothing about the angle, and its line would lie where the line of 0 degrees goes: it
 *   is drawn only once the note is square to the page.
 * - A gentle pull to those angles, with the slate's snap to objects on (viewPort.snapToObjects). Only a pointer that
 *   comes by at speed is held (detent), so going slowly reaches every whole degree. With it off the lines show and
 *   nothing pulls; Alt (Option) turns lines and pull off for the moment; viewPort.alignmentGuides: false for the slate.
 *   (A finger keeps the pull to right angles it always had, whatever the switches say.)
 * - The live angle beside the pointer.
 * - Two clicks or taps on the knob, 0 or Home: back to 0 degrees (straighten).
 * - The turn of several notes as one, by pointer and by keyboard. The knob itself is drawn by groupRotate.ts.
 *
 * All of it is this person's own screen only: never sent, saved, exported or undone. Its own chunk, fetched the first time
 * a pointer or the keyboard comes to a knob. The other notes are measured once per turn, into sorted stops and angles;
 * each frame then binary-searches them and draws at most nine lines.
 */
import { type GuideBox, type GuideIndex, type GuideLine } from "./alignGuides";
type Pt = {
    x: number;
    y: number;
};
/** A note's own box (before its turn) and its angle. */
export interface TurnedNote extends Pt {
    width: number;
    height: number;
    angle: number;
}
/** A pointer at speed is held at a guide this many degrees to either side. */
export declare const STICK = 3;
/** The other notes: their edges and middles (as for a drag), and the turned ones by their angle within a quarter turn. */
export interface Others {
    edges: GuideIndex;
    angles: Float64Array;
    turned: TurnedNote[];
}
export declare function indexOthers(notes: TurnedNote[]): Others;
/** The angle nearest to `raw` that has a guide: a multiple of 45, or one parallel or square to a turned neighbor. */
export declare function nearestGuide(others: Others, raw: number): number;
/** The guide a turn is held at, and how far from it the pointer still is. */
export interface Held {
    at: number;
    reach: number;
}
/**
 * Whether the pointer's angle `raw` is held at the guide `at`, the one nearest to it. A pointer that comes by at speed is
 * held within `reach` degrees until it has gone past them; one that goes slowly only where the guide is its whole degree.
 */
export declare function detent(held: Held | null, raw: number, at: number, quick: boolean, reach: number): Held | null;
/** The turned neighbor nearest to `c` that is parallel or square to `deg` (to the whole degree), if any. */
export declare function alikeTo(others: Others, deg: number, c: Pt): TurnedNote | null;
/**
 * The lines to show for what is turned to `angle`: `box` is around it as it lies now, `pivot` what it turns about, `step`
 * the angles that have a line of their own, `px` one screen pixel in the slate's units. `one`: a single note turns.
 */
export declare function turnLines(others: Others, t: {
    angle: number;
    box: GuideBox;
    pivot: Pt;
    step: number;
    px: number;
    one: boolean;
}): GuideLine[];
/**
 * A small dark pill beside the pointer that shows the live angle. A fixed div over the slate, so it is immune to zoom,
 * never under a line and never exported.
 */
export declare class AngleReadout {
    private el;
    private size;
    /**
     * @param coarse - a finger: the pill goes above the touch point, where the hand does not cover it, or beside it where
     *                 there is no room above (a mouse: below and to the right, or to the other side at the window's edge)
     */
    show(angle: number, { x: px, y: py }: Pt, coarse?: boolean): void;
    hide(): void;
}
/** Where the pill of `size` goes for a pointer at `p` in a window of `view`: inside it, and never under the pointer. */
export declare function readoutPlace(p: Pt, size: {
    w: number;
    h: number;
}, view: {
    w: number;
    h: number;
}, coarse: boolean): Pt;
/** What a turn in progress shows on this person's screen, and the angles it is held at. */
export declare class Turn {
    private slate;
    private nodes;
    private pivot;
    private others;
    private held;
    private last;
    private step;
    private quiet;
    private group;
    private lines;
    private readout;
    /** `nodes` turn about `pivot` (the slate's units); the pointer took the knob at `at` (the screen's), at time `t`. */
    constructor(slate: any, nodes: any[], pivot: Pt, at: Pt, t: number);
    /** The angle for a pointer that asks for `raw`: held at a guide, else snapped as snapAngle does. */
    angle(raw: number, event: any, at: Pt, coarse: boolean): number;
    /** Whether the pointer is going at speed, over the last 40 ms or more. */
    private quick;
    /** Show the angle beside the pointer, and the lines for the notes as they lie now. */
    show(angle: number, at: Pt, coarse: boolean): void;
    /** The turn is over: the lines and the angle go. */
    end(): void;
    private draw;
}
/** The angle more than half of the notes share (to half a degree), else 0: what a selection as a whole is turned by. */
export declare function sharedAngle(angles: number[]): number;
/**
 * Where each note goes when a selection is set to 0 degrees, or null when all of it is there already.
 *
 * Every note ends at 0 degrees: that is what the button says. What a person expects of their places depends on how the
 * notes came to be turned. Notes turned together (a group, a row of cards) are one thing that was turned: setting each
 * upright where it stands would leave its arrangement slanted, the cards in a staircase. So the selection is turned back
 * as one, and what was a row is a row again. Notes tilted one by one stand where someone put them: each is set upright in
 * its place. A note that never turned with the others must not be swung about by them, so together takes proof: every note
 * has the same angle (one that is upright, or leans another way, says otherwise), and turned back they line up with one
 * another better than where they stand. Angles alone prove nothing: the guides make it easy to turn two notes alike.
 * `back`: how far, and which way, undoes the turns they are known to have had together with this very button (0: none).
 */
export declare function uprightPlaces(notes: TurnedNote[], pivot: Pt, back?: number): {
    by: number;
    places: Pt[];
} | null;
/**
 * Set the notes to 0 degrees (see uprightPlaces for several): a short calm turn on this screen, at once with reduced
 * motion or `now`; sent, saved and undone as one step that says where they end. Nothing for notes already there, for a
 * locked note or for a person who may not turn them. Returns whether there was anything to do.
 */
export declare function straighten(slate: any, nodes: any[], now?: boolean): boolean;
/**
 * A press of a knob let go without a turn. The second in a row, near the first and soon after it (or a double click by the
 * system's own setting), straightens the notes.
 */
export declare function tapped(slate: any, nodes: any[], el: any, at: Pt, t: number, coarse: boolean): void;
/** A note still on its way is where it is going. */
export declare function arrive(n: any): void;
/** A press on the group knob `el` of outline `g`: the selection turns with the pointer until it is let go. */
export declare function grabGroup(slate: any, g: any, el: any, down: PointerEvent): void;
/**
 * The group knob from the keyboard, as one note's (ResizeRotate.wireKnobKeyboard): arrows turn the selection by 1 degree,
 * with Shift to the next 15, 0 or Home straighten it. A held arrow is one step, saved when it is let go or after a pause.
 */
export declare function keyGroup(slate: any, g: any, el: any): void;
export {};
