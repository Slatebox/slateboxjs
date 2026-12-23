import type { KernelMesh } from "../types";
/**
 * How many separate pieces a closed mesh is, by the triangles that share vertices. A hollow inside a piece is a shell
 * that faces in: it is part of the piece and is not counted.
 */
export declare function countBodies({ positions, indices }: KernelMesh): number;
