/** What the mesh writers share: parts in a file's own units and exactness, shading, and the check before anything leaves. */
import { auditMesh } from "../audit";
import { countBodies } from "./bodies";
import { faceNormals } from "../mesh";
import { meshSolids } from "../meshes";
import { SolidRefusal } from "../refusal";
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
export const scaleOf = (model: SolidModel): number => model.space.mmPerUnit ?? 1;

/** A vertex moved to where a file can hold it; two ends of a side that land on one place become one. */
export function settle<Mesh extends KernelMesh & { edges?: Uint32Array }>(mesh: Mesh, place: (value: number, axis: number) => number): Mesh {
  const positions = mesh.positions.map((value, i) => place(value, i % 3)), n = positions.length / 3;
  const parent = Uint32Array.from({ length: n }, (_, i) => i);
  const root = (i: number) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  let joined = false;
  for (let t = 0; t < mesh.indices.length; t++) {
    const a = mesh.indices[t], b = mesh.indices[t % 3 === 2 ? t - 2 : t + 1];
    if ([0, 1, 2].every((axis) => positions[a * 3 + axis] === positions[b * 3 + axis]) && root(a) !== root(b)) { parent[root(a)] = root(b); joined = true; }
  }
  if (!joined) return { ...mesh, positions };
  const number = new Map<number, number>(), kept: number[] = [];
  const renumber = (i: number) => {
    const at = root(i);
    if (!number.has(at)) { number.set(at, kept.length / 3); kept.push(positions[at * 3], positions[at * 3 + 1], positions[at * 3 + 2]); }
    return number.get(at)!;
  };
  const indices: number[] = [], edges: number[] = [];
  for (let t = 0; t < mesh.indices.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => renumber(mesh.indices[t + k]));
    if (a !== b && b !== c && c !== a) indices.push(a, b, c);
  }
  for (let e = 0; e < (mesh.edges?.length ?? 0); e += 2) {
    const [a, b] = [renumber(mesh.edges![e]), renumber(mesh.edges![e + 1])];
    if (a !== b) edges.push(a, b);
  }
  const settled = { ...mesh, positions: Float64Array.from(kept), indices: Uint32Array.from(indices), ...(mesh.edges ? { edges: Uint32Array.from(edges) } : {}) };
  return auditMesh(settled).badEdges ? { ...mesh, positions } : settled;
}

/** The most of a part that the places a file can hold may take from it or add to it. */
const LOST = 1e-3;
/** No file is made of a mesh that is open or inside out, or that is another shape than `from` once it is in the file's units. */
export function mustBeClosed(mesh: KernelMesh, { name = "The print", noteIds = [] }: { name?: string; noteIds?: string[] }, from: KernelMesh, scale: number): void {
  const { badEdges, volume } = auditMesh(mesh), whole = auditMesh(from).volume * scale ** 3;
  if (badEdges || !(volume > 0) || Math.abs(volume / whole - 1) > LOST) throw new SolidRefusal([{ code: "too_complex", level: "stop", noteIds, message: `“${name}” did not come out closed at this size, so no file was made. Make the drawing larger in real life, or its smallest details simpler.` }]);
}

/** The least corner of some meshes, and the greatest. */
export function meshBounds(meshes: KernelMesh[]): { min: number[]; max: number[] } {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const { positions } of meshes) for (let i = 0; i < positions.length; i++) {
    if (positions[i] < min[i % 3]) min[i % 3] = positions[i];
    if (positions[i] > max[i % 3]) max[i % 3] = positions[i];
  }
  return { min, max };
}

/** The solids with anything left of them, checked, in slate units; and a warning for those that lie inside others. */
export function partsOf(model: SolidModel, { kernel }: Pick<WriteOptions, "kernel">): { parts: Array<SolidMesh & Pick<Solid, "noteIds" | "surface">>; bodies: number; warnings: Issue[] } {
  const all = meshSolids(model, { kernel }).map((mesh, i) => ({ ...mesh, noteIds: model.solids[i].noteIds, surface: model.solids[i].surface }));
  const parts = all.filter((part) => part.indices.length), lost = all.filter((part) => !part.indices.length);
  if (!parts.length) throw new Error("There is nothing solid to write.");
  return {
    parts,
    bodies: parts.reduce((sum, part) => sum + countBodies(part), 0),
    warnings: lost.length ? [{
      code: "solids_overlap", level: "warn", noteIds: lost.flatMap((part) => part.noteIds),
      message: `${lost.map((part) => `"${part.name}"`).join(", ")} ${lost.length > 1 ? "lie" : "lies"} wholly inside another part, so ${lost.length > 1 ? "they are" : "it is"} not in this file.`,
    }] : [],
  };
}

/** Which normal each corner of each triangle has: sides of one curve shade as one, and a drawn edge stays sharp. */
export function shade({ positions, indices, edges }: KernelMesh & { edges: Uint32Array }): { normals: number[]; corners: Uint32Array } {
  const n = positions.length / 3, key = (a: number, b: number) => Math.min(a, b) * n + Math.max(a, b), faces = faceNormals(positions, indices);
  const sharp = new Set<number>(), open = new Map<number, number>();
  for (let e = 0; e < edges.length; e += 2) sharp.add(key(edges[e], edges[e + 1]));
  const parent = Uint32Array.from({ length: indices.length }, (_, i) => i);
  const root = (i: number) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  for (let c = 0; c < indices.length; c++) {
    const next = c % 3 === 2 ? c - 2 : c + 1, side = key(indices[c], indices[next]);
    if (sharp.has(side)) continue;
    const other = open.get(side);
    if (other === undefined) { open.set(side, c); continue; }
    // The other triangle runs the side the other way.
    const beyond = other % 3 === 2 ? other - 2 : other + 1;
    parent[root(c)] = root(beyond);
    parent[root(next)] = root(other);
  }
  const sums = new Map<number, [number, number, number]>();
  for (let c = 0; c < indices.length; c++) {
    const t = c - (c % 3), [a, b, d] = [indices[c] * 3, indices[t + ((c + 1) % 3)] * 3, indices[t + ((c + 2) % 3)] * 3];
    const u = [0, 1, 2].map((k) => positions[b + k] - positions[a + k]), v = [0, 1, 2].map((k) => positions[d + k] - positions[a + k]);
    const angle = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (Math.hypot(...u) * Math.hypot(...v) || 1))));
    const sum = sums.get(root(c)) ?? [0, 0, 0];
    for (let k = 0; k < 3; k++) sum[k] += faces[t + k] * angle;
    sums.set(root(c), sum);
  }
  const normals: number[] = [], number = new Map<number, number>();
  for (const [group, sum] of sums) {
    const long = Math.hypot(...sum);
    number.set(group, normals.length / 3);
    normals.push(...(long > 1e-9 ? sum.map((v) => v / long) : [0, 0, 1]));
  }
  return { normals, corners: indices.map((_, c) => number.get(root(c))!) };
}

/** From Z up to Y up: a turn, with nothing mirrored. */
export const yUp = ([x, y, z]: ArrayLike<number> & Iterable<number>): [number, number, number] => [x, z, -y + 0];
/** What a part is made of, for the files that know it (GLB and USDZ): how much of a metal, how rough, how much of its color stays. */
const MADE: Partial<Record<string, [metallic: number, roughness: number, solid: number]>> = { glossy: [0, 0.15, 1], glass: [0, 0.05, 0.4], metal: [1, 0.3, 1] };
export const madeOf = (surface?: SurfaceKind) => MADE[surface!] ?? [0, 0.8, 1];

/** The part of a color light adds up in, from the sRGB people pick. */
export const linear = (value: number): number => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
