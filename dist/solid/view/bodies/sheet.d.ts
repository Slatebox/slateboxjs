import type { P } from "../../types";
import { type V } from "./rings";
/** A finished surface, in the note's own frame: from its middle, y up, before its turn. */
export interface Skin {
    positions: Float32Array;
    /** Normal as three bytes, then how high up the body it is, 0 to 127. */
    normals: Int8Array;
    /** Where in the note's picture each point takes its color from. */
    pic: Float32Array;
    /** How far inside the outline, and 1 where words or a picture lie: that place keeps the exact color it has in 2D. */
    rim: Float32Array;
    indices: Uint32Array;
    /** As Shape's (../shape.ts). */
    edges: Float32Array;
    min: V;
    max: V;
}
export declare class Sheet {
    readonly at: number[];
    readonly pic: number[];
    readonly rim: number[];
    readonly tri: number[];
    readonly edges: number[];
    /** inn: how far inside the outline; seat: 1 where words lie; px, py: where its color comes from. */
    add(x: number, y: number, z: number, inn?: number, seat?: number, px?: number, py?: number): number;
    /** `from`: where those points take their color. */
    row(points: P[], z: number | ((p: P, i: number) => number), inn?: number, seat?: number, from?: P[]): number[];
    /** Between two rows of as many points, the outer (lower) one first. */
    loft(a: number[], b: number[], open?: boolean): void;
    /** A flat face. down: seen from below. */
    cap(rows: number[][], points: P[][], down?: boolean): boolean;
    /** An outline as an edge to draw. rim: it carries the border. */
    line(points: P[], z: (i: number) => number, kind?: number): void;
    /** The area it covers, seen from above. */
    covers(): number;
    /** crease: faces that meet at less than so many degrees look like one. */
    skin(crease: number): Skin;
}
export interface Plate {
    from?: number;
    to: number;
    round: number;
    steps: number;
    rim?: number; /** The border's width: the top gets a row of points there. */
    border?: number;
    seat?: number; /** Its underside, for the dark under a note that floats. */
    under?: boolean;
    careful?: boolean; /** How far inside its outline a wall takes its color. */
    dip?: number;
}
/**
 * A plate with round edges on some rings, holes with theirs. The edge is as round as fits, up to `round`: tried at half
 * and half again, and sharp in the end. → the rings of its top, or null when its top could not be cut
 */
export declare function plate(sheet: Sheet, rings: P[][], { from, to, round, steps, rim, border, seat, under, careful, dip }: Plate): P[][] | null;
/** Every outline with its own holes: a hole belongs to the smallest outline round it. */
export declare function grouped(rings: P[][]): number[][];
