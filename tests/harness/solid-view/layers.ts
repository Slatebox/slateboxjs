/** The stand-in engine's layers: a frame with everything that stands on it. src/solid/layers.ts has the real rule. */
import type { SolidLayer, SolidModel } from "../../../src/solid/types";
import { loopBounds } from "../../../src/solid/geom";

interface LayerPart {
  id: string;
  noteIds: string[];
  name: string;
  restsOn?: string;
  min: [number, number, number];
  max: [number, number, number];
}
interface Layer { id: string; name: string; solidIds: string[]; noteIds: string[] }
/** Everything that stands in no frame. */
const GROUND = "#ground";

/** Which frame each part stands in. */
function frames(parts: LayerPart[]): Map<string, string> {
  const byId = new Map(parts.map((p) => [p.id, p])), holds = new Set(parts.map((p) => p.restsOn).filter(Boolean)), found = new Map<string, string>();
  for (const part of parts) {
    let at = part;
    for (let i = 0; at.restsOn && byId.has(at.restsOn) && i < 1000; i++) at = byId.get(at.restsOn)!;
    found.set(part.id, holds.has(at.id) ? at.id : GROUND);
  }
  return found;
}

/** The layers from the bottom up: what is linked to stands below what links to it, then what is lower on the slate. */
function layersOf(parts: LayerPart[], links: Array<{ from: string; to: string }>): Layer[] {
  const of = frames(parts), layers = new Map<string, Layer & { y: number }>(), layerOfNote = new Map<string, string>();
  for (const part of [...parts].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    const id = of.get(part.id)!;
    let layer = layers.get(id);
    if (!layer) layers.set(id, (layer = { id, name: id === GROUND ? "Ground" : parts.find((p) => p.id === id)!.name, solidIds: [], noteIds: [], y: Infinity }));
    layer.solidIds.push(part.id);
    layer.noteIds.push(...part.noteIds);
    layer.y = Math.min(layer.y, part.min[1]);
    for (const note of part.noteIds) layerOfNote.set(note, id);
  }
  const net = new Map<string, number>();
  for (const { from, to } of links) {
    const a = layerOfNote.get(from), b = layerOfNote.get(to);
    if (!a || !b || a === b) continue;
    net.set(`${a}\n${b}`, (net.get(`${a}\n${b}`) ?? 0) + 1);
    net.set(`${b}\n${a}`, (net.get(`${b}\n${a}`) ?? 0) - 1);
  }
  const left = [...layers.values()], order: Layer[] = [];
  while (left.length) {
    // Leans on the fewest of those not placed yet.
    const leans = new Map(left.map((a) => [a, left.reduce((sum, b) => sum + Math.max(0, net.get(`${a.id}\n${b.id}`) ?? 0), 0)]));
    left.sort((a, b) => leans.get(a)! - leans.get(b)! || a.y - b.y || (a.id < b.id ? -1 : 1));
    const { y: _y, ...layer } = left.shift()!;
    order.push(layer);
  }
  return order;
}

/** How far each layer goes at spread 1: over one middle, with clear air between. */
function placeLayers(layers: Layer[], parts: LayerPart[]): Map<string, [number, number, number]> {
  const byId = new Map(parts.map((p) => [p.id, p])), moves = new Map<string, [number, number, number]>();
  const boxes = layers.map((layer) => {
    const box = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
    for (const id of layer.solidIds) { const p = byId.get(id)!; for (const i of [0, 1, 2]) { box.min[i] = Math.min(box.min[i], p.min[i]); box.max[i] = Math.max(box.max[i], p.max[i]); } }
    return box;
  });
  if (layers.length < 2) { for (const layer of layers) moves.set(layer.id, [0, 0, 0]); return moves; }
  const middle = [0, 1].map((i) => (Math.min(...boxes.map((b) => b.min[i])) + Math.max(...boxes.map((b) => b.max[i]))) / 2);
  const air = Math.max(80, 0.35 * Math.max(...boxes.map((b) => Math.sqrt((b.max[0] - b.min[0]) * (b.max[1] - b.min[1])))));
  let z = Math.min(0, boxes[0].min[2]);
  layers.forEach((layer, i) => {
    const box = boxes[i];
    moves.set(layer.id, [middle[0] - (box.min[0] + box.max[0]) / 2, middle[1] - (box.min[1] + box.max[1]) / 2, z - box.min[2]]);
    z += box.max[2] - box.min[2] + air;
  });
  return moves;
}

/** middles: where each note's middle is, y up. */
export function simpleLayers(model: SolidModel, links: Array<{ from: string; to: string }>, middles: Map<string, [number, number]>): SolidLayer[] {
  const parts = model.solids.map((s) => { const box = loopBounds(s.regions.map((r) => r.outer))!; return { ...s, min: [...box.min, s.base] as [number, number, number], max: [...box.max, s.base + s.thickness] as [number, number, number] }; });
  const layers = layersOf(parts, links), moves = placeLayers(layers, parts);
  for (const cut of model.cuts) layers.find((l) => l.solidIds.includes(cut.solidIds[0]))?.noteIds.push(cut.noteId);
  for (const { noteId } of model.flats) {
    const [x, y] = middles.get(noteId) ?? [NaN, NaN], on = parts.find((p) => layers.some((l) => l.id === p.id) && x >= p.min[0] && x <= p.max[0] && y >= p.min[1] && y <= p.max[1]);
    layers.find((l) => l.id === (on?.id ?? GROUND))?.noteIds.push(noteId);
  }
  return layers.map((layer) => ({ ...layer, apart: moves.get(layer.id)! }));
}
