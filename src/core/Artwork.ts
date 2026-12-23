/**
 * Artwork.ts (owner: engine builder Y): the first-class artwork note and the role and part
 * attributes on a note's group. See docs/infographics-engine-contract.md section 4.
 *
 * This module is light, and always in the canvas: the role attributes, and the calls that draw an
 * artwork through ArtworkDraw.ts, which reads markup and is fetched the first time an artwork note
 * is drawn (slateParts.ts; the main entry has it from the start).
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { NOTE_ROLES } from "../operations/infographic";
import { artworkDrawNow, loadArtworkDraw } from "./slateParts";
import { legacySvgDrawable, legacySvgMarkup } from "./legacySvg";

const ACCENT = /^[a-z][a-z0-9-]{0,23}$/;
const SECTION = /^[A-Za-z0-9_-]{1,64}$/;
const SLOT = /^[a-z0-9-]{1,40}$/;

/** Run with the drawing part: at once when it is here, else once it is fetched (in the order asked). */
function withDraw(run: (part: NonNullable<ReturnType<typeof artworkDrawNow>>) => void): void {
  const part = artworkDrawNow();
  if (part) {
    run(part);
    return;
  }
  loadArtworkDraw().then(run, (error) => console.warn("SLATE: the artwork could not load", error));
}

/** Draw (or redraw) a note's artwork into its nested <svg>. A removed note is left alone. */
export function drawArtwork(node: any): void {
  withDraw((part) => {
    if (!node?.isRemoved) part.drawArtwork(node);
  });
}

/**
 * The markup a drag or resize ghost of a note with svgContent may draw: an artwork note's markup rebuilt from its
 * sanitized tree (null until the drawing part is here, or when the stored markup is not acceptable artwork), and a
 * legacy shape's written again from what a shape is drawn with (legacySvg.ts; null when it holds anything else). null
 * draws the ghost's outline alone.
 */
export function previewMarkup(node: any): string | null {
  const options = node?.options || {};
  const svg = options.svgContent;
  if (typeof svg !== "string" || !svg) return null;
  if (options.artwork) {
    const part = artworkDrawNow();
    return part ? part.artworkMarkup(svg, String(node.id ?? options.id ?? "note"), options.artwork) : null;
  }
  return legacySvgMarkup(svg, true);
}

// Legacy svgContent (icons and shapes from before artwork notes): one that holds anything but a shape is not drawn.
export { legacySvgDrawable };

/** Write a note's role, part and accent as attributes on its group (data-sb-role, -section, -slot, -accent). */
export function applyRoleAttributes(node: any): void {
  const el: Element | undefined = node?.svgGroup?.node;
  if (!el || typeof el.setAttribute !== "function") return;
  const options = node.options || {};
  const set = (name: string, value: string | null) => {
    if (value !== null) el.setAttribute(name, value);
    else if (typeof el.hasAttribute === "function" && el.hasAttribute(name)) el.removeAttribute(name);
  };
  set("data-sb-role", (NOTE_ROLES as readonly string[]).includes(options.sbRole) ? options.sbRole : null);
  const part = options.sbPart;
  const ok = part && typeof part === "object" && SECTION.test(String(part.section)) && SLOT.test(String(part.slot));
  set("data-sb-section", ok ? String(part.section) : null);
  set("data-sb-slot", ok ? String(part.slot) : null);
  set("data-sb-index", ok && Number.isInteger(part.index) ? String(part.index) : null);
  set("data-sb-accent", typeof options.sbAccent === "string" && ACCENT.test(options.sbAccent) ? options.sbAccent : null);
}

/**
 * onNodeArtworkChanged {id, svgContent, artwork}: the markup is sanitized again here (a package can
 * come from anyone in the room), stored, and drawn. null for both takes the artwork off.
 */
/**
 * onNodeArtworkChanged {id, svgContent, artwork}: sanitized again, stored and drawn (ArtworkDraw.ts).
 * null for both takes the artwork off.
 */
export function applyArtworkPackage(slate: Slate, pkg: SlatePackage): void {
  const data = (pkg?.data || {}) as Record<string, any>;
  const node: any = (slate as any)?.nodes?.one?.(data.id);
  if (!node) return;

  if (data.svgContent == null || data.artwork == null) {
    if (!node.options.artwork) return;
    node.nestedSvg?.remove?.();
    node.nestedSvg = undefined;
    delete node.options.svgContent;
    delete node.options.svgString; // its old name (compat.ts), as an undo or a saved slate brings it: left, the next one puts it back
    delete node.options.artwork;
    return;
  }
  withDraw((part) => {
    if (!node.isRemoved) part.applyArtworkData(node, data);
  });
}
