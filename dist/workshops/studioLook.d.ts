import type { NodeJSON } from '../core/Serialization';
import type { HeaderBox } from './laneHeader';
import type { PartPlace } from './native';
import type { Workshop, WorkshopLanePlace, WorkshopNoteStyle } from './model';
/** What the look uses of the model: roundedBox (model.ts), fitName (laneHeader.ts), cardEdge (core/CardLook.ts). */
export interface StudioTools {
    box(width: number, height: number, radius: number): string;
    fitName(text: string, size: number, width: number, height: number): {
        text: string;
        fontSize: number;
    };
    cardEdge(fill: string): string | undefined;
}
/** How tall a column's heading is, and where the strip its controls stand in starts, from the heading's top. */
export declare const STUDIO_BAR = 56;
/** Under the counter, so the strip (HEADER_TARGET, 44) ends as far above the first card (LANE_TOP) as it always did. */
export declare const STUDIO_STRIP = 48;
/** How far a heading's words stand in from its left end, beyond the 5 every left-set note keeps. */
export declare const STUDIO_NAME_INSET = 8;
/**
 * A board of columns' header: the heading is as wide as the column's cards, and its counter stands in it, on the right,
 * level with the name. The strip a finger needs for the controls starts under the name and the counter, over the heading's
 * blank foot, so the room kept for the controls shows as a small gap and nothing moves when they come. The color button,
 * whose slot the heading fills, stands in that strip (ruleControls.ts).
 */
export declare function laneHeaderStudio(x: number, y: number, counterWidth: number, noteWidth?: number, counterHeight?: number): {
    label: HeaderBox;
    value: HeaderBox;
    strip: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
};
/**
 * A card's paper: its column's own, much nearer white, with a thin edge that stands 3:1 off the column (cardEdge), and so off
 * the paper too, so one sees at a glance what can be picked up. A column with no plain color gives white paper, its edge gray.
 */
export declare function studioPaper(column: unknown, { cardEdge }: Pick<StudioTools, 'cardEdge'>): {
    fill: string;
    edge: string;
};
/**
 * A board whose cards wait in a tray (a poll, a scale, a prediction, a flow to put together): the tray lies under the
 * columns as one row over their full width, its heading at its left, so every card has a short way up. Not for a ranking,
 * for fewer than three columns beside the tray, or where the columns still wrap without it (a phone): there the tray stays a column.
 * On a phone (`perRow` 1) a map's steps lie one under the other instead, its pieces under them.
 * `least`: how many cards each column has room for, by its place on the board. `held`: how many it had when the card now in
 * the hand was picked up, so the tray stays where it is until that card is let go.
 */
export declare function layUnder(board: Workshop, places: WorkshopLanePlace[], least: (index: number) => number, held?: number[], perRow?: number): void;
/** A board of columns' notes (or a map's: studioMap) put in the studio look: its headings (`bars`: they hold their counts) and its plain cards. */
export declare function studioColumns(nodes: NodeJSON[], board: Workshop, places: WorkshopLanePlace[], style: WorkshopNoteStyle, size: number, bars: boolean, tools: StudioTools): void;
/**
 * A kit's notes (`nodes`, one per part) put in the studio look: a heading reaches the end of its column (its words still
 * stop before its color button's slot, where that button stands over the heading's blank end), all the headings of a board
 * in the one size its longest name fits at, a count under its heading's first letter, and a plain card in the paper of the
 * column it lies in.
 */
export declare function studioNotes(nodes: NodeJSON[], parts: PartPlace[], board: Workshop, style: WorkshopNoteStyle, tools: StudioTools): void;
/**
 * A plan's bars too short for their names (`parts`, a card's bar each): the name leaves the bar and stands beside it, past
 * the bar's end, or before its start where the plan (`width`) ends too soon. Each such bar's words by its part's name, and
 * how far they reach past the bar's end (`past`), where the plan's other words begin.
 */
export declare function shortBars(parts: PartPlace[], width: number): Map<string, {
    t: 'text';
    x: number;
    y: number;
    text: string;
    size: number;
    anchor: 'start' | 'end';
    past: number;
}>;
