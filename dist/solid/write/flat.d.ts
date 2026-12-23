import type { Issue, Loop, P, Region, Solid, SolidModel, StopCode, WarnCode } from "../types";
export declare const stop: (code: StopCode, solids: Solid[], message: string) => never;
export declare const warn: (code: WarnCode, solids: Solid[], message: string, mm?: number) => Issue;
/** "Arm", "Arm and Leg", "Arm, Leg and 3 more" */
export declare function named(solids: Solid[]): string;
/** An edge, a height or a hole too short to write. units: how long it is on the slate. Only one that shows there, or in the part's own size, is short for the real size's sake. */
export declare const tooShort: (solids: Solid[], units: number) => never;
/** How far across a loop is on the slate. */
export declare const across: (loop: Loop) => number;
/** What every fabrication file needs before it is begun. → mm in a slate unit */
export declare function readyToMake(model: SolidModel): number;
/** The first two solids that overlap, or nothing. */
export declare const firstOverlap: (model: SolidModel, plan?: boolean) => [Solid, Solid] | undefined;
export declare const overlapping: (a: Solid, b: Solid) => string;
export interface FlatPart {
    solid: Solid;
    /** The outline and what goes through it. */
    outline: Region[];
    /** Areas that are cut only part of the way, by depth in mm, shallowest first. */
    pockets: Array<{
        mm: number;
        regions: Region[];
    }>;
}
export interface FlatDrawing {
    parts: FlatPart[];
    /** mm in a slate unit. */
    scale: number;
    /** Slate units: the lowest x and y of everything that is cut, and the highest. */
    min: P;
    max: P;
    /** Separate outlines. */
    bodies: number;
    warnings: Issue[];
}
/**
 * The parts side by side. pockets: with what is cut only part of the way. straight: the file has no ovals or Bezier
 * curves, so all are short lines; otherwise only those that a cut or a join runs through.
 */
export declare function flatDrawing(model: SolidModel, { pockets: wanted, straight }: {
    pockets: boolean;
    straight: boolean;
}): FlatDrawing;
/** The circle a loop is, if it is one. */
export declare function circleOf(loop: Loop): {
    c: P;
    r: number;
} | null;
