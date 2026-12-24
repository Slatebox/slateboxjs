/**
 * A part's mesh made ready to draw: normals that are smooth along a curve and sharp at a corner, the edges to draw and
 * what each of them is, and a soft dark hem around its foot. Made once for each `shape` and kept. Pure.
 */
import type { ViewPart } from "../types";

export type PartMesh = NonNullable<ViewPart["mesh"]>;

export const EDGE = { rim: 0, corner: 1, foot: 2, inner: 3, /** The rim of a hole that is deep for its width. */ slot: 4 } as const;
/** Numbers to an edge: a (3), b (3), the way out from the part (2), its kind. */
export const EDGE_SIZE = 9;

export interface Shape {
  key: string;
  /** x, y, z of each vertex. */
  positions: Float32Array;
  /** Normal as three bytes, then how high up the part it is, 0 to 127; under 0 on the wall of a hole that is deep for its width: how much light gets to it (makeShape, `deep`). */
  normals: Int8Array;
  indices: Uint32Array;
  /** EDGE_SIZE numbers each. Rims first. */
  edges: Float32Array;
  /** The hem: x, y, z and how dark (1 at the part, 0 at the outside), in triangles. */
  hem: Float32Array;
  hemIndices: Uint32Array;
  min: [number, number, number];
  max: [number, number, number];
}

const HEM = { least: 3, most: 16, ofThickness: 0.4 };

/** `deep`: the walls of a hole are dark where little light gets in, so a clock's hands are still seen when its face is thicker than they are wide. */
export function makeShape(key: string, mesh: PartMesh, deep = false): Shape {
  const { positions: at, indices } = mesh, vertices = at.length / 3, triangles = indices.length / 3;
  const min: Shape["min"] = [Infinity, Infinity, Infinity], max: Shape["max"] = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < at.length; i++) { const axis = i % 3; min[axis] = Math.min(min[axis], at[i]); max[axis] = Math.max(max[axis], at[i]); }
  if (!vertices) { min.fill(0); max.fill(0); }
  const tall = Math.max(1e-9, max[2] - min[2]);

  // Each triangle's own direction (as long as twice its area), and whether it faces up (1), down (-1) or sideways (0).
  const facing = new Float64Array(triangles * 3), kind = new Int8Array(triangles);
  for (let t = 0; t < triangles; t++) {
    const [a, b, c] = [indices[3 * t] * 3, indices[3 * t + 1] * 3, indices[3 * t + 2] * 3];
    const ux = at[b] - at[a], uy = at[b + 1] - at[a + 1], uz = at[b + 2] - at[a + 2], vx = at[c] - at[a], vy = at[c + 1] - at[a + 1], vz = at[c + 2] - at[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, size = Math.hypot(x, y, z);
    facing.set([x, y, z], 3 * t);
    kind[t] = size && Math.abs(z) > 0.99 * size ? Math.sign(z) : 0;
  }

  const pair = (a: number, b: number) => (a < b ? a * vertices + b : b * vertices + a);
  const sharp = new Set<number>();
  for (let i = 0; i < mesh.edges.length; i += 2) sharp.add(pair(mesh.edges[i], mesh.edges[i + 1]));
  /** Each edge's two sides: triangle * 3 + the corner the edge starts at. */
  const sides = new Map<number, [number, number]>();
  for (let t = 0; t < triangles; t++) for (let i = 0; i < 3; i++) {
    const k = pair(indices[3 * t + i], indices[3 * t + ((i + 1) % 3)]), side = sides.get(k);
    if (side) side[1] = 3 * t + i; else sides.set(k, [3 * t + i, -1]);
  }

  // Corners of sideways triangles that meet at a soft edge share a normal.
  const group = new Int32Array(indices.length).map((_, i) => i);
  const root = (i: number): number => { while (group[i] !== i) i = group[i] = group[group[i]]; return i; };
  const edges: number[][] = [[], [], [], []];
  const feet: Array<[number, number]> = [], standing: number[] = [], rims: number[] = [];
  // Walls that go round together: the outside, or one hole.
  const wallOf = deep ? new Int32Array(triangles).map((_, i) => i) : null;
  const round = (i: number): number => { while (wallOf![i] !== i) i = wallOf![i] = wallOf![wallOf![i]]; return i; };
  for (const [key, [one, other]] of sides) {
    if (other < 0) continue;
    const t = Math.floor(one / 3), u = Math.floor(other / 3), next = (i: number) => 3 * Math.floor(i / 3) + ((i % 3) + 1) % 3;
    if (!kind[t] && !kind[u]) {
      if (wallOf) wallOf[round(t)] = round(u);
      if (!sharp.has(key)) { group[root(one)] = root(next(other)); group[root(next(one))] = root(other); }
      else {
        const a = indices[one] * 3, b = indices[next(one)] * 3;
        const x = facing[3 * t] + facing[3 * u], y = facing[3 * t + 1] + facing[3 * u + 1], size = Math.hypot(x, y) || 1;
        edges[EDGE.corner].push(at[a], at[a + 1], at[a + 2], at[b], at[b + 1], at[b + 2], x / size, y / size, EDGE.corner);
      }
      continue;
    }
    if (kind[t] === kind[u]) continue;
    // A flat face meets a wall. The edge runs as the flat face has it, so the way out is to its right.
    const flat = kind[t] ? one : other, wall = Math.floor((kind[t] ? other : one) / 3), up = kind[Math.floor(flat / 3)];
    const a = indices[flat], b = indices[next(flat)], dx = at[3 * b] - at[3 * a], dy = at[3 * b + 1] - at[3 * a + 1], size = (Math.hypot(dx, dy) || 1) * up;
    const third = [0, 1, 2].map((i) => indices[3 * wall + i]).find((i) => i !== a && i !== b)!;
    const below = at[3 * third + 2] < at[3 * a + 2];
    const which = up > 0 ? (below ? EDGE.rim : EDGE.inner) : EDGE.foot;
    if (which === EDGE.rim) rims.push(wall);
    edges[which].push(at[3 * a], at[3 * a + 1], at[3 * a + 2], at[3 * b], at[3 * b + 1], at[3 * b + 2], dy / size, -dx / size, which);
    // Facing down, the face runs clockwise from above: turned round, the part is on the left.
    if (which === EDGE.foot && at[3 * a + 2] - min[2] < 1e-3 * tall) { feet.push([b, a]); standing.push(wall); }
  }

  // How open each hole is, from its foot's area and the way round it (a hole's foot runs the other way round).
  const open = new Map<number, number>();
  if (wallOf) {
    const loops = new Map<number, { area: number; round: number }>();
    feet.forEach(([a, b], i) => {
      const of = round(standing[i]), loop = loops.get(of) ?? { area: 0, round: 0 };
      loop.area += (at[3 * a] * at[3 * b + 1] - at[3 * b] * at[3 * a + 1]) / 2;
      loop.round += Math.hypot(at[3 * b] - at[3 * a], at[3 * b + 1] - at[3 * a + 1]);
      loops.set(of, loop);
    });
    for (const [of, { area, round: way }] of loops) if (area < 0) { const wide = (-4 * area) / way, light = wide / (wide + tall); if (light < 0.4) open.set(of, light); }
    // The light along its two rims would meet over it: they show once it is chosen, as its foot does.
    if (open.size) rims.forEach((wall, i) => { if (open.has(round(wall))) edges[EDGE.rim][i * EDGE_SIZE + 8] = EDGE.slot; });
  }

  const sum = new Float64Array(indices.length * 3);
  for (let i = 0; i < indices.length; i++) { const t = Math.floor(i / 3), r = root(i); for (let k = 0; k < 3; k++) sum[3 * r + k] += facing[3 * t + k]; }
  const positions: number[] = [], normals: number[] = [], out = new Uint32Array(indices.length), known = new Map<string, number>();
  for (let i = 0; i < indices.length; i++) {
    const t = Math.floor(i / 3), r = root(i), v = indices[i] * 3, from = kind[t] ? null : r;
    let nx = 0, ny = 0, nz: number = kind[t];
    if (from !== null) { const size = Math.hypot(sum[3 * r], sum[3 * r + 1], sum[3 * r + 2]) || 1; nx = sum[3 * r] / size; ny = sum[3 * r + 1] / size; nz = sum[3 * r + 2] / size; }
    const high = (at[v + 2] - min[2]) / tall, light = open.size && !kind[t] ? open.get(round(t)) : undefined;
    const bytes = [nx, ny, nz, light === undefined ? high : -Math.max(0.01, light * (0.6 + high))].map((n) => Math.round(n * 127)), name = `${indices[i]},${bytes}`;
    let place = known.get(name);
    if (place === undefined) {
      known.set(name, (place = positions.length / 3));
      positions.push(at[v], at[v + 1], at[v + 2]);
      normals.push(...bytes);
    }
    out[i] = place;
  }
  const { hem, hemIndices } = makeHem(at, feet, Math.min(HEM.most, Math.max(HEM.least, tall * HEM.ofThickness)));
  return {
    key, positions: new Float32Array(positions), normals: new Int8Array(normals), indices: out,
    edges: new Float32Array(edges.flat()), hem, hemIndices, min, max,
  };
}

/** A strip outside each loop of the foot, `wide` across, its corners drawn to a point (never past 2 x). */
function makeHem(at: ArrayLike<number>, feet: Array<[number, number]>, wide: number) {
  const next = new Map<number, number>(), before = new Map<number, number>();
  for (const [a, b] of feet) { next.set(a, b); before.set(b, a); }
  const vertices: number[] = [], indices: number[] = [], start = new Map<number, number>();
  const out = (a: number, b: number): [number, number] => {
    const x = at[3 * b] - at[3 * a], y = at[3 * b + 1] - at[3 * a + 1], size = Math.hypot(x, y) || 1;
    return [y / size, -x / size];
  };
  // A small hole's hem stays well inside it.
  const width = new Map<number, number>();
  for (const first of next.keys()) {
    if (width.has(first)) continue;
    let area = 0;
    const loop: number[] = [];
    for (let v: number | undefined = first; v !== undefined && !width.has(v); v = next.get(v)) {
      const b = next.get(v) ?? first;
      loop.push(v);
      width.set(v, 0);
      area += (at[3 * v] * at[3 * b + 1] - at[3 * b] * at[3 * v + 1]) / 2;
    }
    const w = area < 0 ? Math.min(wide, 0.3 * Math.sqrt(-area)) : Math.min(wide, 0.5 * Math.sqrt(area));
    for (const v of loop) width.set(v, w);
  }
  for (const v of next.keys()) {
    const a = out(before.get(v) ?? v, v), b = out(v, next.get(v)!), x = a[0] + b[0], y = a[1] + b[1], size = x * x + y * y;
    const reach = (2 / Math.max(0.5, size)) * width.get(v)!;
    start.set(v, vertices.length / 4);
    vertices.push(at[3 * v], at[3 * v + 1], at[3 * v + 2], 1, at[3 * v] + x * reach, at[3 * v + 1] + y * reach, at[3 * v + 2], 0);
  }
  for (const [a, b] of feet) { const i = start.get(a)!, j = start.get(b); if (j !== undefined) indices.push(i, i + 1, j + 1, i, j + 1, j); }
  return { hem: new Float32Array(vertices), hemIndices: new Uint32Array(indices) };
}
