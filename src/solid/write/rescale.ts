import { withBody } from "../body";
import { SolidRefusal } from "../refusal";
import { resolveSolids } from "../resolve";
import type { Issue, SlateOperation, SolidFields, Space3d, StoredSlate } from "../types";
import { hasRealSize, numberText, SOLID_LIMITS } from "../units";
import { oneLine, say } from "../words";

/** How many notes one update names, and how many digits a length keeps. */
const NOTES = 200, DIGITS = 1e6;
const FIELDS = [["thickness", "solidThickness", SOLID_LIMITS.thickness], ["depth", "solidDepth", SOLID_LIMITS.thickness], ["base", "solidBase", SOLID_LIMITS.base]] as const;

/**
 * The operations that give a slate a new real size. keep "thickness": every set thickness, depth and base is changed so
 * it measures the same in real life. "proportions": only the scale changes, so they grow with the drawing. Notes that
 * change alike share one operation. With a real size a drawing of a cylinder or a box is its outline again, so what stands
 * as one now is written down as chosen: a new size changes no body. Throws SolidRefusal when a length would leave the range that can be stored: it would
 * measure something else than it says.
 */
export function rescaleOperations(slate: StoredSlate, next: Space3d, { keep }: { keep: "thickness" | "proportions" }): SlateOperation[] {
  const now = slate.options?.space3d as Space3d | undefined, by = keep === "thickness" && hasRealSize(now) && hasRealSize(next) ? now!.mmPerUnit! / next.mmPerUnit! : 1;
  const refused: Issue[] = [];
  const scaled = (value: number, { min, max }: { min: number; max: number }, what: string, note?: Record<string, any>) => {
    const out = Math.round(value * by * DIGITS) / DIGITS;
    if (out < min || out > max) {
      const whose = note ? say("the note", String(note.id), oneLine(note.text)) : "the slate";
      refused.push({ code: "too_large", level: "stop", noteIds: note ? [String(note.id)] : [], message: `The ${what} of ${whose} can't stay the same at this size: it would be ${numberText(out)} units, and it can be ${numberText(min)} to ${numberText(max)}. Give it another ${what} first, or let thicknesses change with the size.` });
    }
    return out;
  };
  const { v: _, ...changes } = next;
  if (changes.thickness === undefined && now?.thickness !== undefined && by !== 1) changes.thickness = scaled(now.thickness, SOLID_LIMITS.thickness, "thickness");
  const operations: SlateOperation[] = [{ kind: "update_slate", changes: { space3d: changes } }], alike = new Map<string, { solid: SolidFields; ids: string[] }>();
  if (by !== 1) for (const { options } of slate.nodes) {
    const solid: SolidFields = {};
    for (const [field, stored, range] of FIELDS) if (typeof options[stored] === "number") solid[field] = scaled(options[stored], range, field === "base" ? "height" : field, options);
    if (!Object.keys(solid).length) continue;
    const key = JSON.stringify(solid), set = alike.get(key) ?? { solid, ids: [] };
    set.ids.push(options.id);
    alike.set(key, set);
  }
  if (!hasRealSize(now) && hasRealSize(next)) for (const { body, noteIds: [id] } of resolveSolids(slate).solids) if (body && !body.chosen) {
    const form = withBody(body.kind, slate.nodes.find(({ options }) => String(options.id) === id)?.options.solidForm), set = alike.get(form) ?? { solid: { form }, ids: [] };
    set.ids.push(id);
    alike.set(form, set);
  }
  if (refused.length) throw new SolidRefusal(refused);
  for (const { solid, ids } of alike.values()) for (let i = 0; i < ids.length; i += NOTES) operations.push({ kind: "update_nodes", target: { ids: ids.slice(i, i + NOTES) }, changes: { solid } });
  return operations;
}
