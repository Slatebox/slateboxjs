/**
 * drillNav.ts - going into and out of a slate that a note opens (nested slates, Living architecture's
 * levels). Loaded the first time a slate asks for it: a page that only draws slates never fetches it.
 *
 * Two parts:
 *  - the stack: a note that opens another slate is drawn as the top card of a small pile (1-3 cards
 *    showing behind it) in place of the round link badge, so a note you can go into looks like one;
 *  - the drill: the camera frames for the zoom between a note and the slate it opens. Going in, the
 *    parent's camera dives until the note covers the view (`dive`); the child then starts with its
 *    contents shrunk into the box the note had on screen and grows to its own view (`enter`). Going out
 *    is the same in reverse: the child's contents shrink back into the note's box (`exit`), and the
 *    parent starts covered by the note and pulls back to where it was (`return`). Reduced motion: no
 *    zoom, the view is set at once.
 */
import { type CameraArc, type CameraBox, type CameraState, type CameraViewport } from "./Camera";
/** Offset of each card in the pile (px, right and down). */
export declare const STACK_STEP = 4;
/** The cards' opacities, nearest first. */
export declare const STACK_OPACITY: number[];
/** The cards of a pile `depth` deep (1-3) behind a `w` x `h` note, nearest first, in note pixels. */
export declare function linkStackRects(w: number, h: number, depth: number): Array<CameraBox & {
    opacity: number;
}>;
export interface StackLook {
    width?: number;
    height?: number;
    shape?: string;
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
}
/**
 * Draw the pile inside `group` (an SVG.js group: the note's link group, which already carries the link's
 * role, name, keyboard and pointer handlers) and send the group behind the note's own drawing.
 */
export declare function drawLinkStack(group: any, o: StackLook, depth: number): void;
export type DrillKind = "dive" | "enter" | "exit" | "return";
export interface DrillInput {
    /**
     * dive: the parent leaves toward the note that opens the child (`box`: the note, canvas units).
     * enter: the child arrives (`box`: its contents, canvas units; `screen`: where the note was, viewport px).
     * exit: the child leaves (`box`: its contents; `screen`: where to shrink them to, viewport px).
     * return: the parent arrives back (`box`: the note the child was opened from, canvas units).
     */
    kind: DrillKind;
    box: CameraBox;
    screen?: CameraBox | null;
    /** The camera at rest: where the slate is now (dive, exit) or where it ends (enter, return). */
    rest: CameraState;
    view: CameraViewport;
    reduced?: boolean;
    /** Milliseconds; default DRILL_MS. */
    duration?: number;
}
export interface DrillPlan {
    from: CameraState;
    to: CameraState;
    arc: CameraArc;
    duration: number;
}
/** A drill's length: short, it is a step, not a tour. */
export declare const DRILL_MS = 420;
/** The camera that shows `content` (canvas units) whole inside `screen` (viewport px). */
export declare function cameraIntoBox(content: CameraBox, screen: CameraBox, view: CameraViewport): CameraState;
/** Where `box` (canvas units) shows on screen (viewport px) under `cam` (no roll). */
export declare function screenBoxOf(box: CameraBox, cam: CameraState, view: CameraViewport): CameraBox;
/** The middle third of the view: where a child shrinks to when the note's place is not known. */
export declare function middleOf(view: CameraViewport): CameraBox;
/** The frames of one drill step (see DrillInput). Reduced motion: a cut, at rest. */
export declare function drillPlan(input: DrillInput): DrillPlan;
