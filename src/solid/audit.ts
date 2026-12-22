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
export function auditMesh({ positions, indices }: KernelMesh): MeshAudit {
  const vertices = positions.length / 3;
  let size = 8;
  while (size < indices.length * 2) size *= 2;
  // Each edge by its two vertices, lower first: how many times it is used that way (1) and the other (16).
  const keys = new Float64Array(size).fill(-1), uses = new Uint8Array(size);
  let badEdges = 0, empty = 0, volume = 0, whole = indices.length > 0 && indices.length % 3 === 0;
  for (const value of positions) if (!Number.isFinite(value)) whole = false;
  // About the first vertex, so a slate far from 0, 0 loses no digits.
  const at = (i: number, axis: number) => positions[indices[i] * 3 + axis] - positions[axis];
  for (let t = 0; t + 2 < indices.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = indices[t + e], b = indices[t + ((e + 1) % 3)];
      if (a >= vertices || a === b) { whole = false; continue; }
      const key = Math.min(a, b) * vertices + Math.max(a, b);
      let slot = (Math.imul(Math.min(a, b), 0x9e3779b1) ^ Math.imul(Math.max(a, b), 0x85ebca6b)) >>> 0 & (size - 1);
      while (keys[slot] !== -1 && keys[slot] !== key) slot = (slot + 1) & (size - 1);
      keys[slot] = key;
      const way = a < b ? 1 : 16;
      if ((uses[slot] & (way * 15)) < way * 15) uses[slot] += way;
    }
    const ax = at(t, 0), ay = at(t, 1), az = at(t, 2), bx = at(t + 1, 0), by = at(t + 1, 1), bz = at(t + 1, 2), cx = at(t + 2, 0), cy = at(t + 2, 1), cz = at(t + 2, 2);
    volume += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
    if (!(Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) > 0)) empty++;
  }
  for (let slot = 0; slot < size; slot++) if (keys[slot] !== -1 && uses[slot] !== 17) badEdges++;
  return { ok: whole && !badEdges && !empty && volume > 0, badEdges, empty, volume };
}
