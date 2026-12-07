/**
 * noteExtras.ts: what a note and the Invoker ask of the infographic note keys (docs/infographics-engine-contract.md):
 * role and part attributes, artwork, and the type and artwork packages. The main entry and the unit tests import it
 * as it is. The canvas entry (vite.canvas.config.ts) swaps in noteExtrasLazy.ts, so a page that only draws plain
 * notes never fetches this code (tests/unit/canvas-first-load.test.ts).
 */
import { NOTE_ROLES } from "../operations/infographic";
import { isNotePart } from "../operations/keys/part";
import { isNoteCite } from "../operations/keys/cite";
import { applyRoleAttributes } from "./Artwork";

export { applyRoleAttributes, applyArtworkPackage, drawArtwork, previewMarkup } from "./Artwork";
export { applyTypePackage } from "./typePackage";

/** The role keys onNodeOptionsChanged may set, each with the kind of value it takes (keys/artwork.ts). */
const NOTE_ROLE_KEYS: Record<string, (value: unknown) => boolean> = {
  sbRole: (value) => typeof value === "string" && (NOTE_ROLES as readonly string[]).includes(value),
  sbPart: isNotePart,
  sbCite: isNoteCite,
};

/** A note's infographic role and part from onNodeOptionsChanged (null removes one), drawn as data-sb-role, -section and -slot. */
export function applyNoteRoleOptions(node: any, data: Record<string, unknown>): void {
  if (!node || !data || !("sbRole" in data || "sbPart" in data || "sbCite" in data)) return;
  for (const [key, valid] of Object.entries(NOTE_ROLE_KEYS)) {
    if (!(key in data)) continue;
    const value = data[key];
    if (value === null || value === undefined) delete node.options[key];
    else if (valid(value)) node.options[key] = value;
  }
  applyRoleAttributes(node);
}
