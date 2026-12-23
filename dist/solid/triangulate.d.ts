import type { P } from "./types";
/** rings: the outer one counter-clockwise, then holes clockwise. Triangles count points through the rings in order. */
export declare function triangulate(rings: P[][]): Uint32Array | null;
