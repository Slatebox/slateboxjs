/**
 * What a note turns into when it stands up while presenting, worked out from its own outline: a round one a pebble or a
 * ball, a star or a diamond a cut stone, a cloud a cushion, a cylinder a drum that gets up, a card a card. Nobody has to
 * choose, and `solidForm` is for who wants another. The exact part (its thickness, its files) never changes: this is only
 * how it is shown. Sizes are in slate units, in the note's own frame: from its middle, y up, before its turn. Pure.
 */
import type { P } from "../../types";
import type { Shape } from "../shape";
import { type Commands } from "./rings";
import { type Skin } from "./sheet";
export declare const MATERIAL: {
    readonly matte: 1;
    readonly glossy: 2;
    readonly glass: 3;
    readonly metal: 4;
    readonly glow: 5;
};
export declare const BODIES: readonly ["slab", "dome", "ball", "gem", "drum", "puff", "paper", "panel", "relief"];
/** A note's `solidForm`, read. */
export interface Asked {
    body?: string;
    material?: keyof typeof MATERIAL;
    pose?: string;
}
export declare function askedOf(form: unknown): Asked;
/** How far a body swings up about its foot when it stands: a title, a picture. */
export declare const LEAN: {
    title: number;
    card: number;
    bar: number;
};
export interface Body extends Skin {
    kind: string;
    /** MATERIAL; 0: the exact part as it is. */
    material: number;
    /** Radians it swings up about the line y = foot, and how far up its place it moves as it does. */
    hinge: number;
    foot: number;
    shift: number;
    /** Words bend round a drum of this radius, whose middle is at x = mid. */
    bend: number;
    mid: number;
    /** How high its words lie. */
    seat: number;
    /** What it wears: nothing but its color, the fill of its top, or the whole note as the canvas draws it. */
    picture: "none" | "top" | "whole";
    /** Its picture has places where nothing is: they show the page, and it is not there while the picture lies on it. */
    hollow?: boolean;
    /** In the part's own frame, not the note's. */
    raw?: boolean;
}
export interface Facts {
    /** The outline, holes with it. */
    rings: P[][];
    /** The exact part's thickness. */
    tall: number;
    w: number;
    h: number;
    name: string;
    /** The outline as drawn, for the lines inside it. */
    path: Commands | null;
    /** Where the words' ink is: its middle and its size. */
    words: {
        x: number;
        y: number;
        w: number;
        h: number;
    } | null;
    linked: boolean;
    /** Other notes stand on it. */
    holding: boolean;
    /** What stands on it is small, and in the middle of its front. */
    carries?: boolean;
    /** One of a row of bars on one foot line: a chart. */
    bar?: boolean;
    /** It may stand up: nothing is joined to it, and there is room behind it. */
    free: boolean;
    image: boolean;
    border: number;
    /** How far inside the outline what is drawn along it ends: a wall takes its color from there. */
    dip?: number;
    picture: Body["picture"];
    asked: Asked;
    /** The note glows on the slate. */
    glows: boolean;
    /** 0 full, 1 plain, 2 a few faces: by how many notes the slate has. */
    level: number;
}
/** Words with nothing under them: large ones lean up as a title does. */
export declare const wordsOnly: (w: number, h: number, stands: boolean) => Body;
/** The exact part as it is: one with a pocket in it, or an outline no other body could be made of. */
export declare function asIs(shape: Shape, material?: number): Body;
/** The subpaths of a note's own path that its outline has swallowed, in its frame: the lines drawn inside it. */
export declare const linesInside: (facts: Pick<Facts, "path" | "w" | "h" | "rings">) => P[][];
/** Pieces of an outline that its own fill rule leaves empty, though a border runs round them: a page's folded corner. */
export declare const flapsOf: (facts: Pick<Facts, "path" | "w" | "h" | "rings">) => P[][];
/** → its body, or null when none could be made: then the exact part is drawn. */
export declare function formOf(facts: Facts): Body | null;
