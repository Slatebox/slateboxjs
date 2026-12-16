import type { BoardLayerState, PartPlace, Workshop, WorkshopBoardKit, WorkshopBoardLayout, WorkshopEdit } from '../workshops/model';
import { type LayerShape } from '../workshops/boardLayer';
import type { QuizCloseness } from '../workshops/quiz';
import { markerPath } from './readouts';
export { markerPath };
/** The colors an axis board's layer draws in. */
export interface AxisInk {
    ink: string;
    week: string;
    bar: string;
    faint: string;
    halo: string;
    bin: string;
    shift: string;
    close: Record<QuizCloseness, string>;
}
/**
 * The layer's colors for one board. A board on a designed slate (appearance.palette: a course era's navy, aubergine or
 * paper) draws its line, ticks, words, truth and spread from that palette, against the column fill the palette gives
 * (boardPalette): its notes already follow it, and the host never sets the board's custom properties on a slate with
 * its own background, so the defaults' dark green ink would vanish on a dark era. Words keep 4.5:1, marks 3:1.
 * Elsewhere, the board's custom properties (the app's dark canvas sets them), with the light defaults.
 */
export declare function axisInk(board: Pick<Workshop, 'appearance'>): AxisInk;
export interface AxisGeometry {
    parts: PartPlace[];
    width: number;
    height: number;
    lineY: number;
    pad: number;
    bands: {
        id: string;
        top: number;
        height: number;
    }[];
    histTop: number | null;
    trayTop: number;
    /** A size at the scale the board is drawn at (LESSON_TYPE in learn mode, else as given), and its name row's height. */
    r: (size: number) => number;
    nameH: number;
}
/** The least a marker is across and tall on screen at a zoom of one: a finger's (44px). */
export declare const MARKER_HIT = 44;
/**
 * A placed value's marker: a rounded card with a small caret on its foot pointing down (owner, 2026-12-16, after the
 * 2026-12-05 triangles), the caret's point on the value, its name and value inside the card (markerPath). Its size is
 * still worked out as the triangle's was, so its box, its hit area and its point are where they were. Every single-value chip of a board is drawn the same
 * size, from its longest name and the longest value the line can show, so a marker never changes shape while it is
 * dragged. Null when a name would not fit one (a timeline's moments): those chips stay cards on stems. Its note's box
 * is the hit area (at least MARKER_HIT each way), see-through outside the card and caret (partNotes, hitBox).
 */
export declare function axisMarker(board: Workshop, layout?: WorkshopBoardLayout): {
    width: number;
    height: number;
    font: number;
    tri?: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
} | null;
/** Where every note of an axis board goes, in board coordinates. */
export declare function axisLayout(board: Workshop, layout?: WorkshopBoardLayout): AxisGeometry;
/**
 * The native drag of an axis chip (wired from native.ts through the kit's chooser, as a plan's grips are): the board a
 * pointer position means. The chip's middle (the pointer less where it was grabbed, plus half the chip) is the value,
 * through the line's scale and snapped; the row is the nearest band; well below the line, the tray.
 */
export declare function axisDragBehavior(board: Workshop, cardId: string, grab: {
    x: number;
    y: number;
}, layout?: WorkshopBoardLayout): ((point: {
    x: number;
    y: number;
}) => Workshop) | null;
/** The edits between two axis boards: place_card or set_value for each chip that moved, then whatever else changed. */
export declare function axisEditsBetween(before: Workshop, after: Workshop): WorkshopEdit[];
/** The layer: the line, ticks and words at its ends, anchors, stems, the class's spread, a shift arrow and the truth. */
export declare function paintAxis(board: Workshop, state: Pick<BoardLayerState, 'layout' | 'release' | 'earlier' | 'answering'> & Partial<BoardLayerState>): LayerShape[];
/**
 * Where the spread's labels (you, class median, truth) sit along one row: each centred on its mark where it can be,
 * else pushed along just far enough that no two cover each other, all within the board (a 4-unit margin). Widths are
 * a bold face's (0.62 of the size a letter), generous so the row holds in any face the host draws.
 */
export declare function axisSpreadLabels(labels: {
    x: number;
    text: string;
}[], size: number, width: number): {
    i: number;
    at: number;
    left: number;
    right: number;
}[];
export declare const axisKit: WorkshopBoardKit;
