import { auditMesh } from "../audit";
import { needsMeshKernel, refuse } from "../mesh";
import { laid } from "../meshes";
import type { KernelMesh, MeshOptions, SolidModel } from "../types";

export interface MeshNeeds { toleranceMm?: number; format?: string }
/**
 * Whether some solid of the model needs the mesh kernel: a cut or a join that is not resolved exactly, or solids that
 * overlap. For the format 'stl', whose solids are one body, also solids that touch.
 */
export function needsKernel(model: SolidModel, { toleranceMm, format }: MeshNeeds = {}): boolean {
  try { laid(model, { toleranceMm }, format === "stl"); return false; } catch (error) { if (needsMeshKernel(error)) return true; throw error; }
}

/** Every solid of a model as one mesh, for a file that holds one body: what touches or overlaps is one piece. */
export function mergeSolids(model: SolidModel, options: MeshOptions = {}): KernelMesh {
  const { parts, meets } = laid(model, options, true), meshes = parts.map(({ mesh }) => mesh).filter((mesh) => mesh.indices.length);
  if (meets) {
    const whole = options.kernel!.union(meshes), { ok, volume } = auditMesh(whole), sum = (key: "want" | "off") => parts.reduce((all, part) => all + part[key], 0);
    if (!ok || Math.abs(volume - sum("want")) > sum("off")) refuse(model.solids, "The parts of this slate can't be made into one body: some of their edges lie too close to each other. Move them apart or make them overlap more, or make a 3MF file.");
    return whole;
  }
  let vertices = 0;
  const indices = meshes.flatMap((mesh) => { const first = vertices; vertices += mesh.positions.length / 3; return Array.from(mesh.indices, (i) => i + first); });
  const positions = new Float64Array(vertices * 3);
  let at = 0;
  for (const mesh of meshes) { positions.set(mesh.positions, at); at += mesh.positions.length; }
  return { positions, indices: Uint32Array.from(indices) };
}
