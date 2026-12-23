import type { Workshop } from './model';
import type { BoardLayer, BoardLayerState } from './native';
/**
 * A moment of motion on a shape, played once per `key` on a layer (a redraw draws it still): `drop` falls in with an
 * elastic bounce (a true spot landing), `pulse` swells once (an estimate's truth marker, a shift arrow), `draw` traces a
 * line from its start (a drift line). With less motion asked for, nothing moves.
 */
export interface LayerAnim {
    kind: 'drop' | 'pulse' | 'draw';
    key: string;
    delay?: number;
}
export type LayerShape = {
    t: 'line';
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color: string;
    width?: number;
    dash?: string;
    role?: string;
    anim?: LayerAnim;
}
/** A box; `role` names it in the document (data-board-layer), and a `grip-` role is drawn above the notes, on its bar. */
 | {
    t: 'rect';
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    rx?: number;
    opacity?: number;
    role?: string;
    anim?: LayerAnim;
}
/**
 * A path; `arrow` puts an arrowhead at its end. `unlink` makes a 24px stroke under it, a button that removes
 * that link: a click, Enter or Space removes it; a tap first selects it, and a second tap removes it (`armed`:
 * what it says while it waits for that tap). `pick` makes the same stroke a button that selects it (a map's path).
 */
 | {
    t: 'path';
    d: string;
    color: string;
    width?: number;
    hit?: number;
    fill?: string;
    dash?: string;
    role?: string;
    /** How strong the line is (stroke-opacity; a fill keeps its own). */
    strokeOpacity?: number;
    anim?: LayerAnim;
    /** The arrowhead; `note` is where the words a tapped link says end, if not just before the head. */
    arrow?: {
        x: number;
        y: number;
        angle: number;
        note?: {
            x: number;
            y: number;
        };
    };
    unlink?: {
        cardId: string;
        waitsOn: string;
        label: string;
        armed?: string;
    };
    pick?: {
        key: string;
        label: string;
    };
}
/** Words; `lines` sets `text` on several lines (each line a tspan, `lineHeight` apart), whose words together are `text`. */
 | {
    t: 'text';
    x: number;
    y: number;
    text: string;
    color: string;
    size?: number;
    anchor?: 'start' | 'middle' | 'end';
    bold?: boolean;
    role?: string;
    lines?: string[];
    lineHeight?: number;
    /** A face of its own (a CSS font-family, custom properties allowed); left out, the board's. */
    font?: string;
    /** A ring of `halo` (the canvas's colour) behind the words, so a line or an arrow under them never cuts a letter. */
    halo?: string;
};
/** Colours of the layer, as CSS custom properties with the board's own colours behind them. */
export declare const layerInk: {
    ink: string;
    faint: string;
    week: string;
    accept: string;
    refuse: string;
    bar: string;
    track: string;
    launch: string;
    /** Words set on the canvas itself (a plan's header and dates), not on a lane's pale fill: they follow the slate's background. */
    canvasInk: string;
    /** A phone's plan rows lie on the canvas: their grid, week lines and tracks follow the slate's background too. */
    canvasFaint: string;
    canvasWeek: string;
    canvasTrack: string;
    /** The canvas's own colour, for a halo behind words. */
    halo: string;
};
/** A link selected by a tap, waiting for a second tap to be removed. */
export interface LinkSelection {
    armed: string | null;
    arm(key: string | null): void;
}
/**
 * Make `button` a button: a click, Enter or Space is `act` (`touch`: by a finger or a pen). `name` is what a press on it
 * does and to what: drawn again during a press, it is still the button pressed (Slate.ts, followPress).
 */
export declare function asButton(button: Element, name: string, act: (touch?: boolean) => void): void;
/** Draw `shapes` into `group`, replacing what was there. */
export declare function renderLayerShapes(group: SVGGElement, shapes: LayerShape[], onUnlink?: (cardId: string, waitsOn: string) => void, links?: LinkSelection, onPick?: (key: string) => void): void;
/**
 * The layer for one attached board. `paint` says what to draw for the board on show; the
 * committed board is passed too, for what a preview is compared against.
 */
export declare function createBoardLayer(slate: any, paint: (shown: Workshop, state: BoardLayerState, committed: Workshop) => LayerShape[], options?: {
    exportNever?: boolean;
}): BoardLayer;
