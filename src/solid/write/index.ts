import { checkSolids } from "../check";
import { needsMeshKernel } from "../mesh";
import { isSolidRefusal, SolidRefusal } from "../refusal";
import type { SolidFile, SolidFormat, SolidModel, SolidPurpose, SolidWriter, WriteOptions } from "../types";
import { writeDxf } from "./dxf";
import { SOLID_FORMATS } from "./formats";
import { writeGlb } from "./glb";
import { writeObj } from "./obj";
import { writeStep } from "./step";
import { writeStl } from "./stl";
import { writeSvg } from "./svgmm";
import { write3mf } from "./threemf";
import { writeUsdz } from "./usdz";

const WRITERS: Record<SolidFormat, SolidWriter> = {
  step: writeStep, dxf: writeDxf, svg: writeSvg, "3mf": write3mf, stl: writeStl, glb: writeGlb, obj: writeObj, usdz: writeUsdz,
};
const PURPOSE: Record<SolidFormat, SolidPurpose> = {
  step: "cad", dxf: "cut", svg: "cut", "3mf": "print", stl: "print", glb: "game", obj: "game", usdz: "game",
};

/** A model as a file. Throws SolidRefusal, with every issue, when the check finds a stop. */
export async function writeSolids(model: SolidModel, options: WriteOptions): Promise<SolidFile> {
  const { format, purpose } = options;
  const { ok, size, issues } = checkSolids(model, { for: PURPOSE[format], format, purpose });
  if (!ok) throw new SolidRefusal(issues);
  const written = await WRITERS[format](model, options).catch((error) => {
    if (isSolidRefusal(error) || needsMeshKernel(error)) throw error;
    // Whatever else a writer trips on is still told as a reason with something to do.
    throw new SolidRefusal([{ code: "too_complex", level: "stop", noteIds: [...new Set(model.solids.flatMap(({ noteIds }) => noteIds))], message: `This slate can't be made into a ${SOLID_FORMATS[format].extension} file: ${String(error?.message ?? error).replace(/\.$/, "")}. Try some of the notes at a time to find the one it stops at.` }]);
  });
  const seen = new Set(issues.map((issue) => issue.code));
  const { mimeType, extension } = SOLID_FORMATS[format];
  return { bytes: written.bytes, mimeType, extension, size, bodies: written.bodies, warnings: [...issues, ...written.warnings.filter((issue) => !seen.has(issue.code))] };
}
