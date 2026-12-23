/**
 * Light, shade and color, in one place: another look (a stage for presenting) is another set of these numbers. The rule
 * all of them keep: a face that looks straight up and is not in a shadow has exactly the color the note has in 2D.
 */
import type { V3 } from "./camera";
export interface Look {
    /** Towards the light. */
    key: V3;
    /** How light a wall is that looks away from the light, and one that looks at it (1 = the note's own color). */
    wall: [number, number];
    /** A wall's shade at its foot, against its top. */
    foot: number;
    /** The floor of a pocket. */
    pocket: number;
    /** How strong the light's shadow is on a note and on the floor, and its color. */
    shadow: number;
    floorShadow: number;
    shade: V3;
    /** The dark hem where a part stands on something. */
    hem: number;
    /** The edge that catches the light, and the edge that turns from it. */
    rim: [number, number];
    /** Laid over the slate's background as the light comes up. */
    backdrop: string;
}
/** Looks by name, for a slate with a light and with a dark background. */
export declare const LOOKS: Record<string, {
    light: Look;
    dark: Look;
}>;
export declare const lookOf: (name: string | undefined, dark: boolean) => Look;
export type Rgb = [number, number, number];
/** Any CSS color as 0 to 1; one that cannot be read is `otherwise`. */
export declare function cssColor(color: string, otherwise?: [number, number, number, number]): [number, number, number, number];
export declare const toLinear: (v: number) => number;
/** How light a color looks, 0 to 1. */
export declare const lightness: ([r, g, b]: ArrayLike<number> & Iterable<number>) => number;
