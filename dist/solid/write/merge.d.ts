import type { KernelMesh, MeshOptions, SolidModel } from "../types";
export interface MeshNeeds {
    toleranceMm?: number;
    format?: string;
}
/**
 * Whether some solid of the model needs the mesh kernel: a cut or a join that is not resolved exactly, or solids that
 * overlap. For the format 'stl', whose solids are one body, also solids that touch.
 */
export declare function needsKernel(model: SolidModel, { toleranceMm, format }?: MeshNeeds): boolean;
/** Every solid of a model as one mesh, for a file that holds one body: what touches or overlaps is one piece. */
export declare function mergeSolids(model: SolidModel, options?: MeshOptions): KernelMesh;
