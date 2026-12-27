/** A slate as what the view draws: each solid's mesh, and only what changed since the time before. */
import { flattenLoop, loopBounds } from "./geom";
import { solidLayers } from "./layers";
import { meshSolid, needsMeshKernel } from "./mesh";
import { resolveSolids } from "./resolve";
import type { SolidRefusal } from "./refusal";
import { tooMuchIn } from "./words";
import type { Issue, Kernel, Region, Solid, SolidBody, SolidBuild, SolidEngine, SolidMesh, SolidModel, ViewPart } from "./types";

type Vec = [number, number, number];
/** Slate units: how far a side may be from its curve in a coarse build. A quarter of a pixel with the slate at its own size; 0.1 otherwise. */
const COARSE = 0.25;
type Drawn = Required<Pick<ViewPart, "origin" | "shape" | "mesh">>;

/** What a solid's mesh depends on, wherever the solid stands: two with the same words have the same mesh. */
function wordsOf(model: SolidModel, solid: Solid, [x, y, z]: Vec, coarse: boolean): string {
  const round = (value: number) => Math.round(value * 1e4) / 1e4;
  const own = (regions: Region[]) => regions.map(({ outer, holes }) => [outer, ...holes].map((loop) => loop.map((seg) => Object.entries(seg).map(([key, value]) =>
    Array.isArray(value) ? [round(value[0] - x), round(value[1] - y)] : typeof value === "number" ? (key === "r" || key[0] === "r" ? round(value) : Math.round(value * 1e7)) : value))));
  return JSON.stringify([
    model.space.mmPerUnit, coarse, round(solid.thickness), own(solid.regions),
    // The mesh kernel takes a pocket out as the whole hole (mesh.ts), so that is part of the shape.
    solid.pockets.map(({ region, depth, whole }) => [round(depth), own([region]), own(whole ?? [])]),
    solid.crossCuts.map(({ region, z0, z1 }) => [round(z0 - z), round(z1 - z), own([region])]),
  ]);
}

const bodyOf = ({ foot, outline, lays, ...rest }: SolidBody, [x, y]: Vec): ViewPart["body"] => ({ ...rest, outline: outline.map(({ outer }) => flattenLoop(outer, COARSE).map(([a, b]) => [a - x, b - y])) });

/** kernel: how to get the mesh kernel, asked for by the first solid that needs it. Builds one at a time: each is told as what differs from the one before. */
export function solidBuilder(kernel?: () => Promise<Kernel>): SolidEngine["build"] {
  let rev = 0, named = 0, before = new Map<string, ViewPart>();
  const shapes = new Map<string, { shape: string; mesh: Drawn["mesh"] }>();

  const draw = async (model: SolidModel, solid: Solid, issues: Issue[], coarse: boolean): Promise<Drawn | null> => {
    const box = loopBounds(solid.regions.map(({ outer }) => outer));
    if (!box) return null;
    const origin: Vec = [box.min[0], box.min[1], solid.base], words = wordsOf(model, solid, origin, coarse), toleranceMm = coarse ? COARSE * (model.space.mmPerUnit || 1) : undefined, known = shapes.get(words);
    if (known) {
      // The last to be used is the last to be let go.
      shapes.delete(words);
      shapes.set(words, known);
      return { origin, ...known };
    }
    let made: SolidMesh | null = null, why: unknown;
    try { made = meshSolid(model, solid, { toleranceMm }); } catch (error) {
      why = error;
      if (needsMeshKernel(error)) {
        if (!kernel) throw error;
        const ready = await kernel();
        try { made = meshSolid(model, solid, { kernel: ready, toleranceMm }); } catch (problem) { why = problem; }
      }
    }
    if (!made) {
      // One shape that no mesh can be made of: the rest of the slate is still shown.
      issues.push({ code: "too_complex", level: "warn", noteIds: solid.noteIds, message: (why as Partial<SolidRefusal>).issues?.[0]?.message ?? tooMuchIn(`“${solid.name}”`) });
      return null;
    }
    const positions = Float32Array.from(made.positions, (value, i) => value - origin[i % 3]);
    const drawn = { shape: `s${++named}`, mesh: { positions, indices: made.indices, edges: made.edges, top: made.top } };
    shapes.set(words, drawn);
    return { origin, ...drawn };
  };

  return async ({ slate, changed, coarse = false }) => {
    const mine = ++rev, model = resolveSolids(slate, { free: true }), issues = [...model.issues], now = new Map<string, ViewPart>(), parts: ViewPart[] = [];
    for (const solid of model.solids) {
      const drawn = await draw(model, solid, issues, coarse);
      if (!drawn) continue;
      const { id, noteIds, groupId, name, color, surface, base, thickness, auto, restsOn, over, body, keeps } = solid, { mesh, ...at } = drawn;
      const part: ViewPart = { id, noteIds, groupId, name, color, ...(surface && { surface }), base, thickness, auto, restsOn, over, body: body && bodyOf(body, at.origin), keeps, ...at }, old = before.get(id);
      now.set(id, part);
      // Asked for all of it, it sends all of it: whoever asks may be new, or have seen another slate in between.
      if (!changed || old?.shape !== part.shape) parts.push({ ...part, mesh });
      else if (JSON.stringify(old) !== JSON.stringify(part)) parts.push(part);
    }
    const removed = [...before.keys()].filter((id) => !now.has(id)), { cuts, flats, lines, space, bounds } = model;
    before = now;
    // An undo brings a shape back; past this many, the ones not used for longest go.
    for (const words of shapes.keys()) { if (shapes.size <= 200 + 2 * now.size) break; shapes.delete(words); }
    return { rev: mine, parts, removed, cuts, flats, lines, layers: solidLayers(model), issues, space, bounds } satisfies SolidBuild;
  };
}
