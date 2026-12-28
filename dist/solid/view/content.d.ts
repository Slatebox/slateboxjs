import type { Cut, Flat, SolidBuild, SolidGhost, SolidLine, SolidModel, StoredSlate, ViewPart } from "../types";
import type { P } from "../types";
import { Atlas, type Picture } from "./atlas";
import { type V3 } from "./camera";
import { Pictures } from "./fills";
import { type Aim, type Kept } from "./drop";
import { type NoteLook, type Words } from "./notes";
import { type Hit } from "./pick";
import { type Place } from "./places";
import type { SolidScene, Sticker } from "./scene";
import { type Shape } from "./shape";
export type Part = Omit<ViewPart, "shape" | "mesh"> & {
    shape: Shape;
};
/** One thing in the drawing. key is `p:<part>`, `f:<flat note>`, `g:<suggestion>:<part>` or `l:<line>`. */
export interface Entry {
    key: string;
    part?: Part;
    flat?: Flat;
    ghost?: string;
    note?: NoteLook;
    at: V3;
    layer: string;
}
export interface Change {
    thickness?: number;
    base?: number;
    dx?: number;
    dy?: number;
    color?: ArrayLike<number>;
}
/** What a person has hold of, or points at. */
export interface Found {
    ids: string[];
    part?: Part;
    cut?: Cut;
    flat?: Flat;
    point: V3;
    key: string;
}
export interface ToDraw {
    words: Picture[];
    fills: Picture[];
    stickers: Array<{
        sticker: Omit<Sticker, "uv">;
        key: string;
        from: "words" | "fills";
    }>;
}
export declare const GHOST_COLOR: {
    light: string;
    dark: string;
};
export declare class Content {
    private readonly scene;
    parts: Map<string, Part>;
    cuts: Cut[];
    flats: Flat[];
    lines: SolidLine[];
    space: SolidModel["space"];
    ghosts: Map<string, {
        ghost: SolidGhost;
        parts: Part[];
        lines: SolidLine[];
    }>;
    dark: boolean;
    accent: ArrayLike<number>;
    /** 0 to 1, by note id: what is being dragged. */
    changes: Map<string, Change>;
    selected: Set<string>;
    hover: string;
    hidden: Set<string>;
    faded: Set<string>;
    spread: number;
    /** A very large slate: its edges are left out, and the words that are too small to read or out of sight. */
    plain: boolean;
    /** For a presentation, which has its own way with drawings and with what lies on what (solid-bodies.ts). */
    talk: boolean;
    notes: Map<string, {
        look: NoteLook;
        words: Words | null;
        source: string;
    }>;
    entries: Entry[];
    index: Map<string, number>;
    moves: Map<string, V3>;
    layerOfPart: Map<string, string>;
    layerOfNote: Map<string, string>;
    partOfNote: Map<string, Part>;
    private flatOf;
    private restingOn;
    /** What lies only partly on the top of a body, by the height it was given there. */
    private partlyOn;
    private alphas;
    ends: Map<string, {
        from: string;
        to: string;
        label?: string;
        share: number;
        size: number; /** 1: dashes, 2: dots. */
        dash?: number;
    }>;
    drawnLines: Array<{
        line: SolidLine;
        ghost: boolean;
        cut?: Cut;
        length: number;
        dash?: number;
    }>;
    private readonly polygons;
    /** Notes whose words the page writes itself (cast's quiet): they are left out. */
    quiet?: readonly string[];
    readonly words: Atlas;
    readonly fills: Atlas;
    readonly pictures: Pictures;
    private readonly pen;
    private shapesNow;
    /** Counts up when web fonts arrive: words are measured and drawn again. */
    private fonts;
    constructor(scene: SolidScene, phone: boolean, onPicture: () => void);
    fontsArrived(): void;
    /** The slate's notes as they are drawn, those in `changed` (or all) read again. */
    read(slate: StoredSlate, changed?: string[]): void;
    /** The same reading, a note at a time and before there is a build: what read() then finds done it does not do again. Its pictures are asked for now, so that they are there when they are wanted. */
    reading(slate: StoredSlate): Generator<void, void, unknown>;
    private readOne;
    private readEnds;
    /** Who is chosen has changed: a chosen hole is drawn round. */
    setSelection(): void;
    /** How far a part is from where the slate has it, layers apart. */
    surfaceOffset: (part: Part) => V3;
    noteOf: (id: string) => NoteLook | undefined;
    partOf: (noteId: string) => Part | undefined;
    cutOf: (noteId: string) => Cut | undefined;
    /** A whole build of the slate itself: every part it has. */
    setBuild(parts: Map<string, Part>, build: Pick<SolidBuild, "cuts" | "flats" | "lines" | "space" | "layers">): void;
    private layers;
    /** How far each note's layer is moved when layers are apart. While they are, it stays: whatever is moved, by whomever, no other note goes anywhere, and the note itself is where the hand let go of it. */
    private stays;
    /** Layers are about to come apart: from where the slate has them now. */
    partLayers(): void;
    private setLayers;
    private corner;
    setGhost(ghost: SolidGhost, parts: Part[], lines: SolidLine[]): void;
    dropGhosts(keep: Set<string>): void;
    /** The list of things to draw. */
    private compose;
    /** Other parts are there: the words and pictures that are still theirs stay on them, and the rest go now and not with the next paint, which waits until the view is still. */
    private keepWritten;
    private slate;
    readBoards(slate: StoredSlate): void;
    /** What the slate says of a board, which is no note: its first one has a place of its own in it. */
    private boardOf;
    boardBox: (flat: Flat) => {
        x: number;
        y: number;
        w: number;
        h: number;
    } | null;
    /** How much higher a part stands because what holds it is being changed. */
    private lift;
    /** The same for one that lies flat. */
    private liftFlat;
    /** What stands or lies on the floor or on another: a hole and a board have no height of their own. */
    standing: (noteId: string) => Part | Flat | undefined;
    baseOf: (noteId: string) => number | undefined;
    /** The heights of notes that go up or down together, when the first of them is to have `base`. What rests on another of them comes along by itself, and none goes under the floor. */
    heights(ids: string[], base: number): Map<string, number>;
    /** Of some notes, the lowest one that this one rests on, one on the other. */
    carrier(id: string, of: Set<string>): string | undefined;
    /** What the slate must be told when notes are let go so far from where they were, or it would change more than their place (drop.ts). `to`: the heights a hand gave them. */
    kept: (ids: string[], dx: number, dy: number, to?: Map<string, number>, aim?: Aim, feet?: Map<string, number>) => Map<string, Kept>;
    /** The bodies that notes in a hand can go on: not those in it, nor what stands on them. With layers apart every note stays in its own. */
    private lidsFor;
    /** A note's outline on the slate, how much that holds, and whether anything stands on it. */
    private planOn;
    /** The body that a note is over, so far from where it is, if it is `high` and would be inside it. */
    lidUnder(ids: string[], lead: string, dx: number, dy: number, high: number): string | undefined;
    /**
     * Where a hand brings notes when it points at a body, when the note would be inside one, or when it takes them from one's
     * top: by their level over the floor they would be in it or behind it. `from`: where the first of them, `lead`, was taken
     * hold of; `go`: how far they go when the hand goes so far (the grid, a straight way); `loose`: just so far, and nothing is
     * pulled onto a top. → how far, and onto which body; null: there is none near.
     */
    onto(ids: string[], lead: string, sight: {
        from: V3;
        way: V3;
    }, rise: number, from: V3, go: (x: number, y: number) => P, loose: boolean): {
        by: P;
        on?: string;
    } | null;
    private changeOf;
    private moveOf;
    private moveOfEntry;
    private placeOf;
    /** Where each note comes in the slate's order of painting. */
    private ranks;
    private rankOf;
    /** How much higher than its number says a thing is drawn, by part, flat entry or sheet: what the canvas paints over another is over it here, too, and never lost inside it. */
    private raised;
    /** The small step of a solid over what it is painted over; none while a hand gives it a thickness of its own. */
    private stepOf;
    /** The slate has changed since, or a drawing's picture was not there yet. */
    private unpiled;
    /** The dashes of a border that is painted on the solid's top (strokeOf). */
    private dashed;
    /** The sheet of a drawing whose lines, words and shades lie on its pieces and round them; and of a shape with lines inside its outline, or past its pieces: a can's rim, a page's fold. */
    private sheetOf;
    /**
     * Has everything over what it is painted over, where that would lie in one plane with it: a solid whose thickness is
     * nobody's number is a small step taller (STEP). What is higher, or was raised, stays higher: no solid grows past it.
     * Words, pictures and what a drawing has beside its pieces lie on the highest thing under them that has no room below it.
     */
    piling(): Generator<undefined, void, unknown>;
    private pileUp;
    private piles;
    /** Someone sees it. The first picture is flat, where no height shows: they are worked out after it (View.open). */
    shown: boolean;
    private tallOf;
    private wantedAlpha;
    private alphaOf;
    /** Brings every see-through value nearer to where it is going. → whether any is still on its way */
    fade(elapsed: number): boolean;
    /** The dark round a foot says that it stands there: less of it with the first two units it is above what is under it, and none in the air. */
    private afloat;
    /** Before how many others each entry is, of those whose tops lie in one plane with its own. */
    private front;
    /**
     * Of tops in one plane the graphics card cannot tell which is in front, and tears the place they share. No height is
     * changed for it: what the canvas paints later is painted later here, too (scene.ts, show), and what is in somebody's
     * hand last. What lies higher over one of them comes with it. Boxes are enough to go by: a number too many does no harm.
     * `over`, `under`: whether an entry itself lies over another in its plane, or under one.
     */
    private fronts;
    private items;
    /** A few numbers changed: nothing is meshed again. */
    place(): void;
    /** The items, with the words on lines where their lines are now. */
    private placed;
    private setLines;
    private cutLevel;
    /** How far a note is from where its line was drawn to it. */
    private endMove;
    private heightOf;
    private alphaOfNote;
    private placeLines;
    path(line: SolidLine): P[];
    /**
     * Draws words and pictures at the size they have on screen. `scale`: pixels to a unit; `seen`: whether a place is in
     * sight. → whether anything was drawn
     */
    paint(scale: number, seen: (p: V3, reach: number) => boolean): boolean;
    /** Lays them on the parts. → whether that changed anything */
    private stick;
    private stuck;
    /** What was drawn, each with its place on its sheet. */
    stickersOf({ stickers }: Pick<ToDraw, "stickers">, words: Atlas, fills: Atlas): Sticker[];
    /** Every note's words and pictures. `size`: the pixels to a unit it would like, for a thing (and its number) and how far it reaches. */
    toDraw(size: (entry: Entry, item: number, reach: number) => number): ToDraw;
    private lids;
    /** What lies on the top of a part, as boxes about its note's middle, turned as the note is, y down. */
    private lying;
    /** Whether a part's words may lie elsewhere on its top than in 2D: on a cylinder, and on a box that is drawn with its words in one face. */
    moved: (part: Part | undefined, look: NoteLook) => boolean;
    /**
     * A note's words on the top of its cylinder, clear of what lies there (its icon, another note): as in 2D where they have
     * room there, else wrapped to the room that is left on that side, or on another, and as much smaller as they must be; null
     * when they would be too small to read. Then the note's name stands over it.
     */
    onLid(id: string, look: NoteLook, words: Words, ghost?: string): Words | null;
    private laid;
    /** The corners of all words that lie on notes, where they are now. */
    wordCorners: (rise: number) => V3[][];
    /** Parts whose words have nowhere to lie: holes take the place. Their names stand up at every angle. */
    private homeless;
    /** In a talk: cylinders with their words on their front, where the note has them. */
    upright: Set<string>;
    private cleared;
    /** Where a note's words lie clear of the holes in it (places.ts), worked out once for a note in a build. */
    private clear;
    private findClear;
    private sourceOf;
    /** The words on a line: a small plate in the background's color that faces the reader. */
    private label;
    /** What stands in the way now: → the nearest solid along the line of sight through a place on the screen, for many of them in one picture. `on`: where a point is on it. */
    sights(rise: number, on: (p: V3) => {
        x: number;
        y: number;
    }, { width, height }: {
        width: number;
        height: number;
    }): (x: number, y: number, sight: {
        from: V3;
        way: V3;
    }) => Hit | null;
    private targets;
    /** The nearest solid along a line of sight. */
    hit: (sight: {
        from: V3;
        way: V3;
    }, rise?: number) => Hit | null;
    /** What a person points at: a hole, a part, a flat note or a board. */
    find(sight: {
        from: V3;
        way: V3;
    }, rise?: number): Found | null;
    private polygon;
    /** The highest surface at a place on the slate (as it is drawn in 2D), and where that surface is now. */
    surfaceAt(x: number, y: number, rise?: number): V3;
    /** Back from where a thing is drawn (layers apart) to its place on the slate. */
    onSlate(found: Found): {
        x: number;
        y: number;
    };
    holdsOthers: (part: Part) => boolean;
    /** The corners of one thing, from its place. */
    boxOf({ part, flat, note }: Entry): {
        min: ArrayLike<number>;
        max: ArrayLike<number>;
    };
    /** The corners of everything (or of some notes), as it is drawn now or would be at another spread. */
    corners(ids?: Set<string>, spread?: number, rise?: number): V3[];
    /** The middle of the note for which `far` is least. */
    nearest(far: (p: V3) => number): V3 | null;
    /** The box of all that is drawn, layers hidden or fading too; `moving`: only of what a change has moved, or null when nothing has. */
    room(spread?: number, moving?: boolean): {
        min: V3;
        max: V3;
    } | null;
    private readonly plans;
    /** Where the part has something, low and high, as it stands now: an L has nothing at one corner of its box (corners). */
    rim(part: Part): V3[];
    private planOf;
    /**
     * Every name that may stand up, and the places for it (places.ts). own: the entries it is the name of. stays: it stands
     * at every angle, because there is no top for its words to lie on: a hole's, and a part's that holes leave no room on.
     */
    names(rise: number, eye: P): Generator<{
        id: string;
        name: string;
        color: string; /** The first of its places. */
        first: V3;
        places: () => Place[];
        own: string[];
        chosen: boolean;
        stays: boolean;
    }>;
}
/** The parts of the engine's last build, kept whole: it only ever sends what differs from the build before. */
export declare class Mirror {
    private readonly parts;
    private shapes;
    /** For a presentation, whose bodies have a light of their own. */
    talk: boolean;
    private shapeOf;
    /** The shapes of a build, one at a time: take() then finds them made. */
    shaping(build: SolidBuild): Generator<Shape | undefined, void, unknown>;
    /** → every part of the slate that was built, in the order they were first seen */
    take(build: SolidBuild): Map<string, Part>;
}
