/**
 * How everything moves while presenting: one curve, which part of a move each kind of number moves in, and a list of
 * numbers on their way. The shaders work the same curve out for every note (glsl.ts), so a move sends them nothing.
 * Pure.
 */
/** From flat into 3D, from one place in 3D to the next, and back to flat. */
export type Kind = "lift" | "move" | "settle";
/** How long each takes when nobody says, in milliseconds. */
export declare const LENGTH: Record<Kind, number>;
export type Moving = "shadow" | "room" | "pool" | "notes" | "height" | "travel" | "angle" | "links";
/** The part of the move, 0 to 1, in which each moves: light first, then height, then travel; on the way back the other way round. */
export declare const WINDOWS: Record<Kind, Record<Moving, readonly [from: number, to: number]>>;
/** The longest a note waits for the lit ones to rise first, in milliseconds. */
export declare const STAGGER = 180;
/** What a note the light has yet to reach along a link is lit until then, and when in its hop the light reaches it. */
export declare const WAITING_LIGHT = 0.2, REACHED = 0.8;
/** The most hops the light makes; more links share the last. */
export declare const HOPS = 4;
/** The curve, from a to b: it sets out at the speed `v` (what it would cover in the whole time) and lands with none. */
export declare const place: (a: number, b: number, v: number, u: number) => number;
/** Its speed at u, in the same measure as `v`. */
export declare const speed: (a: number, b: number, v: number, u: number) => number;
/** How a move feels: what its clock says once a share of its time has gone, and how fast that clock runs. Soft sets out quickly and lands slowly. */
export type Feel = "smooth" | "soft" | "swoop";
export declare const pace: (feel: Feel | undefined, u: number) => number;
export declare const rate: (feel: Feel | undefined, u: number) => number;
/** A swoop goes back on the way and comes in again: none of it at both ends, all of it in the middle; and its speed. */
export declare const back: (u: number) => number;
export declare const backSpeed: (u: number) => number;
/** Numbers that move by the curve, each in its own time. The time is in milliseconds since the last press. */
export declare class Tracks {
    readonly count: number;
    readonly a: Float64Array;
    readonly b: Float64Array;
    readonly v: Float64Array;
    readonly from: Float64Array;
    readonly long: Float64Array;
    constructor(count: number);
    at(i: number, t: number): number;
    /** How fast the clock they are on runs, against the one they go on to. */
    pace: number;
    /** What it covers in a millisecond now. */
    speedAt(i: number, t: number): number;
    /** There at once. */
    set(i: number, value: number): void;
    /** On to `b` from a place and a speed, between two times. What moves already does not wait. */
    go(i: number, a: number, v: number, b: number, from: number, to: number): void;
    /** From wherever it is at `t` on to `b`; the clock starts again at 0. */
    bend(i: number, t: number, b: number, from: number, to: number): void;
}
