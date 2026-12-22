import { safeId } from "../escape";
import type { SolidWriter } from "../types";
import { numberText } from "../units";
import { meshBounds, mustBeClosed, partsOf, scaleOf, settle, shade, yUp } from "./parts";
import { zip } from "./zip";

/** OBJ and MTL in a zip: meters, Y up, one named object and one material per part. */
export const writeObj: SolidWriter = async (model, { kernel, name, savedAt }) => {
  const { parts, bodies, warnings } = partsOf(model, { kernel }), { min, max } = meshBounds(parts), scale = scaleOf(model) / 1000;
  const zero = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, min[2]], file = safeId(name, undefined, "slate"), used = new Set<string>();
  const row = (word: string, values: number[], decimals: number) => `${word} ${values.map((value) => numberText(value, decimals)).join(" ")}`;
  const obj = ["# Slatebox. Units: meters, Y up.", `mtllib ${file}.mtl`], mtl = ["# Slatebox"];
  let vertices = 1, facings = 1;
  for (const part of parts) {
    const id = safeId(part.name, used), mesh = settle(part, (value, axis) => Math.round((value - zero[axis]) * scale * 1e9) / 1e9), { positions, indices } = mesh;
    mustBeClosed(mesh, part, part, scale);
    const { normals, corners } = shade(mesh), [r, g, b, a] = part.color;
    mtl.push(`newmtl ${id}`, row("Kd", [r, g, b], 6), "Ks 0 0 0", row("d", [a], 6), "illum 1");
    obj.push(`o ${id}`, `usemtl ${id}`);
    for (let v = 0; v < positions.length; v += 3) obj.push(row("v", yUp(positions.subarray(v, v + 3)), 9));
    for (let n = 0; n < normals.length; n += 3) obj.push(row("vn", yUp(normals.slice(n, n + 3)), 6));
    for (let t = 0; t < indices.length; t += 3) obj.push(`f ${[t, t + 1, t + 2].map((c) => `${indices[c] + vertices}//${corners[c] + facings}`).join(" ")}`);
    vertices += positions.length / 3;
    facings += normals.length / 3;
  }
  const text = new TextEncoder();
  return { bytes: zip([[`${file}.obj`, text.encode(obj.join("\n") + "\n")], [`${file}.mtl`, text.encode(mtl.join("\n") + "\n")]], { savedAt }), bodies, warnings };
};
