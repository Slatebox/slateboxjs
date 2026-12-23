import type { Entry } from "../content";
import type { Words } from "../notes";
type Numbers = ArrayLike<number>;
export interface Thing {
    /** In its own frame: from its middle, y up. Without triangles it is as flat as paper, all over its box. */
    body: {
        positions: Numbers;
        indices: Numbers;
        min: Numbers;
        max: Numbers;
    };
    /** Its turn, and where its middle is on the slate. */
    cos: number;
    sin: number;
    x: number;
    y: number;
    /** The exact part: its foot over the slate, and its thickness. */
    foot: number;
    tall: number;
    /** The thing it stands on, by its place in the list; -1: none. */
    on: number;
    /** Somebody gave it its height: it is over what it is higher than, and stays under the rest. */
    placed: boolean;
    /** It gets up, or goes along with what does; or its height is a number and is not touched. */
    stands: boolean;
    exact: boolean;
}
export interface Pile {
    /** The foot of each lying flat. */
    flat: number[];
    /** How high over the foot of what it stands on, instead of that one's thickness; and how much more it goes up. */
    sits: number[];
    over: number[];
}
/** Where two things meet, seen from above: the highest place of the lower one there, and the most it is higher than the upper one's top. null: too little to count. */
export declare function meets(upper: Thing, lower: Thing): {
    high: number;
    need: number;
} | null;
/** `things` in the order they are painted; `least`: the share of its height a thing has lying flat. Works in turns. */
export declare function pile(things: Thing[], least: number): Generator<void, Pile>;
/** The notes as the canvas paints them, a frame behind what it holds, and the first one that is over the slate's lines (null: the lines are over all of them). */
export declare function painted(nodes: ReadonlyArray<{
    options: Record<string, any>;
    relationships?: any;
}>): {
    order: string[];
    overLines: string | null;
};
/** How high the slate's lines are while it lies flat: under `first`, the first thing they are painted under (-1: over everything). That may lie right on the one before it: then words make room for them, and all that is over it with them, and a body is over them from half its height on. */
export declare function lineLevel(things: Thing[], flat: number[], first: number, least: number): number;
export interface Laid {
    x: number;
    y: number;
    x2: number;
    y2: number;
}
type Room = {
    x: number;
    y: number;
    w: number;
    h: number;
};
/** By note: where words of others lie on it, in its box. They are its words: the smallest note under their middle has them. */
export declare function laidOver(entries: Entry[], notes: Map<string, {
    words?: Words | null;
}>): Map<string, Laid>;
/** A note's own words and those laid over it, as one place. */
export declare function wordsWith(own: Room | undefined, laid: Laid | undefined): Room | undefined;
export {};
