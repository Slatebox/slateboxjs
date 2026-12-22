/**
 * Solids as closed meshes. Most are built directly: the outlines of a solid and its pockets part its plan into faces of
 * one height each; every face is a cap at that height and one on the floor, and every outline is a wall between the two
 * heights beside it. All of them take their points from the same rings, so the mesh is closed by its making. Only what
 * that cannot say (outlines that cross or touch, and solids that overlap) goes through the mesh kernel.
 */
import { auditMesh } from "./audit";
import { loopArea } from "./geom";
import { SolidRefusal } from "./refusal";
import { boxesMeet, boxOf, loopLength, relation, surrounds } from "./loops";
import { areaOf, inside, noded, outlineOf, ringOf, ringsOf, snap, turned, type Ring } from "./rings";
import { triangulate } from "./triangulate";
import type { Kernel, KernelMesh, Loop, MeshOptions, P, Region, Solid, SolidMesh, SolidModel, StopCode } from "./types";
import { extentOf, volumeOf } from "./volume";
import { TOO_MANY, tooMuchIn } from "./words";
import { spend, TOO_MUCH, within } from "./work";

/** Slate units: heights closer than this are one height. */
const LEVEL = 1e-6;
/** How finely curves are cut at most: past rooms at 10 mm a unit nobody sees the difference, and a file would only grow. */
const FINEST = 0.002;

/** How far, in slate units, a side may be from the curve it stands for. */
export function meshTolerance(space: SolidModel["space"], toleranceMm?: number): number {
  const { mmPerUnit } = space;
  return Math.max(FINEST, mmPerUnit ? (toleranceMm ?? 0.02) / mmPerUnit : toleranceMm ?? 0.1);
}

type Raw = KernelMesh & { edges: Uint32Array; top: [number, number] };

interface Pit { rings: Ring[]; depth: number }

/** One region or several, with pits in their top, as one mesh; null when their outlines meet in a way it cannot say. */
function build(regions: Ring[][], pits: Pit[], base: number, thickness: number): Raw | null {
  // An outline two of them share (a pocket about a hole) is one wall.
  const rings: Ring[] = [];
  for (const ring of [...regions.flat(), ...pits.flatMap((pit) => pit.rings)]) {
    if (!rings.some((other) => sameRing(ring, other))) rings.push(areaOf(ring) > 0 ? ring : turned(ring));
  }
  const pitted = new Set(pits.flatMap((pit) => pit.rings));
  for (let i = 0; i < rings.length; i++) for (let j = 0; j < i; j++) {
    if ((regions.length > 1 || pitted.size) && boxesMeet(rings[i].box, rings[j].box, LEVEL) && !relation(outlineOf(rings[i]), outlineOf(rings[j]), LEVEL).clear) return null;
  }
  const order = rings.map((ring, i) => ({ i, area: areaOf(ring) })).sort((a, b) => a.area - b.area);
  if (!order.length || order[0].area <= 0) return null;
  const parent = rings.map(() => -1);
  order.forEach(({ i }, n) => {
    for (let k = n + 1; k < order.length; k++) {
      const outer = rings[order[k].i];
      if (boxesMeet(outer.box, rings[i].box) && surrounds(outlineOf(outer), outlineOf(rings[i]), LEVEL)) { parent[i] = order[k].i; return; }
    }
  });
  const children: number[][] = rings.map(() => []);
  parent.forEach((p, i) => { if (p >= 0) children[p].push(i); });

  const heightAt = (p: P): number => {
    if (!regions.some((region) => inside(region, p))) return 0;
    const deepest = Math.max(0, ...pits.filter((pit) => inside(pit.rings, p)).map((pit) => pit.depth));
    return deepest > thickness - LEVEL ? 0 : thickness - deepest;
  };
  const heights: number[] = [], faces: Array<{ rings: number[]; triangles: Uint32Array }> = [];
  for (let i = 0; i < rings.length; i++) {
    const members = [i, ...children[i]], outlines = members.map((r) => (r === i ? rings[r].points : turned(rings[r]).points));
    const triangles = triangulate(outlines);
    if (!triangles) return null;
    faces.push({ rings: members, triangles });
    heights.push(heightAt(middle(outlines.flat(), triangles)));
  }

  const positions: number[] = [], indices: number[] = [], edges: number[] = [], levels = new Map<string, number>();
  const bottom = snap(base), at = (height: number) => (height ? snap(base + height) : bottom);
  /** The first vertex of a ring at a height. */
  const row = (ring: number, height: number): number => {
    const key = `${ring} ${height}`, found = levels.get(key);
    if (found !== undefined) return found;
    const first = positions.length / 3, z = at(height);
    for (const p of rings[ring].points) positions.push(p[0], p[1], z);
    levels.set(key, first);
    return first;
  };
  const cap = (face: number, height: number, up: boolean) => {
    const { rings: members, triangles } = faces[face];
    const vertices = members.flatMap((ring, k) => {
      const first = row(ring, height), n = rings[ring].points.length;
      return Array.from({ length: n }, (_, i) => first + (k ? n - 1 - i : i));
    });
    for (let t = 0; t < triangles.length; t += 3) {
      const [a, b, c] = [triangles[t], triangles[t + 1], triangles[t + 2]].map((v) => vertices[v]);
      if (up) indices.push(a, b, c); else indices.push(a, c, b);
    }
  };
  const tops = faces.map((_, i) => i).filter((i) => heights[i]).sort((a, b) => heights[b] - heights[a]);
  tops.forEach((face) => { if (heights[face] === thickness) cap(face, thickness, true); });
  const top = indices.length;
  tops.forEach((face) => { if (heights[face] !== thickness) cap(face, heights[face], true); cap(face, 0, false); });
  rings.forEach((ring, i) => {
    const within = heights[i], beyond = parent[i] < 0 ? 0 : heights[parent[i]];
    if (within === beyond) return;
    const low = row(i, Math.min(within, beyond)), high = row(i, Math.max(within, beyond)), n = ring.points.length;
    for (let a = 0; a < n; a++) {
      const b = (a + 1) % n;
      if (within > beyond) indices.push(low + a, low + b, high + b, low + a, high + b, high + a);
      else indices.push(low + a, high + b, low + b, low + a, high + a, high + b);
      edges.push(low + a, low + b, high + a, high + b);
      if (ring.corners[a]) edges.push(low + a, high + a);
    }
  });
  const mesh = { positions: Float64Array.from(positions), indices: Uint32Array.from(indices), edges: Uint32Array.from(edges), top: [0, top] as [number, number] };
  return auditMesh(mesh).ok ? mesh : null;
}

const sameRing = (a: Ring, b: Ring): boolean => {
  if (a.points.length !== b.points.length || !a.box.every((v, i) => Math.abs(v - b.box[i]) <= LEVEL)) return false;
  const near = (p: P, q: P) => Math.abs(p[0] - q[0]) <= LEVEL && Math.abs(p[1] - q[1]) <= LEVEL, n = a.points.length;
  return b.points.some((q, start) => near(a.points[0], q) && [1, -1].some((way) => a.points.every((p, i) => near(p, b.points[(((start + way * i) % n) + n) % n]))));
};

/** A point well inside a face: the middle of its largest triangle. */
function middle(points: P[], triangles: Uint32Array): P {
  let best = 0, at: P = points[0];
  for (let t = 0; t < triangles.length; t += 3) {
    const [a, b, c] = [points[triangles[t]], points[triangles[t + 1]], points[triangles[t + 2]]];
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (area > best) { best = area; at = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]; }
  }
  return at;
}

// ─── The last check ──────────────────────────────────────────────────

/** A mesh, the solid with the same short sides for its curves (bent: it has some), and how much its volume may be off that one's. */
interface Made { mesh: Raw; solid: Solid; off: number; volume: number; bent: boolean }

/** No file is made: which notes, and what to do. */
export const refuse = (solids: Array<Pick<Solid, "name" | "noteIds">>, message: string, code: StopCode = "too_complex"): never => {
  throw new SolidRefusal([{ code, level: "stop", noteIds: [...new Set(solids.flatMap(({ noteIds }) => noteIds))], message }]);
};
const tooMany = (solids: Solid[]) => refuse(solids, solids.length > 1 ? TOO_MANY : tooMuchIn(`“${solids[0].name}”`));
const tooClose = (solid: Solid) => refuse([solid], `“${solid.name}” can't be made exactly: some of its edges lie too close to each other. Move the hole or the note nearest an edge.`);

/** What one mesh may take (work.ts), and how many cuts the kernel makes in one solid, at some 3 ms each. */
const MOST_WORK = 1e8, MOST_CUTS = 2000;
/** What `task` gives, with a fresh allowance of work; when it takes more, no file is made of `solids`. */
const inTime = <T>(solids: Solid[], task: () => T): T => (within(MOST_WORK, () => ({ is: task() })) ?? tooMany(solids)).is;

/** Slate units: how far a place in a mesh may be from the one its outline gives. */
const EXACT = 1e-6;
/** The most a mesh may be off the volume of its outlines: its whole surface moved by EXACT. A hole of 2 units, the smallest note, is a hundred times that. */
const slack = ({ regions, pockets, crossCuts, thickness }: Pick<Solid, "regions" | "pockets" | "crossCuts" | "thickness">) => EXACT * [...regions, ...pockets.map((pit) => pit.region), ...crossCuts.map((cut) => cut.region)].reduce((sum, { outer, holes }) =>
  sum + 2 * Math.abs(loopArea(outer)) + thickness * [outer, ...holes].reduce((long, each) => long + loopLength(each), 0), 1);

/** The solid with the sides its mesh has; null when they are not the outlines'. */
function sided(solid: Solid, tolerance: number): Pick<Made, "solid" | "bent"> | null {
  let good = true, bent = false;
  const loop = (each: Loop): Loop => {
    const ring = ringOf(each, tolerance), out: Loop = ring ? outlineOf(ring)[0].outer : [], curved = each.some(({ k }) => k !== "L");
    bent ||= curved;
    // The sides themselves are held to the outline they stand for.
    good &&= Math.abs(loopArea(each) - loopArea(out)) <= slack({ regions: [{ outer: each, holes: [] }], pockets: [], crossCuts: [], thickness: 1 }) + (curved ? tolerance * loopLength(out) : 0);
    return out;
  };
  const region = ({ outer, holes }: Region): Region => ({ outer: loop(outer), holes: holes.map(loop) }), cut = <T extends { region: Region }>(all: T[]) => all.map((one) => ({ ...one, region: region(one.region) }));
  const out = { ...solid, regions: solid.regions.map(region), pockets: cut(solid.pockets), crossCuts: cut(solid.crossCuts) };
  return good ? { solid: out, bent } : null;
}
/** `mesh` when it is closed and holds what the outlines say, not a part more or less; else null. off: what is known to differ. */
function proved(mesh: Raw | null, sides: ReturnType<typeof sided>, off = 0): Made | null {
  if (!mesh || !sides) return null;
  const { solid } = sides;
  const { ok, volume } = auditMesh(mesh), room = slack(solid) + off;
  return (ok || !mesh.indices.length) && [false, true].some((slices) => Math.abs(volume - volumeOf(solid, [], slices)) <= room) ? { mesh, ...sides, off, volume } : null;
}

/** A solid without the kernel, or null. Outlines closer together than a side is off its curve need finer sides. */
function direct(solid: Solid, tolerance: number): Made | null {
  if (solid.crossCuts.length) return null;
  for (const finer of [1, 16, 256]) {
    const cut = tolerance / finer;
    const made = proved(build(solid.regions.map((region) => ringsOf(region, cut)), solid.pockets.map((pit) => ({ rings: ringsOf(pit.region, cut), depth: pit.depth })), solid.base, solid.thickness), sided(solid, cut));
    if (made) return made;
    if (solid.regions.concat(solid.pockets.map((pit) => pit.region)).every((region) => [region.outer, ...region.holes].every((loop) => loop.every((seg) => seg.k === "L")))) break;
  }
  return null;
}

const noKernel = (name: string) => Object.assign(new Error(`"${name}" needs the 3D kernel: pass one from loadKernel().`), { name: "NeedsKernel" });
/** Whether something here was refused only because it was given no kernel. */
export const needsMeshKernel = (error: unknown): boolean => (error as Error)?.name === "NeedsKernel";

/** A solid through the kernel: whole outlines put together, then every hole taken out as a block of its own. */
function throughKernel(solid: Solid, tolerance: number, kernel: Kernel): Made | null {
  const top = solid.base + solid.thickness, block = (rings: Ring[], z: number, z2: number) => {
    const made = rings.length ? build([rings], [], z, z2 - z) ?? build([noded(rings, LEVEL)], [], z, z2 - z) : null;
    return made ? [made] : [];
  };
  const single = (loop: Loop) => { const ring = ringOf(loop, tolerance); return ring ? [ring] : []; };
  // What no block can be made of is left out here, and the check of the volume then refuses the whole.
  const prisms = (region: Region, z: number, z2: number): KernelMesh[] => {
    const whole = block(ringsOf(region, tolerance), z, z2);
    if (whole.length || !region.holes.length) return whole;
    // Holes that touch the outline: the outline first, then each hole out of it.
    return block(single(region.outer), z, z2).map((outer) => kernel.subtract(outer, region.holes.flatMap((hole) => block(single(hole), z - 1, z2 + 1))));
  };
  const whole = solid.regions.flatMap((region) => prisms(region, solid.base, top));
  if (!whole.length) return null;
  const out = [
    // A pocket is stored as what is left of its hole beside other holes and the edge. The whole hole cuts cleaner.
    ...solid.pockets.flatMap((pit) => (pit.whole ?? [pit.region]).flatMap((region) => prisms(region, top - pit.depth, top + 1))),
    ...solid.crossCuts.flatMap((cut) => prisms(cut.region, cut.z0 <= solid.base + LEVEL ? solid.base - 1 : cut.z0, cut.z1 >= top - LEVEL ? top + 1 : cut.z1)),
  ];
  // A curve that a pocket keeps only part of has its sides elsewhere than the whole one: each is off by what they cut away.
  const sides = sided(solid, tolerance), off = sides ? solid.pockets.reduce((sum, pit, i) => sum + 2 * pit.depth * [pit.region.outer, ...pit.region.holes].reduce((all, loop, n) =>
    all + Math.abs(loopArea(loop) - loopArea([sides.solid.pockets[i].region.outer, ...sides.solid.pockets[i].region.holes][n])), 0), 0) : 0;
  const done = proved(finish(kernel.subtract(whole.length > 1 ? kernel.union(whole) : whole[0], out), snap(top)), sides, off);
  return done && trimmed(done, solid, tolerance, kernel);
}
/** Whether a mesh is as long and as wide as the check says the solid is. */
function reaches({ mesh: { positions } }: Made, solid: Solid, tolerance: number): boolean {
  const extent = extentOf(solid), room = 2 * tolerance, has = (k: number, past: (v: number) => boolean) => positions.some((v, i) => i % 3 === k && past(v));
  return !extent || [0, 1].every((k) => has(k, (v) => v <= extent.min[k] + room) && has(k, (v) => v >= extent.max[k] - room));
}
/** Where a hole's curve only touches the note's, their short sides can leave a splinter between them, far from the rest: what stands past the size the check gives is taken off. */
function trimmed(done: Made, solid: Solid, tolerance: number, kernel: Kernel): Made {
  const extent = extentOf(solid), { positions } = done.mesh;
  if (!extent) return done;
  const min = [...extent.min, solid.base], max = [...extent.max, solid.base + extent.high], room = 2 * tolerance;
  if (positions.every((v, i) => v >= min[i % 3] - room && v <= max[i % 3] + room)) return done;
  const box = (by: number, foot: number, top: number) => {
    const [x, y, x2, y2] = [min[0] - by, min[1] - by, max[0] + by, max[1] + by], at: P[] = [[x, y], [x2, y], [x2, y2], [x, y2]];
    return build([[ringOf(at.map((a, i) => ({ k: "L", a, b: at[(i + 1) % 4] })), tolerance)!]], [], foot, top - foot)!;
  };
  const far = 1e5, mesh = finish(kernel.subtract(done.mesh, [kernel.subtract(box(far, min[2] - 2, max[2] + far), [box(0, min[2] - 3, max[2])])]), snap(solid.base + solid.thickness)), { ok, volume } = auditMesh(mesh);
  return ok && volume > 0 ? { ...done, mesh, volume, off: done.off + done.volume - volume } : done;
}

/** What the kernel gives, with its top faces first and its edges found by angle. */
export function finish({ positions, indices }: KernelMesh, top: number): Raw {
  const flat = (t: number) => [0, 1, 2].every((k) => Math.abs(positions[indices[t + k] * 3 + 2] - top) <= LEVEL);
  const first: number[] = [], rest: number[] = [];
  for (let t = 0; t < indices.length; t += 3) (flat(t) ? first : rest).push(indices[t], indices[t + 1], indices[t + 2]);
  const sorted = Uint32Array.from([...first, ...rest]), normals = faceNormals(positions, sorted), n = positions.length / 3;
  const seen = new Map<number, number>(), edges: number[] = [];
  for (let t = 0; t < sorted.length; t += 3) for (let e = 0; e < 3; e++) {
    const a = sorted[t + e], b = sorted[t + ((e + 1) % 3)], key = Math.min(a, b) * n + Math.max(a, b), other = seen.get(key);
    if (other === undefined) { seen.set(key, t); continue; }
    if (normals[t] * normals[other] + normals[t + 1] * normals[other + 1] + normals[t + 2] * normals[other + 2] < 0.86) edges.push(a, b);
  }
  return { positions, indices: sorted, edges: Uint32Array.from(edges), top: [0, first.length] };
}

/** The direction each triangle faces, three numbers each. */
export function faceNormals(positions: ArrayLike<number>, indices: ArrayLike<number>): Float64Array {
  const out = new Float64Array(indices.length);
  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
    const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, long = Math.hypot(x, y, z) || 1;
    out[t] = x / long; out[t + 1] = y / long; out[t + 2] = z / long;
  }
  return out;
}

/** Pairs of solids, by their place in the list, that share some space; with `touching`, also those that only touch (false). */
function meeting(parts: Made[], tolerance: number, touching = false): Array<[a: number, b: number, share: boolean]> {
  const out: ReturnType<typeof meeting> = [], sorted = parts.map(({ solid, bent }, i) => ({ i, solid, bent, box: boxOf(solid.regions) })).filter(({ solid }) => solid.regions.length).sort((a, b) => a.box[0] - b.box[0]);
  sorted.forEach(({ i, solid: a, bent, box }, n) => {
    for (let k = n + 1; k < sorted.length && sorted[k].box[0] <= box[2] + LEVEL; k++) {
      const { i: j, solid: b, bent: other, box: next } = sorted[k], shared = Math.min(a.base + a.thickness, b.base + b.thickness) - Math.max(a.base, b.base);
      if ((touching ? shared < -LEVEL : shared <= LEVEL) || !boxesMeet(box, next, LEVEL)) continue;
      spend(1000);
      // Sides of one curve cut in two ways run over each other a little.
      const share = shared > LEVEL && relation(a.regions, b.regions, bent || other ? tolerance * 1.5 : LEVEL).overlap;
      if (share || (touching && (({ overlap, clear }) => overlap || !clear)(relation(a.regions, b.regions, LEVEL)))) out.push([Math.min(i, j), Math.max(i, j), share]);
    }
  });
  return out;
}

const named = (solid: Solid, mesh: Raw): SolidMesh => ({ id: solid.id, name: solid.name, color: solid.color, ...mesh });

/** One solid as a mesh that holds what its outlines say. Throws SolidRefusal where none does. */
function made(model: SolidModel, solid: Solid, { toleranceMm, kernel }: MeshOptions, drawn = false): Made {
  const tolerance = meshTolerance(model.space, toleranceMm), plain = inTime([solid], () => direct(solid, tolerance));
  if (plain) return plain;
  if (!kernel) throw noKernel(solid.name);
  if (solid.crossCuts.length > MOST_CUTS) tooMany([solid]);
  let short: Made | undefined;
  for (const finer of [1, 4, 16]) {
    // What the kernel says of a shape it cannot take is for us, not for people.
    const cut = inTime([solid], () => { try { return throughKernel(solid, tolerance / finer, kernel); } catch (error) { if (error === TOO_MUCH) throw error; return null; } });
    // Where curves meet at a narrow angle their short sides meet before them: closer sides reach nearer the tip. On a screen nobody sees it.
    if (cut && (drawn || finer > 1 || reaches(cut, solid, tolerance))) return cut;
    short = cut ?? short;
  }
  return short ?? tooClose(solid);
}
/** One solid of the model on its own, whatever else stands where it does: what the view draws. */
export const meshSolid = (model: SolidModel, solid: Solid, options: MeshOptions = {}): SolidMesh => named(solid, made(model, solid, options, true).mesh);

/** Every solid, and for each the later ones that take some of its place, with what its volume then is. */
export function laid(model: SolidModel, options: MeshOptions, touching = false) {
  const parts = model.solids.map((solid) => made(model, solid, options)), later = new Map<number, Made[]>();
  return inTime(model.solids, () => {
    const pairs = meeting(parts, meshTolerance(model.space, options.toleranceMm), touching);
    if (pairs.length > MOST_CUTS) tooMany(model.solids);
    for (const [i, j, share] of pairs) if (share) later.set(i, [...(later.get(i) ?? []), parts[j]]);
    if (pairs.length && !options.kernel) throw noKernel(model.solids[pairs[0][0]].name);
    return {
      meets: pairs.length > 0,
      parts: parts.map((part, i) => {
        const over = later.get(i) ?? [], want = over.length ? volumeOf(part.solid, over.map(({ solid }) => solid)) : part.volume;
        return { ...part, over, want, off: [part, ...over].reduce((sum, { solid, off }) => sum + off + slack(solid), 0) };
      }),
    };
  });
}

/**
 * One closed mesh per solid, in the order of model.solids. Throws when the model needs a kernel and none is given. Where
 * solids overlap, the one painted later keeps the place; one with nothing left has no triangles.
 */
export const meshSolids = (model: SolidModel, options: MeshOptions = {}): SolidMesh[] => laid(model, options).parts.map(({ mesh, solid, over, want, off }) => {
  const left = over.length ? finish(options.kernel!.subtract(mesh, over.map((other) => other.mesh)), snap(solid.base + solid.thickness)) : mesh, { ok, volume } = auditMesh(left);
  if ((left.indices.length && !ok) || !(Math.abs(volume - want) <= off)) tooClose(solid);
  return named(solid, left);
});
