import { plainName } from "../escape";
import { lineMesh } from "../lineMesh";
import { finish, meshTolerance } from "../mesh";
import type { SurfaceKind } from "../body";
import type { KernelMesh, Rgba, SolidWriter } from "../types";
import { linear, madeOf, meshBounds, mustBeClosed, partsOf, scaleOf, settle, shade, yUp } from "./parts";

const round = (value: number) => Math.round(value * 1e9) / 1e9 + 0;

/** GLB (glTF 2.0): meters, Y up, one named node per part, colors in linear light, the lines beside them. */
export const writeGlb: SolidWriter = async (model, { kernel, name, lines = true }) => {
  const { parts, bodies, warnings } = partsOf(model, { kernel }), { min, max } = meshBounds(parts), scale = scaleOf(model) / 1000;
  // The slate's middle over 0, 0 and its lowest part on the floor: where a scene puts a new model.
  const zero = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, min[2]];
  const chunks: Uint8Array[] = [], bufferViews: object[] = [], accessors: object[] = [], materials: object[] = [], colors = new Map<string, number>();
  let length = 0;
  const store = (data: Float32Array | Uint16Array | Uint32Array, target: number) => {
    const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    bufferViews.push({ buffer: 0, byteOffset: length, byteLength: bytes.length, target });
    chunks.push(bytes, new Uint8Array((4 - (bytes.length % 4)) % 4));
    length += bytes.length + ((4 - (bytes.length % 4)) % 4);
    return bufferViews.length - 1;
  };
  const material = (color: Rgba, surface?: SurfaceKind) => {
    const key = color.join() + surface, found = colors.get(key);
    if (found !== undefined) return found;
    const [metallicFactor, roughnessFactor, clear] = madeOf(surface), alpha = color[3] * clear, rgb = color.slice(0, 3).map((v) => round(linear(v)));
    materials.push({
      pbrMetallicRoughness: { baseColorFactor: [...rgb, round(alpha)], metallicFactor, roughnessFactor },
      ...(surface === "glow" ? { emissiveFactor: rgb } : {}),
      ...(alpha < 1 ? { alphaMode: "BLEND" } : {}),
    });
    colors.set(key, materials.length - 1);
    return materials.length - 1;
  };
  /** A mesh as one primitive: its own origin at `from`, a vertex for each way it faces. */
  const primitive = (mesh: KernelMesh & { edges: Uint32Array; surface?: SurfaceKind }, from: number[], color: Rgba, label: string) => {
    const local = settle(mesh, (value, axis) => Math.fround((value - from[axis]) * scale));
    mustBeClosed(local, { name: label }, mesh, scale);
    const { normals, corners } = shade(local), number = new Map<string, number>(), places: number[] = [], facing: number[] = [];
    const indices = Array.from(local.indices, (vertex, c) => {
      const key = `${vertex} ${corners[c]}`;
      let at = number.get(key);
      if (at === undefined) {
        number.set(key, (at = places.length / 3));
        places.push(...yUp(local.positions.subarray(vertex * 3, vertex * 3 + 3)));
        facing.push(...yUp(normals.slice(corners[c] * 3, corners[c] * 3 + 3)));
      }
      return at;
    });
    const count = places.length / 3, box = meshBounds([{ positions: Float64Array.from(places), indices: local.indices }]);
    accessors.push(
      { bufferView: store(Float32Array.from(places), 34962), componentType: 5126, count, type: "VEC3", min: box.min, max: box.max },
      { bufferView: store(Float32Array.from(facing), 34962), componentType: 5126, count, type: "VEC3" },
      // 65535 itself means "start again", so it is never an index.
      { bufferView: store(count < 65535 ? Uint16Array.from(indices) : Uint32Array.from(indices), 34963), componentType: count < 65535 ? 5123 : 5125, count: indices.length, type: "SCALAR" },
    );
    const at = accessors.length;
    return { attributes: { POSITION: at - 3, NORMAL: at - 2 }, indices: at - 1, material: material(color, mesh.surface) };
  };
  const nodes: object[] = [], meshes: object[] = [];
  for (const part of parts) {
    const box = meshBounds([part]), from = [(box.min[0] + box.max[0]) / 2, (box.min[1] + box.max[1]) / 2, box.min[2]], label = plainName(part.name);
    meshes.push({ name: label, primitives: [primitive(part, from, part.color, part.name)] });
    nodes.push({ name: label, mesh: meshes.length - 1, translation: yUp(from.map((v, k) => (v - zero[k]) * scale)).map(round), extras: { noteIds: part.noteIds } });
  }
  if (lines) {
    const primitives = model.lines.flatMap((line) => {
      const mesh = lineMesh(line, meshTolerance(model.space) * 2);
      return mesh.indices.length ? [primitive(finish(mesh, NaN), zero, line.color as Rgba, "A line")] : [];
    });
    if (primitives.length) { meshes.push({ name: "Lines", primitives }); nodes.push({ name: "Lines", mesh: meshes.length - 1 }); }
  }
  const text = new TextEncoder().encode(JSON.stringify({
    asset: { version: "2.0", generator: "slateboxjs" }, scene: 0, scenes: [{ name: plainName(name, "Slate"), nodes: nodes.map((_, i) => i) }],
    nodes, meshes, materials, accessors, bufferViews, buffers: [{ byteLength: length }],
  }));
  const padded = Math.ceil(text.length / 4) * 4, bytes = new Uint8Array(28 + padded + length), view = new DataView(bytes.buffer);
  [0x46546c67, 2, bytes.length, padded, 0x4e4f534a].forEach((value, i) => view.setUint32(i * 4, value, true));
  bytes.fill(0x20, 20, 20 + padded).set(text, 20);
  view.setUint32(20 + padded, length, true);
  view.setUint32(24 + padded, 0x004e4942, true);
  let at = 28 + padded;
  for (const chunk of chunks) { bytes.set(chunk, at); at += chunk.length; }
  return { bytes, bodies, warnings };
};
