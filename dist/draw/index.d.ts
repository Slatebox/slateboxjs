export declare const DRAW_LIMITS: Readonly<{
    /** Characters of the description. */
    maxDescribe: 600;
    /** Characters of model text that are read at all. */
    maxAnswer: 400000;
    /** Characters of the finished drawing: well inside what an artwork note may hold (120,000). */
    maxChars: 60000;
    maxElements: 600;
    /** Fewer shapes than this is a mark, not a drawing. */
    minShapes: 3;
    /** The drawing must reach across this much of its frame, on its longer and its shorter side. */
    minLongSide: 0.6;
    minShortSide: 0.25;
    /** Width / height, either way round. */
    maxAspect: 5;
    /** What a viewer may be made to paint once patterns, masks and clips are followed. */
    maxPaint: 20000;
    maxColors: 8;
    maxTitle: 80;
}>;
export type DrawingProblemCode = "no_answer" | "no_svg" | "cut_short" | "not_allowed" | "bad_frame" | "nested_frame" | "too_long" | "too_many_parts" | "paint_bomb" | "bad_reference" | "unreadable_path" | "blank" | "too_plain" | "too_small";
export interface DrawingProblem {
    code: DrawingProblemCode;
    /** One plain sentence a UI can show. */
    message: string;
    /** What the model is told to put right. */
    fix: string;
}
export interface Drawing {
    /** Canonical, sanitized markup: one <svg> element that stands alone as a file. */
    svg: string;
    /** Its accessible name (the <title> inside it). */
    title: string;
    /** A size to place it at, in its own proportions; its longer side is 320. */
    width: number;
    height: number;
    viewBox: [number, number, number, number];
}
export type ReadResult = {
    ok: true;
    drawing: Drawing;
} | {
    ok: false;
    problems: DrawingProblem[];
};
/** What every drawing is asked to be. Lowercase prose, no placeholders: hosts may show or edit it. */
export declare const DRAW_GUIDE: string;
export interface DrawRequest {
    /** The drawing, in plain words. With `change`, what to change. */
    describe: string;
    /** Colors to draw with (a slate's own), most important first. */
    palette?: string[];
    /** A look, in words: "flat", "line art", "isometric". */
    look?: string;
    /** "square", "wide", "tall", or width / height. */
    frame?: "square" | "wide" | "tall" | number;
    /** The drawing to change, as markup this module or an artwork note holds. */
    change?: string;
    /** For the second and later takes of one description: a different one each time. */
    take?: number;
}
/** The colors of a palette that can be used, as #rrggbb, without repeats. */
export declare function cleanPalette(palette: unknown): string[];
/** The request half of the prompt. The person's words are quoted as data, apart from the instructions. */
export declare function drawRequestText(request: DrawRequest): string;
/** What a second try is told: why the first could not be used. */
export declare function drawRetryText(problems: DrawingProblem[]): string;
export interface DrawPrompt {
    system: string;
    user: string;
}
export declare function drawPrompt(request: DrawRequest): DrawPrompt;
/**
 * Habits put right before the sanitizer reads the markup, so a good drawing is not asked for twice: attributes that
 * draw nothing are left out, and a style attribute of plain presentation properties is written as attributes. Nothing
 * here is trusted: whatever it returns still has to pass the sanitizer, which refuses and never strips.
 */
export declare function tidyMarkup(svg: string): string;
/**
 * Read a model's answer into a drawing, or say what is wrong with it. `fallbackTitle` names a drawing that came without
 * a <title>. The answer is hostile until this has passed it: nothing in it is run, fetched or put in a page.
 */
export declare function readDrawing(answer: unknown, fallbackTitle?: string): ReadResult;
export interface DrawOptions extends DrawRequest {
    /**
     * Ask a model. Gets the whole prompt as one text, and the same split into system and user for a model that takes the
     * two apart; returns the model's text.
     */
    generate: (prompt: string, parts: DrawPrompt & {
        attempt: number;
        signal?: AbortSignal;
    }) => Promise<string> | string;
    /** Instructions of the host's own in place of DRAW_GUIDE. The checks stay the same. */
    guide?: string;
    signal?: AbortSignal;
}
export type DrawResult = ({
    ok: true;
    attempts: number;
} & Drawing) | {
    ok: false;
    attempts: number;
    problems: DrawingProblem[];
};
/**
 * Draw what `describe` says (or change the drawing `change`). Asks at most twice: the second time with the reasons the
 * first answer could not be used. What generate throws (a refused key, a stopped request) is the caller's to handle.
 */
export declare function drawSvg(options: DrawOptions): Promise<DrawResult>;
/** A name from the description: "a rocket over a city at night" → "A rocket over a city at night". */
export declare function titleFrom(describe: string): string;
export interface PlaceOptions {
    /** The top left corner. */
    x: number;
    y: number;
    /** The note's width; its height follows the drawing. */
    width?: number;
    /** The note's id, when the caller wants to name it. */
    id?: string;
}
/**
 * The operation plan that puts a drawing on a slate as a note of its own: applySlateOperations(slate, drawingPlan(...))
 * on an open slate, applyPlanToJSON(slate, plan) on a stored one.
 */
export declare function drawingPlan(drawing: Pick<Drawing, "svg" | "title" | "width" | "height">, { x, y, width, id }: PlaceOptions): {
    message: string;
    operations: {
        kind: "add_nodes";
        count: number;
        shape: "rectangle";
        ids?: string[] | undefined;
        x: number;
        y: number;
        width: number;
        height: number;
        style: {
            backgroundColor: string;
            borderWidth: number;
            artwork: {
                svg: string;
                fit: "meet";
                align: "xMidYMid";
            };
        };
    }[];
};
/** The plan that gives a drawing already on a slate its changed markup, where it stands. */
export declare function redrawPlan(drawing: Pick<Drawing, "svg" | "title">, noteId: string): {
    message: string;
    operations: {
        kind: "update_nodes";
        target: {
            ids: string[];
        };
        changes: {
            artwork: {
                svg: string;
                fit: "meet";
                align: "xMidYMid";
            };
        };
    }[];
};
/** The colors a drawing is painted with, as #rrggbb, the most used first. */
export declare function drawingColors(svg: string): string[];
/** The drawing with some colors swapped: { "#112233": "#445566" }. No model is asked. Null when the markup is not acceptable. */
export declare function recolorDrawing(svg: string, swap: Record<string, string>): string | null;
