import type { Loop, P, Region, Seg } from "./types";
/** Slate units. */
export declare const NEAR = 1e-7;
export declare const CLEAR = 0.00001;
/** One piece, from vertex u to vertex v. left and right: how many times each operand covers that side. */
export interface Edge {
    seg: Seg;
    u: number;
    v: number;
    left: number[];
    right: number[];
}
export interface Arrangement {
    points: P[];
    edges: Edge[];
}
/** What `work` gives, or null when it met a case it cannot settle. */
export declare function settled<T>(work: () => T): T | null;
export declare const far: (a: P, b: P) => number;
/** The pieces of all operands laid over each other, or null. Regions of one operand may overlap. */
export declare function arrange(operands: Region[][]): Arrangement | null;
/** An edge the way round that a use of it needs. */
export interface Directed {
    seg: Seg;
    u: number;
    v: number;
}
export declare const turnRound: <T extends Directed>(edge: T) => T;
/** The edges at one vertex by angle, counter-clockwise, read a little way out: none crosses another before that. */
export declare function fan(at: number, edges: Directed[]): Directed[];
/** Directed edges with the kept side on their left, as closed loops that visit no vertex twice. */
export declare function trace<T extends Directed>(edges: T[]): T[][];
/** Two pieces that follow each other as one, when they lie on one line or one circle and turn at most `most` in all. */
export declare function join(s: Seg, t: Seg, most: number, dropped?: P[]): Seg | null;
/** A loop with lines on one line and arcs of one circle joined; a whole circle is two halves. */
export declare function joined(loop: Loop): Loop;
/** Closed runs of edges with the kept side on their left, sorted out: each hole goes to the smallest outline round it. */
export declare function nest<T extends Directed>(paths: T[][]): Array<{
    outer: T[];
    holes: T[][];
}>;
/** The edges that bound where `inside` says a side is kept, that side on their left. */
export declare function boundary(edges: Edge[], inside: (cover: number[]) => boolean): Directed[];
export declare const regionsOf: (edges: Directed[]) => Region[];
/** What loops fill that may cross themselves and each other, by how often they go round each place; or null. */
export declare function wound(loops: Loop[], rule: "nonzero" | "evenodd"): Region[] | null;
