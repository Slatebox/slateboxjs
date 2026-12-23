import type { KernelMesh, MeshOptions, Solid, SolidMesh, SolidModel, StopCode } from "./types";
/** How far, in slate units, a side may be from the curve it stands for. */
export declare function meshTolerance(space: SolidModel["space"], toleranceMm?: number): number;
type Raw = KernelMesh & {
    edges: Uint32Array;
    top: [number, number];
};
/** A mesh, the solid with the same short sides for its curves (bent: it has some), and how much its volume may be off that one's. */
interface Made {
    mesh: Raw;
    solid: Solid;
    off: number;
    volume: number;
    bent: boolean;
}
/** No file is made: which notes, and what to do. */
export declare const refuse: (solids: Array<Pick<Solid, "name" | "noteIds">>, message: string, code?: StopCode) => never;
/** Whether something here was refused only because it was given no kernel. */
export declare const needsMeshKernel: (error: unknown) => boolean;
/** What the kernel gives, with its top faces first and its edges found by angle. */
export declare function finish({ positions, indices }: KernelMesh, top: number): Raw;
/** The direction each triangle faces, three numbers each. */
export declare function faceNormals(positions: ArrayLike<number>, indices: ArrayLike<number>): Float64Array;
/** One solid of the model on its own, whatever else stands where it does: what the view draws. */
export declare const meshSolid: (model: SolidModel, solid: Solid, options?: MeshOptions) => SolidMesh;
/** Every solid, and for each the later ones that take some of its place, with what its volume then is. */
export declare function laid(model: SolidModel, options: MeshOptions, touching?: boolean): {
    meets: boolean;
    parts: {
        mesh: Raw;
        solid: Solid;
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
export {};
