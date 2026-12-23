import type { CheckOptions, CheckResult, SolidModel } from "./types";
/** In a flat file, how far a short line may be from the curve it stands for, in mm. */
export declare const CURVE_MM = 0.01;
/** Why no flat file is made. */
export declare const noFlat: (name: string) => string;
/** The real size, each part, and everything that stops or changes a file made for this purpose or in this format. */
export declare function checkSolids(model: SolidModel, options: CheckOptions): CheckResult;
