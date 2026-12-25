import { type Made } from "./mesh";
import type { MeshOptions, SolidMesh, SolidModel } from "./types";
/** Every solid, and for each the later ones that take some of its place, with what its volume then is. */
export declare function laid(model: SolidModel, options: MeshOptions, touching?: boolean): {
    meets: boolean;
    parts: {
        mesh: import("./types").KernelMesh & {
            edges: Uint32Array;
            top: [number, number];
        };
        solid: import("./types").Solid;
        volume: number;
        bent: boolean;
        over: Made[];
        want: number;
        off: number;
    }[];
};
/**
 * One closed mesh per solid, in the order of model.solids. Throws when the model needs a kernel and none is given. Where
 * solids overlap, the one painted later keeps the place; one with nothing left has no triangles.
 */
export declare const meshSolids: (model: SolidModel, options?: MeshOptions) => SolidMesh[];
