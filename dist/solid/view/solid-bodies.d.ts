/**
 * The bodies of a presentation: every note made into something that stands (bodies/forms.ts, bodies/relief.ts), what it
 * wears (bodies/wear.ts) and how it is lit (bodies/glsl.ts), for the stage (solid-stage.ts), which fetches this file when
 * somebody presents. Opening 3D to edit never does, and shows the exact parts, which are what files hold.
 *
 * It works on the page and not in the engine's worker: drawings are read and cut out with the page's own canvas, which a
 * worker does not have everywhere, and the worker's answers stay as they are, byte for byte. So that nothing waits for it,
 * all of it is done in small turns (make() is a generator) while a step gets ready, and kept from one build to the next.
 */
import type { BufferGeometry } from "three";
import type { SolidLine } from "../types";
import type { V3 } from "./camera";
import type { Entry, ToDraw } from "./content";
import type { Kit } from "./solid-stage";
import type { View } from "./view";
import { type Body } from "./bodies/forms";
/** A body in its note's place: how the note's own frame lies from where its item stands. */
export interface Worn {
    body: Body;
    angle: number; /** The note's middle, from the item's place. */
    x: number;
    y: number;
    w: number;
    h: number; /** Raised so much, on something that has got up and takes it along: thinner there than on its own. */
    on: number;
    high: number;
    thin?: number;
}
export declare class Bodies {
    private readonly view;
    private readonly kit;
    worn: Array<Worn | null>;
    /** The moves of a step. The stage asks when all of this is here, and it need not carry them itself. */
    /** Whether all are made, for the slate as it is. */
    ready: boolean;
    private known;
    /** Gives a body the side nobody sees from above (./solid-scenes.ts). */
    close: ((body: Body) => Body) | null;
    private level;
    constructor(view: View, kit: Kit);
    /** Asks for every picture its notes need: a drawing is made from its own. */
    ask(): void;
    private isArt;
    private path;
    private read;
    /** An outline as points, and none of it when it cannot be read (svg.js throws on some of those): the note then has no body, and the slate gets up. */
    private runs;
    private refusals;
    /** Whether the canvas draws none of a note's drawing (core/ArtworkDraw.ts): then this does not either. */
    private refused;
    private measured;
    /** Whether a thing's height is a number (`presenting.exact`). */
    private exact;
    /** The notes that are holes in a note, as they are seen while it lies flat. */
    private holes;
    private cutters;
    private findHoles;
    /** Pixels to a unit where the slate lies flat, before or after this step. */
    px: number;
    /** What a note wears. */
    private pictureOf;
    /** Works in turns: after each the page may go on. Everything there already is stays. */
    make(least?: number): Generator<void>;
    private keep;
    private said;
    /** Where the words on a note are, its own and those laid over it, in its box. */
    /** lid: on the top of its cylinder, not where the note has them. */
    private wordsOf;
    /** The notes that get up: what is dark at the feet of their pieces goes. */
    private standing;
    /** How everything lies on everything else (stage/pile.ts), by thing. */
    private lies;
    /** How high the lines are while the slate lies flat: the canvas paints them all in one place. */
    lines: number;
    /** What a thing stands on, and how high up that. */
    under(i: number): {
        on: number;
        high: number;
    } | null;
    /** How much higher than there it is, at this rise. */
    lift(i: number, rise: number): number;
    /** What stays as flat as paper, cut out. */
    private paper;
    private pile;
    /** Notes that are one part. */
    private together;
    /** A hole that does not go through, or a cut below the top: only the exact part has it. */
    private pocketed;
    /** own: a body of its own, with nothing of the note's drawing on it but its color and its border. */
    private facts;
    /** A filled note. */
    private solid;
    /** One the exact parts leave out: a photo, an outline with no fill, a pen stroke, an outline that crosses itself, words alone. */
    private lying;
    /** A drawing: its pieces, its lines, and what neither of them is. */
    private drawing;
    /** All of them in one mesh, as the view has its parts. */
    private join;
    /** Whether a note is drawn through its glass, or in it: such a slate has a second pass. */
    get glassy(): boolean;
    /** For the shaders: how it gets up, and what it is made of. */
    numbers(i: number): number[];
    /** One that rides along swings about the foot of what carries it. */
    private carried;
    rides: (i: number) => boolean;
    private dashes;
    /** A line's dashes, as the canvas has them (Connector.lineDashArray), between its arrowheads; and how far each end goes in to reach a drum that has got up. */
    link(line: SolidLine, a: number, b: number): number[];
    /** Words alone, standing up: they lean to the side they are read from. */
    leans: ({ body, on }: Worn) => boolean;
    /** The corners of a thing as it stands, from its place: `tall` is the share of its height it has. behind: for a look from there. null: it has no body. */
    corners(i: number, tall: number, behind?: boolean): V3[] | null;
    /** The middle of a thing's top as it stands. */
    top(i: number, tall: number): V3 | null;
    /** Every note's words and pictures, in their places on the bodies. */
    toDraw(size: (entry: Entry, item: number, reach: number) => number): ToDraw;
    /** The holes of a note, painted where they lie on it. */
    private over;
    /** Where on the sheet of fills a note's own box is, from where its picture is there. */
    uv(i: number, [x, y, w, h]: number[]): number[];
    /** Stickers of its own kinds, and words that can bend. */
    finish(places: BufferGeometry, stickers: ReadonlyArray<{
        kind: string;
        item: number;
    }>): void;
}
