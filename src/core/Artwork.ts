/**
 * Artwork.ts (owner: engine builder Y): the first-class artwork note (sanitized svgContent drawn
 * with preserveAspectRatio from its fit, token recolor, per-note id rewriting), and the role and
 * part attributes on a note's group. See docs/infographics-engine-contract.md section 4.
 *
 * The markup is read with the operations sanitizer's own parser, never handed to the DOM as it
 * came: what is drawn is always rebuilt from a tree that passed the allowlist, on every client,
 * whatever a stored slate or a collaborator's package carries.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { parseArtwork, sanitizeArtwork, serializeArtwork, type ArtworkElement } from "../operations/artwork-sanitize";
import { ARTWORK_ALIGNS, ARTWORK_FITS, ARTWORK_LIMITS, NOTE_ROLES, type StoredArtwork } from "../operations/infographic";

// #rgb, #rrggbb, #rrggbbaa, rgb()/rgba()/hsl()/hsla(), or a CSS color word (keys/values.ts COLOR).
const COLOR = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
const ACCENT = /^[a-z][a-z0-9-]{0,23}$/;
const SECTION = /^[A-Za-z0-9_-]{1,64}$/;
const SLOT = /^[a-z0-9-]{1,40}$/;

/** True when a value is a StoredArtwork this renderer can draw (and every token is a color). */
export function isStoredArtwork(value: unknown): value is StoredArtwork {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const a = value as Record<string, any>;
  if (!(ARTWORK_FITS as readonly string[]).includes(a.fit) || !(ARTWORK_ALIGNS as readonly string[]).includes(a.align)) return false;
  if (!Array.isArray(a.viewBox) || a.viewBox.length !== 4 || !a.viewBox.every((n: unknown) => typeof n === "number" && Number.isFinite(n))) return false;
  if (a.viewBox[2] <= 0 || a.viewBox[3] <= 0) return false;
  if (!a.tokens || typeof a.tokens !== "object" || Array.isArray(a.tokens)) return false;
  const tokens = Object.entries(a.tokens);
  if (tokens.length > ARTWORK_LIMITS.maxTokens) return false;
  return tokens.every(([name, color]) => ARTWORK_LIMITS.tokenName.test(name) && typeof color === "string" && COLOR.test(color.trim()));
}

/** The preserveAspectRatio value for a fit and an alignment. */
export function aspectFor(stored: Pick<StoredArtwork, "fit" | "align">): string {
  return stored.fit === "none" ? "none" : `${stored.align} ${stored.fit}`;
}

/** A note id made safe to sit inside an SVG id. */
const idPart = (noteId: string) => String(noteId).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note";

const TOKEN_TARGETS: Record<string, string> = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color",
};

function setAttr(element: ArtworkElement, name: string, value: string): void {
  const at = element.attrs.findIndex(([key]) => key === name);
  if (at === -1) element.attrs.push([name, value]);
  else element.attrs[at] = [name, value];
}

/** Definitions that are never drawn where they stand, so they need no <defs> around them. */
const NEVER_DRAWN = new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);

/**
 * The canvas has one <defs>, which SVG.js finds as the first <defs> in the page (Svg.defs) and puts
 * the line markers and paint definitions in. An artwork's own <defs> would be taken for it. So a
 * drawn artwork has none: each <defs> becomes a plain group holding only its never-drawn
 * definitions (gradients, clip paths, masks, patterns, filters), which work wherever they stand. A
 * shape left directly in <defs> could only be drawn through <use>, which artwork may not hold.
 */
function unDefs(element: ArtworkElement): void {
  for (const child of element.children) {
    if ("text" in child) continue;
    if (child.name === "defs") {
      child.name = "g";
      child.children = child.children.filter((c) => !("text" in c) && NEVER_DRAWN.has(c.name));
    }
    unDefs(child);
  }
}

/**
 * The markup a note draws for its artwork: ids rewritten to sbart-<noteId>-<id> (with every #id and
 * url(#id) that points at them), token slots painted from stored.tokens (a missing token keeps the
 * markup's own color), and the root sized to fill its note with the fit's preserveAspectRatio.
 * Pure: no DOM. Returns null when the markup is not acceptable artwork.
 */
export function artworkMarkup(svg: string, noteId: string, stored: StoredArtwork): string | null {
  const root = parseArtwork(svg);
  if (!root || !isStoredArtwork(stored)) return null;
  const prefix = `sbart-${idPart(noteId)}-`;
  const rewriteUrls = (value: string) => value.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (_, _q, id) => `url(#${prefix}${id})`);
  const visit = (element: ArtworkElement) => {
    element.attrs = element.attrs.map(([name, value]) => {
      if (name === "id") return [name, prefix + value];
      if (name === "href" || name === "xlink:href") return [name, value.startsWith("#") ? `#${prefix}${value.slice(1)}` : value];
      return [name, value.includes("url(") ? rewriteUrls(value) : value];
    });
    for (const [name, target] of Object.entries(TOKEN_TARGETS)) {
      const token = element.attrs.find(([key]) => key === name)?.[1];
      const color = token ? stored.tokens[token] : undefined;
      if (typeof color === "string" && COLOR.test(color.trim())) setAttr(element, target, color.trim());
    }
    for (const child of element.children) if (!("text" in child)) visit(child);
  };
  visit(root);
  unDefs(root);
  root.attrs = root.attrs.filter(([name]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(name));
  root.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", stored.viewBox.join(" ")],
    ["preserveAspectRatio", aspectFor(stored)],
  );
  return serializeArtwork(root);
}

/**
 * Draw (or redraw) a note's artwork into its nested <svg>, in the place the old one held.
 * Returns false (drawing nothing) when the note has no artwork this renderer accepts.
 */
export function drawArtwork(node: any): boolean {
  const stored = node?.options?.artwork;
  const svg = node?.options?.svgContent;
  if (!node?.svgGroup || typeof svg !== "string" || !isStoredArtwork(stored)) return false;
  const markup = artworkMarkup(svg, node.id, stored);
  if (!markup) return false;
  const w = node.options.width || 100;
  const h = node.options.height || 100;
  const bgX = node.backgroundRect?.x?.() ?? 0;
  const bgY = node.backgroundRect?.y?.() ?? 0;
  const old = node.nestedSvg;
  const nested = node.svgGroup.nested().size(w, h).move(bgX, bgY);
  nested.attr("data-sb-artwork", "");
  nested.svg(markup);
  if (old?.node?.parentNode) {
    old.node.parentNode.insertBefore(nested.node, old.node);
    old.remove();
  }
  node.nestedSvg = nested;
  return true;
}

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
export function applyArtworkPackage(slate: Slate, pkg: SlatePackage): void {
  const data = (pkg?.data || {}) as Record<string, any>;
  const node: any = (slate as any)?.nodes?.one?.(data.id);
  if (!node) return;

  if (data.svgContent == null || data.artwork == null) {
    if (!node.options.artwork) return;
    node.nestedSvg?.remove?.();
    node.nestedSvg = undefined;
    delete node.options.svgContent;
    delete node.options.artwork;
    return;
  }

  const clean = typeof data.svgContent === "string" ? sanitizeArtwork(data.svgContent) : null;
  if (!clean?.ok || !isStoredArtwork(data.artwork)) {
    console.warn("[slatebox] ignored an artwork change that is not acceptable artwork");
    return;
  }
  node.options.svgContent = clean.svg;
  node.options.artwork = { ...data.artwork, tokens: { ...data.artwork.tokens }, viewBox: [...data.artwork.viewBox] };

  // A note that held text becomes an artwork note: no text, no fill, no border (as an artwork
  // note is drawn from the start, Node.finishCreate).
  if (!node.nestedSvg) {
    try {
      node.textElement?.remove?.();
    } catch {
      /* already gone */
    }
    node.textElement = undefined;
    node.options.backgroundColor = "none";
    node.options.borderWidth = 0;
    const shapeEl: any = node.contentPath ?? node.backgroundRect;
    shapeEl?.fill?.("none");
    shapeEl?.stroke?.({ width: 0 });
  }
  drawArtwork(node);
}
