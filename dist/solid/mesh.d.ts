import type { KernelMesh, MeshOptions, Solid, SolidMesh, SolidModel, StopCode } from "./types";
/** Slate units: heights closer than this are one height. */
export declare const LEVEL = 0.000001;
/** How far, in slate units, a side may be from the curve it stands for. */
export declare function meshTolerance(space: SolidModel["space"], toleranceMm?: number): number;
type Raw = KernelMesh & {
    edges: Uint32Array;
    top: [number, number];
};
/** A mesh, the solid with the same short sides for its curves (bent: it has some), and how much its volume may be off that one's. */
export interface Made {
    mesh: Raw;
    solid: Solid;
    off: number;
    volume: number;
    bent: boolean;
}
/** No file is made: which notes, and what to do. */
export declare const refuse: (solids: Array<Pick<Solid, "name" | "noteIds">>, message: string, code?: StopCode) => never;
export declare const tooMany: (solids: Solid[]) => never;
export declare const tooClose: (solid: Solid) => never;
/** The most cuts one solid, or one file, is worked out with. */
export declare const MOST_CUTS = 2000;
/** What `task` gives, with a fresh allowance of work; when it takes more, no file is made of `solids`. */
export declare const inTime: <T>(solids: Solid[], task: () => T) => T;
/** The most a mesh may be off the volume of its outlines: its whole surface moved by EXACT. A hole of 2 units, the smallest note, is a hundred times that. */
export declare const slack: ({ regions, pockets, crossCuts, thickness }: Pick<Solid, "regions" | "pockets" | "crossCuts" | "thickness">) => number;
export declare const noKernel: (name: string) => Error & {
    name: string;
};
/** Whether something here was refused only because it was given no kernel. */
export declare const needsMeshKernel: (error: unknown) => boolean;
/** What the kernel gives, with its top faces first and its edges found by angle. */
export declare function finish({ positions, indices }: KernelMesh, top: number): Raw;
/** The direction each triangle faces, three numbers each. */
export declare function faceNormals(positions: ArrayLike<number>, indices: ArrayLike<number>): Float64Array;
export declare const named: (solid: Solid, mesh: Raw) => SolidMesh;
/** One solid as a mesh that holds what its outlines say. Throws SolidRefusal where none does. */
export declare function made(model: SolidModel, solid: Solid, { toleranceMm, kernel }: MeshOptions, drawn?: boolean): Made;
/** One solid of the model on its own, whatever else stands where it does: what the view draws. */
export declare const meshSolid: (model: SolidModel, solid: Solid, options?: MeshOptions) => SolidMesh;
export {};
