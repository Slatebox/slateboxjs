/**
 * The looks of a stage: light and floor, never another style. In all of them a lit note's top keeps exactly the color it
 * has in 2D. The light's shadow takes its share away, the room's dark multiplies what is not the subject, and a pool of
 * light lies on the floor round it. As linear light. Pure.
 */
import type { V3 } from "../camera";
export interface StageLook {
    /** The part of the light that comes from one side, so what its shadow takes away; and how dark a thing is at its foot. */
    share: number;
    contact: number;
    /** What is left of a note out of the light, and how much more of its words, so that they can still be read. */
    dim: V3;
    words: number;
    /** The floor out of the pool of light, and in it, times its own color. */
    floor: V3;
    pool: V3;
    /** A wall turned from the light and one turned to it; at its foot; the floor of a pocket. */
    wall: [number, number];
    foot: number;
    pocket: number;
    /** The light from behind on an edge, and how much of it; the shine on an edge that faces the light. */
    rim: V3;
    back: number;
    shine: number;
    /** Edges drawn as lines in this color: 0 none, 1 whole. */
    line: V3;
    drawn: number;
    /** The light that runs along a link; 1 where it is added to a dark floor, 0 where it is laid over a light one. */
    fire: V3;
    added: number;
    glow: number;
}
/** By name, for a slate with a light and with a dark background. */
export declare const LOOKS: Record<string, {
    light: StageLook;
    dark: StageLook;
}>;
/** The one a shot asks for; a name nobody knows is `day`. With none asked for: `day` when nothing is singled out, then by the slate's own color. */
export declare function lookFor(name: string | undefined, dark: boolean, { singled, held }: {
    singled: boolean;
    held: boolean;
}): StageLook;
declare const ORDER: readonly ["share", "contact", "dim", "words", "floor", "pool", "wall", "foot", "pocket", "rim", "back", "shine", "line", "drawn", "fire", "added", "glow"];
/** A look as a list of numbers, so that one can turn into another, and where each of them is in it. */
export declare const numbersOf: (look: StageLook) => number[];
export declare const LOOK_AT: Record<(typeof ORDER)[number], number>;
export declare const LOOK_SIZE: number;
export {};
