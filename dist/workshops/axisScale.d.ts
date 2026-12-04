export type AxisScale = 'linear' | 'log';
export type AxisUnit = 'year' | 'month' | 'day' | 'number' | 'percent';
export type AxisFormat = 'percent' | 'count' | 'money' | 'plain';
/** The fields of an axis that its numbers need (Workshop.axis carries these and more). */
export interface AxisNumbers {
    scale: AxisScale;
    min: number;
    max: number;
    unit: AxisUnit;
    format?: AxisFormat;
    currency?: string;
}
/** Where `value` sits along the axis, 0 (its min) to 1 (its max); outside 0..1 when the value is off the axis. */
export declare function axisFraction(axis: AxisNumbers, value: number): number;
/** The value at fraction `f` of the axis (clamped to its ends). */
export declare function axisValueAt(axis: AxisNumbers, f: number): number;
/**
 * `value` snapped to the axis's step and kept on the axis. A linear axis snaps to whole steps from its min; a log axis
 * to `step` significant digits' worth (step 0.1 keeps 1.5e9 but turns 1.537e9 into 1.5e9: two significant figures),
 * because a fixed step means nothing across six decades.
 */
export declare function axisSnapValue(axis: AxisNumbers, value: number, step?: number): number;
/** A value as the axis writes it: "2012", "Feb 2019", "2021-03-04", "15.3%", "175 billion", "$40,000". */
export declare function axisValueText(axis: AxisNumbers, value: number): string;
/** How far apart two values are, in the axis's own sense: decades on a log axis, units otherwise. */
export declare function axisDistance(axis: Pick<AxisNumbers, 'scale'>, a: number, b: number): number;
