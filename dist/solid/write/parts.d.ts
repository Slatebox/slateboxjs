import type { SurfaceKind } from "../body";
import type { Issue, KernelMesh, Rgba, Solid, SolidMesh, SolidModel, WriteOptions } from "../types";
export interface FilePart extends KernelMesh {
    id: string;
    name: string;
    color: Rgba;
    noteIds: string[];
    edges: Uint32Array;
}
/** Millimeters in a slate unit; with no real size a unit counts as one, and the page says so. */
export declare const scaleOf: (model: SolidModel) => number;
/** A vertex moved to where a file can hold it; two ends of a side that land on one place become one. */
export declare function settle<Mesh extends KernelMesh & {
    edges?: Uint32Array;
}>(mesh: Mesh, place: (value: number, axis: number) => number): Mesh;
/** No file is made of a mesh that is open or inside out, or that is another shape than `from` once it is in the file's units. */
export declare function mustBeClosed(mesh: KernelMesh, { name, noteIds }: {
    name?: string;
    noteIds?: string[];
}, from: KernelMesh, scale: number): void;
/** The least corner of some meshes, and the greatest. */
export declare function meshBounds(meshes: KernelMesh[]): {
    min: number[];
    max: number[];
};
/** The solids with anything left of them, checked, in slate units; and a warning for those that lie inside others. */
export declare function partsOf(model: SolidModel, { kernel }: Pick<WriteOptions, "kernel">): {
    parts: Array<SolidMesh & Pick<Solid, "noteIds" | "surface">>;
    bodies: number;
    warnings: Issue[];
};
/** Which normal each corner of each triangle has: sides of one curve shade as one, and a drawn edge stays sharp. */
export declare function shade({ positions, indices, edges }: KernelMesh & {
    edges: Uint32Array;
}): {
    normals: number[];
    corners: Uint32Array;
};
/** From Z up to Y up: a turn, with nothing mirrored. */
export declare const yUp: ([x, y, z]: ArrayLike<number> & Iterable<number>) => [number, number, number];
export declare const madeOf: (surface?: SurfaceKind) => [number, number, number];
/** The part of a color light adds up in, from the sRGB people pick. */
export declare const linear: (value: number) => number;
