/**
 * slateboxjs/art: drawings that belong to a design. slateboxjs/draw makes a good drawing from words; this makes it the
 * design's own: in its colors (as tokens, so a new look recolors it), in the hand of its other art, at the shape of the
 * place it goes, and of a kind worth having at one tap (kinds.ts). Like draw it ships no model and no key, runs without a
 * DOM, and is a build of its own (vite.art.config.ts): no file a page loads for a slate changes by a byte.
 */
import { type DrawPrompt, type Drawing } from "../draw";
import { type DesignColor } from "./color";
import { type ArtProblem, type FinishOptions } from "./finish";
import { type Hand } from "./hand";
import { type ArtKind } from "./kinds";
export { ART_KINDS, ART_KIND_NAMES, ART_GUIDES, ART_FIT, OWN_FRAME, isArtKind } from "./kinds";
export type { ArtKind } from "./kinds";
export { cleanColors, paintedSvg, recolorTokens, tokenColor, wearColors } from "./color";
export type { DesignColor } from "./color";
export { handOf, handText, sampleOf } from "./hand";
export type { Hand, Piece } from "./hand";
export { cutToShape, finishArt, ICONS } from "./finish";
export type { ArtProblem, FinishOptions } from "./finish";
export interface ArtRequest extends FinishOptions {
    /** The drawing, in plain words. With `change`, what to change. */
    describe: string;
    kind?: ArtKind;
    /** The design's colors by their token names, most important first. */
    colors?: DesignColor[];
    /** A look, in words. */
    look?: string;
    /** The hand of the design's other art (handOf), and one of its drawings to look at (sampleOf). */
    hand?: Hand | null;
    sample?: string | null;
    /** The width it lands at, in slate units: what line weights are worked out from. */
    width?: number;
    /**
     * The drawing to change, painted (paintedSvg). With a kind it is that kind's own answer (Art.source): one tile, two
     * border pieces, a sheet of six; it is changed as that and finished again. Without one it is a drawing as it stands.
     */
    change?: string;
    take?: number;
}
export interface Art extends Drawing {
    kind: ArtKind | null;
    /** The token colors its markup is painted with, for the note's artwork.tokens. {} when it wears none. */
    tokens: Record<string, string>;
    /** How it fills its note. */
    fit: "meet" | "slice";
    /** What it was finished from, when that is another picture: what a change goes on from. */
    source?: string;
    /** A set's drawings, each a note of its own. */
    parts?: Array<Drawing & {
        tokens: Record<string, string>;
    }>;
}
/** The prompt for a piece of art: what the kind is told after `guide`, and the request with the design around it. */
export declare function artPrompt(request: ArtRequest, { guide, kindGuide }?: {
    guide?: string;
    kindGuide?: string;
}): DrawPrompt;
/** A model's answer read as a piece of art of its kind, wearing the design's colors, or what is wrong with it. */
export declare function readArt(answer: unknown, request: ArtRequest): {
    ok: true;
    art: Art;
} | {
    ok: false;
    problems: ArtProblem[];
};
export interface ArtOptions extends ArtRequest {
    generate: (prompt: string, parts: DrawPrompt & {
        attempt: number;
        signal?: AbortSignal;
    }) => Promise<string> | string;
    /** Instructions of the host's own in place of DRAW_GUIDE and of the kind's. The checks stay the same. */
    guide?: string;
    kindGuide?: string;
    signal?: AbortSignal;
}
export type ArtResult = ({
    ok: true;
    attempts: number;
} & Art) | {
    ok: false;
    attempts: number;
    problems: ArtProblem[];
};
/** Draw a piece of art. Asks at most twice, the second time with the reasons, as drawSvg does. */
export declare function drawArt(options: ArtOptions): Promise<ArtResult>;
type Placed = Pick<Art, "svg" | "title" | "width" | "height"> & Partial<Pick<Art, "tokens" | "fit" | "parts">>;
export interface PlaceArt {
    x: number;
    y: number;
    width?: number;
    /** Left out, the drawing's own proportions. */
    height?: number;
    id?: string;
    /** The page it joins (the note's `design` key, slateboxjs design fields). */
    pageId?: string;
    /** Words to set over it as a note of real text, in a color and font of the design. */
    words?: string;
    wordStyle?: Record<string, unknown>;
}
/** The plan that puts a piece of art on a slate: one note, or a set's notes in a grid of three, moving as one. */
export declare function artPlan(art: Placed, at: PlaceArt): {
    message: string;
    operations: ({
        kind: "add_nodes";
        count: number;
        shape: "rectangle";
        ids?: string[] | undefined;
        x: number;
        y: number;
        width: number;
        height: number;
        style: {
            design: {
                page: string;
            };
            backgroundColor: string;
            borderWidth: number;
            role: string;
            artwork: {
                svg: string;
                fit: "meet" | "slice";
                align: "xMidYMid";
                tokens?: Record<string, string> | undefined;
            };
        } | {
            design?: undefined;
            backgroundColor: string;
            borderWidth: number;
            role: string;
            artwork: {
                svg: string;
                fit: "meet" | "slice";
                align: "xMidYMid";
                tokens?: Record<string, string> | undefined;
            };
        };
    } | {
        kind: "add_nodes";
        count: number;
        shape: "rectangle";
        text: string;
        x: number;
        y: number;
        width: number;
        height: number;
        style: {
            design: {
                page: string;
            };
            groupId: string;
            backgroundColor: string;
            borderWidth: number;
            textXAlign: string;
            textYAlign: string;
            fontWeight: number;
            fontSize: number;
        } | {
            design: {
                page: string;
            };
            groupId?: undefined;
            backgroundColor: string;
            borderWidth: number;
            textXAlign: string;
            textYAlign: string;
            fontWeight: number;
            fontSize: number;
        } | {
            design?: undefined;
            groupId: string;
            backgroundColor: string;
            borderWidth: number;
            textXAlign: string;
            textYAlign: string;
            fontWeight: number;
            fontSize: number;
        } | {
            design?: undefined;
            groupId?: undefined;
            backgroundColor: string;
            borderWidth: number;
            textXAlign: string;
            textYAlign: string;
            fontWeight: number;
            fontSize: number;
        };
    })[];
};
/** The plan that puts art in a note that is there: a picture slot, or a drawing it takes the place of. Where the note stands, its size and its order stay. */
export declare function artIntoPlan(art: Placed, note: {
    id: string;
    shape?: unknown;
}): {
    message: string;
    operations: {
        kind: "update_nodes";
        target: {
            ids: string[];
        };
        changes: {
            artwork: {
                svg: string;
                fit: "meet" | "slice";
                align: "xMidYMid";
                tokens?: Record<string, string> | undefined;
            };
        };
    }[];
};
/** The plan that gives a design's art its new colors. notes: { id, svg, fit?, align?, tokens }. Art with nothing to change is left out; null when that is all of it. */
export declare function recolorPlan(notes: Array<{
    id: string;
    svg: string;
    fit?: string;
    align?: string;
    tokens: Record<string, string>;
}>, colors: DesignColor[]): {
    message: string;
    operations: {
        kind: "update_nodes";
        target: {
            ids: string[];
        };
        changes: {
            artwork: {
                svg: string;
                fit: string;
                align: string;
                tokens: Record<string, string>;
            };
        };
    }[];
} | null;
