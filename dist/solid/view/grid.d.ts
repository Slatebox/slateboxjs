import type { SolidModel, StoredSlate } from "../types";
import { type CameraState, type Screen, type V3 } from "./camera";
import { type Rgb } from "./look";
/** How much there is of something at places along a way, in order; between two of them it goes evenly. */
export type Along = Array<[at: number, share: number]>;
/** The least of 1, 2, 5, 10, 20, 50 … that is no less than this. */
export declare function roundStep(least: number): number;
export declare const contrast: (a: ArrayLike<number>, b: ArrayLike<number>) => number;
/** How strong this ink is to be on this ground to stand out so much. */
export declare function strength(ink: Rgb, ground: Rgb, wanted: number): number;
export declare class Grid {
    private readonly phone;
    private readonly software;
    private readonly corners;
    private readonly space;
    private readonly held;
    readonly canvas: HTMLCanvasElement;
    private readonly pen;
    private wanted;
    private shown;
    /** The box of all that is drawn, asked for again once something has moved. */
    private box;
    private stale;
    /** Where the floor ends on each side, on its way to a line of the grid: x from and to, y from and to. */
    private sides;
    /** The step, the one before it, and how much of the new one there is. */
    private step;
    private before;
    private share;
    private readonly numbers;
    private readonly sign;
    private ink;
    private strong;
    /** The note whose height is read, and which of `sides` is at it (-1: none), and whether it has got there. */
    private note;
    private wall;
    private there; /** How much of the numbers there is: none while they are not true. */
    private read;
    private last;
    /** `software`: there is no graphics chip. Then lines are drawn in memory, twice as fast as by what stands in for one, and in as few frames as can be. */
    constructor(phone: boolean, software: boolean, on: boolean, corners: () => V3[], space: () => SolidModel["space"], held?: () => {
        id: string;
        corners: V3[];
    } | null);
    show(on: boolean): void;
    /** Something has moved. */
    moved(): void;
    /** Dark ink on a light slate, light ink on a dark one, and as much of it as that color takes. `under`: the slate's own color. */
    dress(slate: StoredSlate, under: string): void;
    /** One frame. → whether it is still on its way */
    draw(s: CameraState, screen: Screen, ratio: number, ms: number, calm: boolean): boolean;
    /** How many slate units one of the slate's own units is, and what a number of them is called. */
    private unit;
    private steps;
    /** Which sides are the far ones, as places in `sides`, and how much of each wall there is to see: none of one that is looked along. */
    private far;
    /** The floor goes out to the first line past everything, and the numbers and the sign to the corner that suits this side. */
    private settle;
    private corner;
    private low;
    /** From the slate to the screen. */
    private eye;
    private paint;
}
