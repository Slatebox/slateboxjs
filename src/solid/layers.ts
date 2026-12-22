/** A slate's layers: which notes lift together, in what order, and how far apart. Pure. */
import { loopBounds } from "./geom";
import { AUTO_THICKNESS } from "./resolve";
import type { Solid, SolidLayer, SolidModel } from "./types";

/** The ground layer's id: no note can have it. */
export const GROUND_LAYER = "#ground";
/** Clear air between two layers, as a share of the largest one's size. */
const AIR = 0.35;

/** A stable order for text: the same everywhere, whatever the reader's language. */
/** The order of two names. */
export const before = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/**
 * The layers, from the bottom up. A layer is a note that holds other solids and that nothing holds, with everything that
 * stands on it. Everything else is the ground layer, always the lowest; it is left out when it is empty. What is linked
 * to stands below what links to it (most of the links between two layers decide); between layers that no link orders, the
 * one higher on the slate stands higher. The order of the notes changes nothing.
 */
export function solidLayers(model: SolidModel): SolidLayer[] {
  const solids = new Map(model.solids.map((solid) => [solid.id, solid]));
  const root = (solid: Solid): Solid => { const under = solids.get(solid.restsOn ?? solid.over ?? ""); return under ? root(under) : solid; };
  const holding = new Set(model.solids.filter(({ restsOn, over }) => restsOn ?? over).map((solid) => root(solid).noteIds.join("\n")));
  const layers = new Map<string, SolidLayer & { solids: Solid[] }>(), layerOf = new Map<string, string>(), idOf = new Map<string, string>();
  const layer = (id: string, name: string) => { if (!layers.has(id)) layers.set(id, { id, name, solidIds: [], noteIds: [], apart: [0, 0, 0], solids: [] }); return layers.get(id)!; };
  for (const solid of model.solids) {
    // A drawing is several solids of one note: all of them go with the first.
    const top = root(solid), key = top.noteIds.join("\n"), frame = holding.has(key);
    if (frame && !idOf.has(key)) idOf.set(key, model.solids.find((each) => each.noteIds.join("\n") === key)!.id);
    const id = frame ? idOf.get(key)! : GROUND_LAYER, into = layer(id, frame ? top.name : "Ground");
    into.solidIds.push(solid.id);
    into.solids.push(solid);
    for (const note of solid.noteIds) { layerOf.set(solid.id, id); if (!layerOf.has(`note ${note}`)) into.noteIds.push(note); layerOf.set(`note ${note}`, id); }
  }
  for (const { noteId, on } of [...model.cuts.map(({ noteId, solidIds }) => ({ noteId, on: solidIds[0] })), ...model.flats.map(({ noteId, restsOn }) => ({ noteId, on: restsOn }))]) {
    const id = (on && layerOf.get(on)) || GROUND_LAYER;
    layer(id, "Ground").noteIds.push(noteId);
    layerOf.set(`note ${noteId}`, id);
  }

  // net[a][b]: how many more lines run from a to b than back.
  const net = new Map<string, number>(), key = (a: string, b: string) => a + "\n" + b;
  for (const { ends } of model.lines) {
    const [a, b] = (ends ?? []).map((id) => layerOf.get(`note ${id}`));
    if (!a || !b || a === b) continue;
    net.set(key(a, b), (net.get(key(a, b)) ?? 0) + 1);
    net.set(key(b, a), (net.get(key(b, a)) ?? 0) - 1);
  }
  const boxes = new Map([...layers.values()].map((each) => [each.id, loopBounds(each.solids.flatMap(({ regions }) => regions.map(({ outer }) => outer)))]));
  const left = [...layers.values()].filter(({ id }) => id !== GROUND_LAYER), out = layers.has(GROUND_LAYER) ? [layers.get(GROUND_LAYER)!] : [];
  while (left.length) {
    // The next one up links to none of those left; in a ring of links, the one that does so least.
    const links = (a: SolidLayer) => left.reduce((sum, b) => sum + Math.max(0, net.get(key(a.id, b.id)) ?? 0), 0);
    const next = left.map((each) => ({ each, links: links(each), y: boxes.get(each.id)?.max[1] ?? -Infinity })).sort((a, b) => a.links - b.links || a.y - b.y || before(a.each.id, b.each.id))[0].each;
    out.push(next);
    left.splice(left.indexOf(next), 1);
  }

  // Fully apart: each over the same middle, with clear air under it.
  const { min, max } = model.bounds, middle = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2];
  const air = Math.max(2 * AUTO_THICKNESS, AIR * Math.max(0, ...[...boxes.values()].map((box) => (box ? Math.sqrt((box.max[0] - box.min[0]) * (box.max[1] - box.min[1])) : 0))));
  let z = 0;
  return out.map(({ solids: own, ...each }, i) => {
    const box = boxes.get(each.id), low = Math.min(...own.map(({ base }) => base)), high = Math.max(...own.map(({ base, thickness }) => base + thickness));
    if (!box || out.length < 2) return each;
    if (!i) z = low;
    const apart: SolidLayer["apart"] = [middle[0] - (box.min[0] + box.max[0]) / 2, middle[1] - (box.min[1] + box.max[1]) / 2, z - low];
    z += high - low + air;
    return { ...each, apart };
  });
}
