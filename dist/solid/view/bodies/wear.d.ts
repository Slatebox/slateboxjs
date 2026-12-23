import type { Kit } from "../solid-stage";
import type { NoteLook } from "../notes";
import type { Pictures } from "../fills";
type Pen = CanvasRenderingContext2D;
export declare const dashOf: (o: Record<string, any>) => number[] | null;
/** Its effect, as it is stored (operations/keys/node.ts). */
export declare const effectOf: (o: Record<string, any>) => string | null;
/**
 * A custom outline's border is as wide on the screen at any zoom (Node: non-scaling-stroke), every other one grows with
 * its note. `px`: pixels to a unit in the flat picture.
 */
export declare const screenWide: ({ options: o, border }: NoteLook) => boolean;
export declare const drawnAt: (note: NoteLook, px: number) => NoteLook;
interface Shade {
    dx: number;
    dy: number;
    blur: number;
    color: string;
}
/** The shadows and the glow a note has on the canvas, the widest at the back. blur: the spread of the light, as SVG has it. */
export declare function shadesOf(o: Record<string, any>): Shade[];
/** How far past its box a note is painted. */
export declare const spillOf: (note: NoteLook) => number;
/** The whole note but for its words, its top left at 0, 0. */
export declare function paintWhole(pen: Pen, note: NoteLook, pictures: Pictures, kit: Pick<Kit, "paintFlat">): void;
/** The light round a note that is a lamp. */
export declare const haloOf: (note: NoteLook) => number;
export declare function paintHalo(pen: Pen, note: NoteLook, pictures: Pictures, kit: Pick<Kit, "paintFlat">, color: string): void;
export {};
