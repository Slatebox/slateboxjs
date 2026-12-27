import type { GradientStop } from "./infographic";
/**
 * A linear gradient's line across the unit box for an angle (degrees clockwise from left to
 * right), long enough that the first and last stop reach the box's corners, as CSS draws it.
 */
export declare function linearGradientLine(angle?: number): {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
};
/**
 * A note's fill as text, taken apart: one color, or a first slate's several with dashes between them ("90-#fff-#000:20-red").
 * Before those may stand the angle Slatebox 1 drew them at, counterclockwise from left to right; `angle` is it clockwise, as
 * a note gradient has it. A color may say its place in percent; the others lie evenly between those that do. (Only a short
 * text is read as several colors: of a longer one the first is given.)
 */
export declare function olderFill(fill: string): {
    angle: number;
    stops: GradientStop[];
};
/** The one color a small stand-in for a note is filled with (the overview map, a plug's ghost): the first of its fill's. */
export declare const firstColor: (fill: unknown) => string | undefined;
