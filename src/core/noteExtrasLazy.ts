/**
 * noteExtrasLazy.ts: the canvas entry's stand-in for noteExtras.ts (vite.canvas.config.ts swaps it in for the
 * core's "./noteExtras" imports). A page that only draws plain notes never fetches the infographic note code (role
 * and part attributes, artwork, the type and artwork packages): it arrives the first time a note or a package asks
 * for it, and what was asked is done then, in the order it was asked. Every other build imports noteExtras.ts
 * itself, so nothing changes there. Keeps the homepage first load within its budget
 * (tests/unit/canvas-first-load.test.ts).
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { legacySvgDrawable } from "./legacySvg";

type ExtrasModule = typeof import("./noteExtras");
let extras: ExtrasModule | null = null;
let loading: Promise<ExtrasModule> | null = null;

function load(): Promise<ExtrasModule> {
  loading ??= import("./noteExtras").then(
    (m) => (extras = m),
    (error) => {
      loading = null;
      console.warn("[slatebox] could not load the infographic note code", error);
      throw error;
    },
  );
  return loading;
}
const later = (fn: (m: ExtrasModule) => void) => void load().then(fn, () => {});

/** Whether a note carries a role, a part or an accent to write on its group. */
const hasRole = (o: Record<string, any> | null | undefined) => Boolean(o && (o.sbRole != null || o.sbPart != null || o.sbCite != null || o.sbAccent != null));

/** Nothing was written before the code arrived, so a note with no role has nothing to take off until then. */
export function applyRoleAttributes(node: any): void {
  if (extras) return extras.applyRoleAttributes(node);
  if (hasRole(node?.options)) later((m) => node?.isRemoved || m.applyRoleAttributes(node));
}
/** An artwork is drawn once its code is here (Artwork.ts draws it asynchronously in every build). */
export function drawArtwork(node: any): void {
  if (extras) return extras.drawArtwork(node);
  later((m) => m.drawArtwork(node));
}
/**
 * A ghost's markup: an artwork note's is null until its code is here (as Artwork.ts answers before its drawing part
 * arrives); a legacy shape's is answered at once by the same rule (legacySvg.ts).
 */
export function previewMarkup(node: any): string | null {
  if (extras) return extras.previewMarkup(node);
  const options = node?.options || {};
  const svg = options.svgContent;
  if (typeof svg !== "string" || !svg) return null;
  if (options.artwork) {
    void load().catch(() => {});
    return null;
  }
  return legacySvgDrawable(svg) ? svg : null;
}
export function applyTypePackage(slate: Slate, pkg: SlatePackage): void {
  if (extras) return extras.applyTypePackage(slate, pkg);
  later((m) => m.applyTypePackage(slate, pkg));
}
export function applyArtworkPackage(slate: Slate, pkg: SlatePackage): void {
  if (extras) return extras.applyArtworkPackage(slate, pkg);
  later((m) => m.applyArtworkPackage(slate, pkg));
}
export function applyNoteRoleOptions(node: any, data: Record<string, unknown>): void {
  if (extras) return extras.applyNoteRoleOptions(node, data);
  if (data && ("sbRole" in data || "sbPart" in data || "sbCite" in data)) later((m) => node?.isRemoved || m.applyNoteRoleOptions(node, data));
}
