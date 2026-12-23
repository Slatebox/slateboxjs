/**
 * elevation.ts: a note's elevation and its shadows. infographic.ts re-exports them; they live here so what draws a talk in
 * 3D (src/solid/view/bodies/wear.ts) holds these few values and not the whole infographic contract.
 */

/** Elevation presets: e0 is flat; e1 to e4 are two-layer feDropShadow filters, softer and wider as they rise. */
export const ELEVATIONS = ["e0", "e1", "e2", "e3", "e4"] as const;
export type Elevation = (typeof ELEVATIONS)[number];

/**
 * The two shadow layers of each preset, in canvas units at zoom 1. Fixed here so the canvas, the
 * portable export, the design-tools flattening and the PPTX writer draw the same shadow.
 * Layer: dx, dy, blur (feDropShadow stdDeviation), opacity of the shadow colour.
 */
export const ELEVATION_LAYERS: Readonly<Record<Elevation, ReadonlyArray<{ dx: number; dy: number; blur: number; opacity: number }>>> = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }],
});
