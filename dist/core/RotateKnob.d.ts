/**
 * The rotate knob drawn by svg.select.js for one selected note, and the angle maths
 * behind it.
 *
 * The knob sits just outside the note's top-right corner, so it stays clear of the
 * four connect dots (edge midpoints) and the note's action pill (centred above).
 * When something of the host covers that corner (a side panel such as Ask Slatebox
 * over the canvas's right edge) or it is off screen, the knob goes to the top-left
 * corner instead, so it can always be seen and grabbed.
 * Every size here is in screen pixels: the overlay lives in the root SVG, whose
 * viewBox carries the zoom, so sizes are divided by the root's screen scale and the
 * knob looks the same at every zoom.
 *
 * What a turn shows and what two clicks on the knob do (guides, the angle beside the pointer, straightening) is
 * turning.ts, a chunk of its own that the knob fetches the first time a pointer or the keyboard comes to it.
 */
type Pt = [number, number];
type XY = {
    x: number;
    y: number;
};
export { KNOB_HIDE_BELOW, KNOB_HIT, KNOB_HIT_SMALL, KNOB_OFFSET, KNOB_OFFSET_SMALL, KNOB_SIZE, KNOB_SIZE_SMALL, KNOB_SMALL_BELOW, relayoutRotateKnobs } from "./knobBasics";
type Turning = typeof import("./turning");
/** Run `fn` with turning.ts: now when it is here, else once it lands. Without it a note still turns, with no guides. */
export declare function withTurning(fn?: (m: Turning) => void): void;
/** Whether this person may turn `node` now: not on a view-only slate, not a locked note, nor one its host holds. */
export declare const mayTurn: (slate: any, node: any) => boolean;
/**
 * Notes are turned or sized by hand, `node` first of them: from the first real move on, no note shows its plug dots. They
 * stand on the slate, not in the note, and would stay where they were (Node.inMotion; a drag does the same).
 */
export declare function plugsAway(node: any): void;
/**
 * That is over: the selection may draw its dots again, and after it a note still under the pointer gets its own back.
 * `alone`: a turn that ran on its own is; if a hand has taken the note meanwhile, they stay away until that one ends.
 */
export declare function plugsBack(node: any, alone?: boolean): void;
/** Say a knob's angle to a screen reader: a slider that has the focus reads out its value when it changes. */
export declare function sayAngle(el: Element, angle: number): void;
/** Shift snaps to this step (tldraw, Excalidraw and FigJam all use 15°). */
export declare const SHIFT_STEP = 15;
/** On touch the angle sticks to a right angle when this close to it. */
export declare const TOUCH_STICK = 4;
export declare const ROTATE_CURSOR: string;
/** Normalise an angle in degrees to (-180, 180]. */
export declare function normalizeAngle(deg: number): number;
export interface RotationSnap {
    /** Shift held: snap to multiples of 15°. */
    shift?: boolean;
    /** Coarse pointer (touch): stick to the nearest right angle within 4°. */
    coarse?: boolean;
}
/** The angle a rotate gesture's pointer asks for, before any snap (see rotationFromPointer). */
export declare function pointerAngle(startAngle: number, centre: XY, grab: XY, p: XY): number;
/**
 * The note's absolute angle for a pointer position during a rotate gesture.
 *
 * @param startAngle - the note's angle when the gesture began (degrees)
 * @param centre     - the note's centre, in the same space as `grab` and `p`
 * @param grab       - the pointer where the gesture began
 * @param p          - the pointer now
 */
export declare function rotationFromPointer(startAngle: number, centre: XY, grab: XY, p: XY, snap?: RotationSnap): number;
/** Apply the snap rules to a raw angle, and normalise it. */
export declare function snapAngle(raw: number, snap?: RotationSnap): number;
/**
 * Where the knob goes, in overlay units: outside the top-right corner, offset
 * along the note's own top edge and its outward normal, so it turns with the note.
 *
 * @param points - svg.select's eight handle points (lt, t, rt, r, rb, b, lb, l)
 * @param scale  - screen px per overlay unit
 * @param side   - "right" (the default) for the top-right corner, "left" for the
 *                 top-left one (where the right corner is covered)
 */
export declare function rotateKnobPosition(points: Pt[], scale: number, offset?: number, side?: KnobSide): Pt | null;
/** Which top corner of the note the knob sits outside. */
export type KnobSide = "right" | "left";
/**
 * The corner for the knob: the top-right one unless something covers it there
 * (or it is off screen) and the top-left one is clear. `clearAt(side)` says how
 * many of the knob's sample points are clear on that side, out of `of`; when
 * neither side is wholly clear, the side with more clear points wins, the right
 * one on a tie.
 */
export declare function chooseKnobSide(clearAt: (side: KnobSide) => number, of: number): KnobSide;
/**
 * How many of the points (client px) show the slate itself, not something laid
 * over it: inside the window, and the topmost element there is inside `canvas`
 * (the slate's own drawing). A host panel over the canvas, the bird's-eye view, or
 * the canvas clipped under a panel beside it, makes a point not clear.
 */
export declare function clearPoints(points: XY[], canvas: Element | null | undefined): number;
export interface KnobMetrics {
    visible: boolean;
    size: number;
    hit: number;
    offset: number;
}
/**
 * How big the knob is for a note whose shorter side is `shortSidePx` on screen: none
 * under 24px (the knob would be bigger than the note), the small knob under 48px,
 * otherwise the full 28px knob. With a finger (`coarse`) the knob keeps its full
 * size and 44px target until it goes, so it stays easy to hit.
 */
export declare function knobMetrics(shortSidePx: number, coarse?: boolean): KnobMetrics;
/** The shorter side of the box, in screen px, from svg.select's handle points. */
export declare function shortSidePx(points: Pt[], scale: number): number;
/**
 * svg.select `createRot`: a transparent 44px hit target (a rect, so the group still
 * holds exactly one circle), the 28px white knob and a circular-arrow icon. Styles
 * are inline because the host may load the JS without slateboxjs.css.
 */
export declare function createRotateKnob(group: any): void;
/**
 * svg.select `updateRot` (called with `this` = the select handler): place and size
 * the knob for the current geometry and zoom. The plugin's own rotation point
 * (20 units above top-centre) is ignored.
 */
export declare function updateRotateKnob(this: any, group: any, _rotPoint: Pt, points: Pt[]): void;
/**
 * Place and size a knob (from createRotateKnob) for a box's eight handle points
 * (lt, t, rt, r, rb, b, lb, l, in the group's own units) at `s` screen px per unit.
 * Used for one note (svg.select) and for a multi-note selection (Slate).
 */
export declare function layoutRotateKnob(group: any, points: Pt[], s: number): void;
/** Client coordinates of a mouse or touch event (touch end uses changedTouches). */
export declare function clientPoint(ev: any): XY | null;
