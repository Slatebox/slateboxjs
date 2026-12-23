/**
 * Many small pictures (words, gradients, photos) on one sheet, so that a thousand notes are drawn in one go. Each is
 * drawn at about the size it has on screen: when someone comes nearer, only what is in view is drawn again, larger.
 */
export interface Picture {
    key: string;
    /** Changes when the picture does. */
    mark: string;
    /** Its size in slate units. */
    w: number;
    h: number;
    /** Pixels to a unit it would like. */
    scale: number;
    /** Draws it with 0, 0 at its top left, in slate units. */
    paint(pen: CanvasRenderingContext2D): void;
}
export interface Slot {
    x: number;
    y: number;
    w: number;
    h: number;
    scale: number;
    mark: string; /** Placed, and still to be drawn. */
    bare?: boolean;
}
/** Places rectangles in rows of about their own height. */
export declare class Shelves {
    readonly size: number;
    private rows;
    private end;
    constructor(size: number);
    /** How far down the rows go. */
    get tall(): number;
    clear(): void;
    place(w: number, h: number): {
        x: number;
        y: number;
    } | null;
}
/** Steps of about 1.4 times: pictures are drawn again once a step, not at every turn of a wheel. */
export declare const step: (scale: number) => number;
export declare class Atlas {
    readonly size: number;
    private readonly largest;
    readonly canvas: HTMLCanvasElement;
    readonly slots: Map<string, Slot>;
    private readonly shelves;
    private readonly pen;
    private late?;
    /** How much smaller than asked everything was drawn to fit. */
    share: number;
    constructor(size: number, largest: number);
    /** Whether update() ran out of time with pictures still to draw: the same call again goes on from there. */
    more: boolean;
    /** Draws what is new, changed, or shown much larger than it was drawn, until `late` says stop. → whether anything was drawn */
    update(pictures: Picture[], late?: () => boolean): boolean;
    private scaleOf;
    /** Everything from the start, a little smaller each time until it fits. */
    private again;
    private reserve;
    /** Where a slot is, as shares of the sheet. */
    uv: ({ x, y, w, h }: Pick<Slot, "x" | "y" | "w" | "h">) => number[];
    /** The height that holds all rows, twice as much at a time. */
    private wants;
    /** The whole sheet goes to the graphics card when a word on it changes, so it is no taller than it has to be: a sheet of words for 200 notes is an eighth of one that is full. */
    private grow;
    private paint;
}
