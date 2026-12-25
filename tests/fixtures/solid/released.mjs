/**
 * Slates as people had them before notes could stand as bodies, and what the engine of that time put in their files.
 * released.json was written by its own built files: node tests/fixtures/solid/released.mjs <the dist of slateboxjs 4.3.1>.
 * Never write it again with a later engine: a file changes only when its owner chooses so.
 */
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const CYLINDER = "M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z", NODE = "M0 20L80 20L80 100L0 100ZM0 20L20 0L100 0L80 20ZM80 20L100 0L100 80L80 100Z";
const n = (id, x, y, width, height, more = {}) => ({ options: { id, text: id, xPos: x, yPos: y, width, height, shape: "rectangle", vectorPath: "rectangle", borderWidth: 0, backgroundColor: "#7c9cc4", fontSize: 18, ...more }, relationships: { associations: [] } });
const as = (shape) => ({ shape, vectorPath: shape }), db = as(CYLINDER), round = as("ellipse"), hole = { ...round, solidKind: "cut" };
const real = { space3d: { v: 1, mmPerUnit: 0.5, unit: "mm" } }, thick = { space3d: { v: 1, mmPerUnit: 0.5, unit: "mm", thickness: 10 } };
export const CASES = {
  "a size, a drawn cylinder": [real, [n("A", 0, 0, 100, 140, db)]],
  "a size and a slate's thickness, a drawn cylinder": [thick, [n("A", 0, 0, 100, 140, db)]],
  "a size, a drawn cylinder with a thickness": [real, [n("A", 0, 0, 100, 140, { ...db, solidThickness: 12 })]],
  "a size, a drawn cylinder with a hole": [real, [n("A", 0, 0, 100, 140, db), n("H", 40, 60, 20, 20, hole)]],
  "a size, a plate with a hole that a talk shows as a drum": [thick, [n("Plate", 0, 0, 300, 120, { solidForm: "drum metal" }), n("H", 20, 20, 20, 20, hole)]],
  "a size, a drawn cylinder that a talk shows as a drum": [thick, [n("A", 0, 0, 100, 140, { ...db, solidForm: "drum" })]],
  "a size, a circle that a talk shows as a drum": [thick, [n("A", 0, 0, 100, 100, { ...round, solidForm: "drum" })]],
  "a size, two grouped plates, one a drum in a talk": [thick, [n("Foot", 0, 0, 300, 120, { groupId: "g", solidForm: "drum" }), n("Arm", 0, -200, 100, 220, { groupId: "g" })]],
  "a size, a star that a talk shows as a drum": [thick, [n("A", 0, 0, 100, 100, { ...as("star"), solidForm: "drum metal" })]],
  "a size, a flat drawn cylinder": [thick, [n("A", 0, 0, 100, 140, { ...db, solidForm: "slab" })]],
  // Without a size the thickness was the outline's too.
  "a size and no thickness, a square that a talk shows as a drum": [real, [n("A", 0, 0, 120, 120, { solidForm: "drum glass" })]],
  "a size, a drawn box that a talk shows as a drum": [real, [n("A", 0, 0, 100, 100, { ...as(NODE), solidForm: "drum" })]],
  "no size, a plate with a hole that a talk shows as a drum": [{}, [n("Plate", 0, 0, 300, 120, { solidForm: "drum" }), n("H", 20, 20, 20, 20, hole)]],
};
/** Drawn cylinders of a slate without a real size: a thickness, which 3D also wrote down by itself when notes were let go, is how high they are. */
export const ROUND = {
  "no size, a drawn cylinder with a thickness": [{}, [n("A", 0, 0, 100, 140, { ...db, solidThickness: 12 })]],
  "no size, a slate's thickness, a drawn cylinder": [{ space3d: { v: 1, thickness: 12 } }, [n("A", 0, 0, 100, 140, db)]],
};
for (const word of ["dome", "ball", "gem", "puff", "paper", "panel", "relief"]) CASES[`a size, a plate that a talk shows as a ${word}`] = [thick, [n("A", 0, 0, 160, 90, { solidForm: word }), n("H", 20, 20, 20, 20, hole)]];

/** What the files of a slate hold: every part's size and volume, and the marks of a STEP and a DXF file, each number of them to a thousandth. */
export async function filesOf({ resolveSolids, checkSolids, writeSolids }, [options, nodes]) {
  const model = resolveSolids(structuredClone({ options: { id: "s", name: "S", ...options }, nodes })), space = model.space?.mmPerUnit ? undefined : { mmPerUnit: 1, unit: "mm" }, sized = space ? resolveSolids(structuredClone({ options: { id: "s", name: "S", ...options }, nodes }), { space }) : model;
  const round = (v) => Math.round(v * 1000) / 1000 + 0, parts = checkSolids(sized, { for: "print" }).parts.map(({ name, size, volume }) => ({ name, size: [size.x, size.y, size.z].map(round), volume: Math.round(volume) })), files = {};
  for (const format of ["step", "dxf"]) {
    const { bytes } = await writeSolids(sized, { format, name: "S" }), text = new TextDecoder().decode(bytes).replace(/\d{4}-\d\d-\d\dT[\d:.]+Z?/g, "").replace(/slateboxjs [\d.]+/gi, "").replace(/-?\d+\.\d*(E[+-]?\d+)?/g, (each) => String(round(Number(each))));
    files[format] = createHash("sha1").update(text).digest("hex").slice(0, 12);
  }
  return { parts, files };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { writeFileSync } = await import("node:fs"), engine = await (await import(pathToFileURL(`${process.argv[2]}/solid.mjs`).href)).loadSolids(), out = {};
  for (const [name, each] of Object.entries(CASES)) out[name] = await filesOf(engine, each);
  writeFileSync(new URL("released.json", import.meta.url), `${JSON.stringify(out, null, 1).replace(/\n {4,}/g, " ").replace(/\n {3}\}/g, " }")}\n`);
}
