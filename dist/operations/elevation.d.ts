/**
 * elevation.ts: a note's elevation and its shadows. infographic.ts re-exports them; they live here so what draws a talk in
 * 3D (src/solid/view/bodies/wear.ts) holds these few values and not the whole infographic contract.
 */
/** Elevation presets: e0 is flat; e1 to e4 are two-layer feDropShadow filters, softer and wider as they rise. */
export declare const ELEVATIONS: readonly ["e0", "e1", "e2", "e3", "e4"];
export type Elevation = (typeof ELEVATIONS)[number];
/**
 * The two shadow layers of each preset, in canvas units at zoom 1. Fixed here so the canvas, the
 * portable export, the design-tools flattening and the PPTX writer draw the same shadow.
 * Layer: dx, dy, blur (feDropShadow stdDeviation), opacity of the shadow colour.
 */
export declare const ELEVATION_LAYERS: Readonly<Record<Elevation, ReadonlyArray<{
    dx: number;
    dy: number;
    blur: number;
    opacity: number;
}>>>;
