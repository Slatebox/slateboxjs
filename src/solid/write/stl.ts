import { countBodies } from "./bodies";
import type { SolidWriter } from "../types";
import { mergeSolids } from "./merge";
import { meshBounds, mustBeClosed, scaleOf, settle } from "./parts";

/** Binary STL, millimeters: one merged solid, its least corner at 0, 0, 0 (a slicer's bed starts there). */
export const writeStl: SolidWriter = async (model, { kernel }) => {
  const merged = mergeSolids(model, { kernel });
  if (!merged.indices.length) throw new Error("There is nothing solid to write.");
  const { min } = meshBounds([merged]), scale = scaleOf(model);
  const { positions, indices } = settle(merged, (value, axis) => Math.fround((value - min[axis]) * scale));
  mustBeClosed({ positions, indices }, { noteIds: model.solids.flatMap((solid) => solid.noteIds) }, merged, scale);
  const bytes = new Uint8Array(84 + (indices.length / 3) * 50), view = new DataView(bytes.buffer);
  // It must not begin with "solid": some readers take that for the text form.
  bytes.set(new TextEncoder().encode("Slatebox. Units: millimeters."));
  view.setUint32(80, indices.length / 3, true);
  for (let t = 0, at = 84; t < indices.length; t += 3, at += 50) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
    const u = [0, 1, 2].map((k) => positions[b + k] - positions[a + k]), v = [0, 1, 2].map((k) => positions[c + k] - positions[a + k]);
    const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], long = Math.hypot(...normal) || 1;
    normal.forEach((value, k) => view.setFloat32(at + 4 * k, value / long, true));
    [a, b, c].forEach((from, corner) => { for (let k = 0; k < 3; k++) view.setFloat32(at + 12 + corner * 12 + 4 * k, positions[from + k], true); });
  }
  return { bytes, bodies: countBodies({ positions, indices }), warnings: [] };
};
