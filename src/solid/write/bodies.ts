import type { KernelMesh } from "../types";

/**
 * How many separate pieces a closed mesh is, by the triangles that share vertices. A hollow inside a piece is a shell
 * that faces in: it is part of the piece and is not counted.
 */
export function countBodies({ positions, indices }: KernelMesh): number {
  const parent = Uint32Array.from({ length: positions.length / 3 }, (_, i) => i);
  const root = (i: number) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  for (let t = 0; t < indices.length; t += 3) for (const next of [t + 1, t + 2]) parent[root(indices[next])] = root(indices[t]);
  const volumes = new Map<number, number>();
  const at = (i: number, axis: number) => positions[indices[i] * 3 + axis] - positions[axis];
  for (let t = 0; t < indices.length; t += 3) {
    const shell = root(indices[t]);
    volumes.set(shell, (volumes.get(shell) ?? 0) + at(t, 0) * (at(t + 1, 1) * at(t + 2, 2) - at(t + 1, 2) * at(t + 2, 1)) -
      at(t, 1) * (at(t + 1, 0) * at(t + 2, 2) - at(t + 1, 2) * at(t + 2, 0)) + at(t, 2) * (at(t + 1, 0) * at(t + 2, 1) - at(t + 1, 1) * at(t + 2, 0)));
  }
  return [...volumes.values()].filter((volume) => volume > 0).length;
}
