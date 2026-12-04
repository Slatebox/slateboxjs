import type { BoardLayerState, PartPlace, Workshop, WorkshopBoardKit, WorkshopBoardLayout, WorkshopEdit } from '../workshops/model';
import { type LayerShape } from '../workshops/boardLayer';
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
}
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
export declare const axisKit: WorkshopBoardKit;
