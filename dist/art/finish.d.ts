import type { ArtKind } from "./kinds";
export interface ArtProblem {
    code: string;
    /** One plain sentence a UI can show. */
    message: string;
    /** What the model is told to put right. */
    fix: string;
}
export interface Finished {
    svg: string;
    /** A set's drawings, one by one. */
    parts?: Array<{
        title: string;
        svg: string;
    }>;
}
export type FinishResult = ({
    ok: true;
} & Finished) | {
    ok: false;
    problems: ArtProblem[];
};
export declare const ICONS = 6;
/** Whether a drawing is painted to its edges: a plain rect as large as its frame, straight in it or in groups that paint in place. */
export declare function fillsFrame(svg: string): boolean;
export interface FinishOptions {
    /** Width / height of where it goes. */
    aspect?: number;
    /** pattern: tiles along the longer side. */
    repeats?: number;
    /** border: its depth as a share of the shorter side. */
    thick?: number;
    /** sticker: the white edge as a share of the longer side. */
    edge?: number;
}
/** Make a checked drawing the kind it was asked for. */
export declare function finishArt(kind: ArtKind, svg: string, { aspect, repeats, thick, edge }?: FinishOptions): FinishResult;
/** The same art cut to the shape of the note it fills, when that is round or has round corners. */
export declare function cutToShape(svg: string, shape: unknown): string;
