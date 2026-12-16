import { type Workshop, type WorkshopBoardLayout, type WorkshopPalette } from './model';
import type { NodeJSON } from '../core/Serialization';
import type { WorldPoint } from '../core/DragPolicy';
import type { WorkshopBoardKit } from './native';
/** A place a card may go (open) or may not (with the rules' reason), in board coordinates. */
export interface DropTarget {
    /** The part it marks (column-<lane>, card-<id>, a band of a line, a cell): data-cue-target, for tests and assistive tools. */
    name: string;
    x: number;
    y: number;
    width: number;
    height: number;
    open: boolean;
    /** Why the rules refuse it (shown when the pointer is over it, and kept as data-cue-reason). */
    reason?: string;
    /** An axis's line through the place: lit along its length as well. */
    line?: {
        x1: number;
        x2: number;
        y: number;
    };
    /** A card that may hold the one in hand (a tree's node): ringed, not filled. */
    ring?: boolean;
}
/** What the cues show now. */
export interface DropCueState {
    origin: {
        x: number;
        y: number;
    };
    targets: DropTarget[];
    /** The place under the pointer or the keyboard's choice: lit more strongly, or (refused) with its reason beside it. */
    over?: string | null;
    /** A refusal under the pointer that is not one of the targets (a kit's own sentence). */
    refusal?: {
        text: string;
        x: number;
        y: number;
    } | null;
    /** Where the card would land: its box in board coordinates, and its outline (a marker's card and caret) when it is not a box. */
    ghost?: {
        x: number;
        y: number;
        width: number;
        height: number;
        path?: string;
        text?: string;
    } | null;
    /** The board's palette (a course era's), for colors that read on its columns. */
    palette?: WorkshopPalette;
    /** Draw above this element (the last lane column), under every other note. */
    above?: Element | null;
    /** The card in hand when it is not moving (picked by a tap or the keyboard): ringed, so it is plain which card goes. */
    picked?: {
        x: number;
        y: number;
        width: number;
        height: number;
        path?: string;
    } | null;
    /** Zoomed out (a phone), lines and words grow by this so they still read on screen (chromeScaleAt; 1 at 75% and up). */
    scale?: number;
}
/** The cue colors for a board: its palette's accent on its columns, else the slate's own accept and refuse colors. */
export declare function cueInk(palette?: WorkshopPalette): {
    open: string;
    refuse: string;
    dim: string;
    halo: string;
};
/** Move an outline (absolute M, L, H, V, Q, C and Z, as notes' outlines are written) by dx, dy. */
export declare function shiftPath(d: string, dx: number, dy: number): string;
/** The two groups the cues are drawn in (under the notes, and above them for words), and how to draw or clear them. */
export declare function createDropCues(slate: any): {
    clear: () => void;
    draw(state: DropCueState): void;
    destroy(): void;
};
/** What a drop's judgement says of the card in hand (native.ts's Outcome, as far as the cues read it). */
type CueOutcome = {
    kind: 'outside' | 'home';
} | {
    kind: 'refused';
    laneId: string;
    reason: string;
} | {
    kind: 'candidate';
    laneId: string;
    next: Workshop;
};
/** What an attached board lends its cues: its slate, kit and origin, and its notes as drawn (attachWorkshop's own). */
export interface CardCuesHost {
    slate: any;
    kit?: WorkshopBoardKit;
    origin: {
        x: number;
        y: number;
    };
    owned: Map<string, any>;
    drawn: Map<string, Record<string, any>>;
    noteId(name: string): string;
    notesOf(model: Workshop): NodeJSON[];
}
/** The card in hand now, and how: held by a drag, staged from the keys, or picked (with a mouse aiming it). */
export interface CardCuesNow {
    board: Workshop;
    layout: WorkshopBoardLayout;
    cardId: string;
    held: {
        outcome: CueOutcome;
    } | null;
    staged: {
        laneId: string | null;
        next: Workshop;
    } | null;
    armed: {
        cardId: string;
    } | null;
    aim: {
        outcome: CueOutcome;
    } | null;
    /** Where the pointer is (a drag's, or a mouse aiming a picked card), in world units. */
    point: WorldPoint | null;
    zoom: number;
}
/**
 * A board's drop cues: the places a card may go and may not (the kit's, else its lanes'), the one under a point, and
 * their drawing for the card in hand now. Only needed once a card is picked, so it rides in this chunk with the drawing.
 */
export declare function createCardCues(host: CardCuesHost): {
    targets: (cardId: string, board: Workshop, layout: WorkshopBoardLayout) => DropTarget[];
    at: (list: DropTarget[], point: WorldPoint) => DropTarget | null;
    paint: (now: CardCuesNow) => void;
    clear: () => void;
    destroy: () => void;
};
export {};
