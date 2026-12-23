import type { SolidWriter } from "../types";
/**
 * 3MF, millimeters: each part an object and a build item of its own, each with its own color group. Under one parent
 * object OrcaSlicer drops the parts' colors, and it knows a color group by the letters "m:colorgroup".
 */
export declare const write3mf: SolidWriter;
