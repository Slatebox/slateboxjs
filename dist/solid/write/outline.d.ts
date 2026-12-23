import type { SolidLayer, SolidModel } from "../types";
/**
 * Where everything moves when the layers are `spread` (0 to 1) apart: by note id and by solid id. A line's two ends move
 * with the notes at them.
 */
export declare function layerShifts(layers: SolidLayer[], spread: number): Map<string, [number, number, number]>;
/** The slate in plain words, layer by layer from the bottom up: for people and agents who can't see the picture. */
export declare function outlineSolids(model: SolidModel): string;
