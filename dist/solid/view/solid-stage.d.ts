import type { Margins, SolidCast, SolidShot, ViewBox } from "../types";
import type { CameraState, V3 } from "./camera";
import type { View } from "./view";
import type { Bodies } from "./solid-bodies";
import type { Scenes } from "./solid-scenes";
import { Cast } from "./stage/cast";
import { Tracks, type Feel, type Kind } from "./stage/windows";
/** What the view hands over (KIT in view.ts). */
export type Kit = typeof import("./view").KIT;
export declare class Stage {
    readonly view: View;
    readonly kit: Kit;
    readonly whole: Tracks;
    readonly order: {
        N: {
            readonly x: 0;
            readonly y: 1;
            readonly half: 2;
            readonly turn: 3;
            readonly tilt: 4;
            readonly lens: 5;
            readonly spread: 6;
            readonly shadow: 7;
            readonly room: 8;
            readonly pool: 9;
            readonly px: 10;
            readonly py: 11;
            readonly prx: 12;
            readonly pry: 13;
            readonly from: 14;
            readonly off: 15;
            readonly rise: 16;
            readonly look: 17;
        };
        LOOK_AT: Record<"added" | "back" | "contact" | "dim" | "drawn" | "fire" | "floor" | "foot" | "glow" | "line" | "pocket" | "pool" | "rim" | "share" | "shine" | "wall" | "words", number>;
        WHOLE: number;
    };
    notes: Tracks;
    private links;
    /** By note: when a link's light wakes it (0: it does not) and how long that takes. By line: the way the light runs. */
    private wakes;
    private wakeLong;
    private ways;
    private notesTable;
    private linksTable;
    private readonly glow;
    private readonly under;
    /** On screen, and for the next step; `on` is the one being drawn. */
    private front;
    private back;
    private on;
    goal: CameraState;
    cast: Cast;
    private wanted;
    moving: {
        start: number;
        ms: number;
        feel?: Feel; /** The share of its time that has gone. */
        gone: number;
        done: () => void;
    } | null;
    /** How far the picture is pulled back in the middle of the move, as a share of its size. */
    swoop: number;
    /** A page that plays by a clock says how long a move has been on its way, in ms, and what is laid on the camera: degrees round and up, and how much nearer, no part of any move. */
    how: {
        clock?: () => number;
        sway?: () => readonly number[];
    };
    clock: number;
    private last;
    private shots;
    opened: boolean;
    lookName: string | undefined;
    private readonly keeping;
    private tired;
    private measured;
    compiled: boolean;
    private queue;
    private counted;
    private reach;
    constructor(view: View, kit: Kit);
    bodies: Bodies | null;
    /** Words on a note of glass come after the glass, which would lie over them: from its first rise on they are drawn with what one sees through. */
    private overGlass;
    /** Scenes the camera is free in, once a shot has asked for one. Without the file a shot is what it was before there were any. */
    more: Scenes | null;
    private asked;
    private coming;
    scenes(): Promise<Scenes | null>;
    private readonly file;
    /** All of its notes' bodies now, for a shot nobody prepared. */
    private dress;
    private dressing;
    /** The same a few at a time, so that whatever plays meanwhile goes on evenly. It begins with the first build. */
    private dressed;
    /** Until they are here, but not for ever. */
    private pictures;
    /** The notes of a thing, then of what it stands on, down to the floor. */
    private chain;
    /** What a thing stands on, by its place in the list; -1: the floor. */
    private ground;
    /** Every note's place with a cast, at a rise. */
    private stand;
    private shift;
    /** The corners of notes as they will stand with a cast; behind: for a look from there. */
    private corners;
    /** The middle of a note's top now, for tests and for whoever puts something on it. */
    topOf(key: string): V3 | null;
    /** What a note is now, as the shaders have it: its foot, the share of its height, its light, and how much of it is seen. */
    noteNow(key: string): {
        foot: number;
        tall: number;
        light: number;
        seen: number;
    };
    /** What a line is now: its two heights (layers together), its light, how much of it is seen, how far the light has run along it, which way, and how strong it is. */
    linkNow(id: string): {
        from: number;
        to: number;
        light: number;
        seen: number;
        run: number;
        glow: number;
        way: number;
    };
    /** By line: its two notes, and its heights over them. */
    private joins;
    private lightAt;
    private wake;
    private woken;
    private number;
    stateOf: (to: SolidShot) => CameraState;
    private flatOf;
    private calm;
    private keyOf;
    setCast(to: SolidCast): void;
    shot(to: SolidShot, how?: {
        ms?: number;
        feel?: Feel;
        clock?: () => number;
        sway?: () => readonly number[];
    }): Promise<void>;
    /** What the swoop does to the size of the picture now, and how fast it changes that. */
    private far;
    /** Everything where it belongs, at once. */
    private seat;
    /** The numbers that are the same for the whole picture. */
    private wholeOf;
    /** Sends everything on its way to a state and a cast. With no time it is there. */
    set(at: CameraState, cast: Cast, kind: Kind, ms: number, before: CameraState): void;
    /** Which hop each link is in, which way the light runs, and in which hop it reaches a note. */
    private hops;
    /** The notes' and lines' numbers, to the graphics card: once at a press, a few thousand bytes. */
    send(): void;
    private fading;
    /** How light a note's own color is, as linear light, for its words (wordsOn in stage/glsl.ts); -1: it has none, and they lie on what is under it. */
    private shineOf;
    private colorful;
    /** What the camera has to have in its depth, now and where it goes. */
    private measureReach;
    private now;
    /** The pixels to a unit each note would like in the nearest of some views of the slate, and less for one that is in none of them. */
    private sizes;
    /** Draws a sheet for some views. `late`: when to stop and let the page go on; then it is called again. → whether it is done */
    private fill;
    private lay;
    private toDraw;
    /** Where the slate lies flat before or after this. */
    private lies;
    /** All of it now, for a shot nobody prepared. */
    private paint;
    private show;
    /** Puts every number where it is at the clock, and the light and the camera with them. */
    pose(): void;
    draw(now: number): void;
    /** The turn is kept inside one round, and a machine that could not keep up is given less to do. */
    private landed;
    /** One at a time: a newer one waits its turn. */
    prepare(to: SolidShot, cast: SolidCast): Promise<boolean>;
    /** The page has a moment, and nothing here moves. */
    private moment;
    private getReady;
    /** What a frame takes, to the last pixel: the quickest of a few, for the first of all waits for the graphics driver to make its programs. */
    private time;
    kept: {
        whole: Tracks;
        notes: Tracks;
        links: Tracks;
        wakes: Float64Array;
        wakeLong: Float64Array;
        ways: number[];
        goal: CameraState;
        cast: Cast;
        lookName?: string;
        clock: number;
        camera: CameraState;
    } | null;
    /** Draws a state as it would be, out of sight: before the page shows any of it, restore() draws what is on screen again. */
    private rehearse;
    private restore;
    private copy;
    /** Whether every picture in sight is here and may be drawn, but for those that are nowhere. */
    private picturesReady;
    /** The slate was built, for the first time or again: everything is where it was going. */
    changed(): void;
    /** The same step again, at once: another size of window, new words, pictures that have come. */
    refit(at: CameraState): void;
    repainted(): void;
    resized(scale: number): void;
    /** Nobody waits for a shot that will never be drawn. */
    stop(): void;
    private hopeful;
    /** To those who wait: whether there is a slate to show. */
    tell(there: boolean): void;
    private ready;
    /** The graphics are back, and all they held is gone. */
    revived(): void;
    dispose(): void;
    private widened;
    /** The dark at a note's foot is wider and softer in a lit room than on a plain slate. */
    private widenHems;
    frameFor(to: Omit<SolidShot, "frame">, cast: SolidCast, margins: Margins): ViewBox;
    snapshot(width: number, height: number): Promise<Blob>;
}
