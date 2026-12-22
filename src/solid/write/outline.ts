import { loopBounds } from "../geom";
import { GROUND_LAYER, solidLayers } from "../layers";
import type { SolidLayer, SolidModel } from "../types";
import { formatSize, lengthNumber, numberText } from "../units";
import { count, oneLine, sentence } from "../words";

/**
 * Where everything moves when the layers are `spread` (0 to 1) apart: by note id and by solid id. A line's two ends move
 * with the notes at them.
 */
export function layerShifts(layers: SolidLayer[], spread: number): Map<string, [number, number, number]> {
  const by = Math.max(0, Math.min(1, spread || 0));
  return new Map(layers.flatMap(({ solidIds, noteIds, apart }) => [...noteIds, ...solidIds].map((id) => [id, apart.map((move) => move * by) as [number, number, number]] as const)));
}

/** The slate in plain words, layer by layer from the bottom up: for people and agents who can't see the picture. */
export function outlineSolids(model: SolidModel): string {
  const { solids, cuts, flats, lines, space, bounds } = model, scale = space.mmPerUnit;
  const size = (x: number, y: number, z: number) => (scale === null ? `${[x, y, z].map((side) => numberText(side, 1)).join(" x ")} units` : formatSize({ x: x * scale, y: y * scale, z: z * scale }, space.unit));
  const long = (value: number) => (scale === null ? `${numberText(value, 1)} units` : `${lengthNumber(value * scale, space.unit)} ${space.unit}`);
  if (!solids.length) return "Nothing on this slate is solid.";
  const names = new Map<string, string>([...flats.map(({ noteId, name }) => [noteId, name ?? noteId] as const), ...cuts.map(({ noteId, name }) => [noteId, name ?? `hole ${noteId}`] as const), ...solids.flatMap(({ noteIds, name }) => noteIds.map((id) => [id, name] as const))]);
  const links = (ids: string[], end: 0 | 1) => lines.filter(({ ends }) => ends && ids.includes(ends[end]) && !ids.includes(ends[1 - end])).map(({ ends, label }) => names.get(ends![1 - end]) + (label ? ` (${oneLine(label)})` : ""));
  const layers = solidLayers(model), out = [
    `${count(solids.length, "part")} in ${count(layers.length, "layer")}, ${size(bounds.max[0] - bounds.min[0], bounds.max[1] - bounds.min[1], bounds.max[2] - bounds.min[2])} over all.${scale === null ? " No real size yet." : ""}`,
  ];
  const byId = new Map(solids.map((solid) => [solid.id, solid])), tell = (ids: string[]) => { const to = links(ids, 0), from = links(ids, 1); return (to.length ? `; links to ${to.join(", ")}` : "") + (from.length ? `; linked from ${from.join(", ")}` : ""); };
  layers.forEach((layer, i) => {
    const own = layer.solidIds.map((id) => byId.get(id)!), where = layers.length < 2 ? "" : i === 0 ? ", the lowest" : i === layers.length - 1 ? ", the highest" : "";
    out.push("", `Layer ${i + 1}${where}: ${layer.id === GROUND_LAYER ? "the ground" : layer.name}`);
    for (const solid of own) {
      const box = loopBounds(solid.regions.map(({ outer }) => outer))!, on = byId.get(solid.restsOn ?? "");
      const holes = cuts.filter(({ solidIds }) => solidIds.includes(solid.id)), deep = holes.filter(({ depth }) => depth !== null);
      out.push(`- ${solid.name}: ${size(box.max[0] - box.min[0], box.max[1] - box.min[1], solid.thickness)}${on ? `, on ${on.name}` : solid.base ? `, raised ${long(solid.base)}` : ""}` +
        (holes.length ? `, ${count(holes.length, "hole")}${deep.length ? ` (${deep.length} not all the way through)` : ""}` : "") + tell(solid.noteIds));
    }
    for (const { noteId, name, reason } of flats) if (name && layer.noteIds.includes(noteId) && reason !== "hidden" && reason !== "not_exportable") out.push(`- ${sentence(name)}: flat${tell([noteId])}`);
  });
  return out.join("\n");
}
