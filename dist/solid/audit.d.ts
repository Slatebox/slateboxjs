import type { KernelMesh } from "./types";
export interface MeshAudit {
    /** Every edge is in exactly two triangles, once each way, no triangle is empty, and the volume is more than 0. */
    ok: boolean;
    /** Edges that are not. */
    badEdges: number;
    /** Triangles with no area. */
    empty: number;
    /** In slate units cubed; more than 0 when the triangles face out. */
    volume: number;
}
/** Our own check of a mesh, made before any file is written from it. */
export declare function auditMesh({ positions, indices }: KernelMesh): MeshAudit;
