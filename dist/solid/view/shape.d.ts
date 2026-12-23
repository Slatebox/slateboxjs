/**
 * A part's mesh made ready to draw: normals that are smooth along a curve and sharp at a corner, the edges to draw and
 * what each of them is, and a soft dark hem around its foot. Made once for each `shape` and kept. Pure.
 */
import type { ViewPart } from "../types";
export type PartMesh = NonNullable<ViewPart["mesh"]>;
export declare const EDGE: {
    readonly rim: 0;
    readonly corner: 1;
    readonly foot: 2;
    readonly inner: 3;
};
/** Numbers to an edge: a (3), b (3), the way out from the part (2), its kind. */
export declare const EDGE_SIZE = 9;
export interface Shape {
    key: string;
    /** x, y, z of each vertex. */
    positions: Float32Array;
    /** Normal as three bytes, then how high up the part it is, 0 to 127. */
    normals: Int8Array;
    indices: Uint32Array;
    /** EDGE_SIZE numbers each. Rims first. */
    edges: Float32Array;
    /** The hem: x, y, z and how dark (1 at the part, 0 at the outside), in triangles. */
    hem: Float32Array;
    hemIndices: Uint32Array;
    min: [number, number, number];
    max: [number, number, number];
}
export declare function makeShape(key: string, mesh: PartMesh): Shape;
