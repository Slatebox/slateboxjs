/**
 * Paint.ts (owner: engine builder X): note gradients, elevation and glow filters, background
 * grain and glows, drawn as real SVG <linearGradient>/<radialGradient>/<filter> defs so they
 * survive export. See docs/infographics-engine-contract.md.
 *
 * Every def lives in the canvas's own <defs>, so exportSVG's clone carries them:
 * - sb-g-<noteId>: a note's gradient (objectBoundingBox units).
 * - sb-elev-e1..e4 (sb-elev-e2-<hex> for another shadow color): one shared filter per level,
 *   two shadow layers from ELEVATION_LAYERS.
 * - sb-glow-<noteId>: a note's glow, with its elevation layers when it has both (one filter).
 * - the slate background's glows: radial gradients in a backdrop group behind the notes.
 *
 * Filters are written with feGaussianBlur, feOffset, feFlood, feComposite and feMerge (each
 * shadow layer is the same picture as an feDropShadow) so the source is drawn once and design
 * tools that do not know feDropShadow still read them.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { contrastRatio, whiteOrBlack } from "../utils";
import { ELEVATIONS, ELEVATION_LAYERS, type BackgroundGlow, type Elevation, type NoteGradient, type NoteGlow } from "../operations/infographic";
import { colorToRgb, DEFAULT_SHADOW_COLOR, linearGradientLine, meanGradientColor, rgbToHex } from "../operations/keys/paint";

const SVG_NS = "http://www.w3.org/2000/svg";
const PAINT_KEYS = ["fillGradient", "elevation", "shadowColor", "glow"] as const;

/** A note id as it may sit in an element id and a url(#...) reference. */
export function safeId(id: unknown): string {
  return String(id ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
export const gradientIdOf = (noteId: unknown) => `sb-g-${safeId(noteId)}`;
export const glowIdOf = (noteId: unknown) => `sb-glow-${safeId(noteId)}`;

/** The id of the shared elevation filter for a level and shadow color. */
export function elevationFilterId(level: Elevation, shadowColor?: string | null): string {
  const color = normalColor(shadowColor);
  return color === DEFAULT_SHADOW_COLOR ? `sb-elev-${level}` : `sb-elev-${level}-${color.replace(/[^a-z0-9]/gi, "").slice(0, 24)}`;
}

/** A shadow color as #rrggbb when it reads as one; anything else falls back to the default. */
function normalColor(color?: string | null): string {
  const rgb = colorToRgb(color ?? DEFAULT_SHADOW_COLOR);
  return rgb ? rgbToHex(rgb) : DEFAULT_SHADOW_COLOR;
}

const num = (n: number) => String(Math.round(n * 10000) / 10000);

/** The canvas <defs> element (made when the canvas has none), or null off the DOM. */
function defsOf(canvas: any): Element | null {
  try {
    const defs = canvas?.defs?.();
    return (defs?.node as Element) ?? null;
  } catch {
    return null;
  }
}

function canvasOfNode(node: any): any {
  return node?.slate?.canvas ?? node?.backgroundRect?.root?.() ?? null;
}

/** Make or replace the def with this id. */
function replaceDef(defs: Element, id: string, tag: string): Element {
  const doc = defs.ownerDocument!;
  const old = defs.querySelector(`[id="${id}"]`);
  const el = doc.createElementNS(SVG_NS, tag);
  el.setAttribute("id", id);
  if (old) old.replaceWith(el);
  else defs.appendChild(el);
  return el;
}

function child(parent: Element, tag: string, attrs: Record<string, string | number>): Element {
  const el = parent.ownerDocument!.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
  parent.appendChild(el);
  return el;
}

// ─── Gradients ───────────────────────────────────────────────────────

/** Write a note gradient as a <linearGradient> or <radialGradient> with this id into defs. */
export function writeGradient(defs: Element, id: string, gradient: NoteGradient): Element {
  const radial = gradient.type === "radial";
  const el = replaceDef(defs, id, radial ? "radialGradient" : "linearGradient");
  el.setAttribute("gradientUnits", "objectBoundingBox");
  if (radial) {
    el.setAttribute("cx", num(gradient.center?.x ?? 0.5));
    el.setAttribute("cy", num(gradient.center?.y ?? 0.5));
    el.setAttribute("r", num(gradient.radius ?? 0.5));
  } else {
    const line = linearGradientLine(gradient.angle ?? 90);
    for (const [key, value] of Object.entries(line)) el.setAttribute(key, num(value));
  }
  for (const stop of gradient.stops) {
    const attrs: Record<string, string | number> = { offset: num(stop.offset), "stop-color": stop.color };
    if (stop.opacity !== undefined && stop.opacity !== 1) attrs["stop-opacity"] = num(stop.opacity);
    child(el, "stop", attrs);
  }
  return el;
}

/** The element that carries a note's fill and border (a path shape's inner path). */
const fillTarget = (node: any) => node?.contentPath ?? node?.backgroundRect;

/**
 * Paint a note's gradient fill. Returns false (and paints nothing) when the note has no
 * gradient or its canvas has no defs; the caller then paints the plain color.
 */
export function paintGradientFill(node: any, el: any = fillTarget(node)): boolean {
  const gradient = node?.options?.fillGradient as NoteGradient | null | undefined;
  if (!gradient || !el) return false;
  const defs = defsOf(canvasOfNode(node));
  if (!defs) return false;
  const id = gradientIdOf(node.id);
  writeGradient(defs, id, gradient);
  try {
    if (typeof el.attr === "function") el.attr("fill", `url(#${id})`);
    else el.setAttribute?.("fill", `url(#${id})`);
  } catch {
    return false;
  }
  return true;
}

// ─── Elevation and glow filters ──────────────────────────────────────

/** How far each side of a filtered box the shadows reach, in canvas units. */
function shadowReach(level: Elevation | null | undefined): { top: number; right: number; bottom: number; left: number } {
  const layers = level ? ELEVATION_LAYERS[level] ?? [] : [];
  let [top, right, bottom, left] = [0, 0, 0, 0];
  for (const layer of layers) {
    // A Gaussian blur fades to nothing by about 2.5 standard deviations.
    const spread = layer.blur * 2.5;
    top = Math.max(top, spread - layer.dy);
    bottom = Math.max(bottom, spread + layer.dy);
    left = Math.max(left, spread - layer.dx);
    right = Math.max(right, spread + layer.dx);
  }
  return { top, right, bottom, left };
}

/**
 * The filter region as shares of the box: a shared filter does not know the box, so it is sized
 * for a small card (160 units); a per-note filter passes the note's own size.
 */
function regionFor(reach: { top: number; right: number; bottom: number; left: number }, width = 160, height = 160): Record<string, string> {
  const w = Math.max(width, 20);
  const h = Math.max(height, 20);
  const share = (n: number, of: number) => Math.max(0.1, n / of);
  const [l, r, t, b] = [share(reach.left, w), share(reach.right, w), share(reach.top, h), share(reach.bottom, h)];
  const pct = (n: number) => `${Math.ceil(n * 100)}%`;
  return { x: `-${pct(l)}`, y: `-${pct(t)}`, width: pct(1 + l + r), height: pct(1 + t + b) };
}

/** Shadow layers into a filter: each blurred, offset and colored; returns their result names. */
function writeShadowLayers(filter: Element, level: Elevation | null | undefined, color: string, prefix: string): string[] {
  const results: string[] = [];
  (level ? ELEVATION_LAYERS[level] ?? [] : []).forEach((layer, i) => {
    const name = `${prefix}${i}`;
    child(filter, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: num(layer.blur), result: `${name}b` });
    child(filter, "feOffset", { in: `${name}b`, dx: num(layer.dx), dy: num(layer.dy), result: `${name}o` });
    child(filter, "feFlood", { "flood-color": color, "flood-opacity": num(layer.opacity), result: `${name}c` });
    child(filter, "feComposite", { in: `${name}c`, in2: `${name}o`, operator: "in", result: name });
    results.push(name);
  });
  // The wide, soft layer under the tight one.
  return results.reverse();
}

function writeMerge(filter: Element, layers: string[]): void {
  const merge = child(filter, "feMerge", {});
  for (const layer of [...layers, "SourceGraphic"]) child(merge, "feMergeNode", { in: layer });
}

/** The shared filter for an elevation level and shadow color (made once per canvas). */
export function ensureElevationFilter(defs: Element, level: Elevation, shadowColor?: string | null): string | null {
  if (level === "e0" || !(ELEVATIONS as readonly string[]).includes(level)) return null;
  const id = elevationFilterId(level, shadowColor);
  if (defs.querySelector(`[id="${id}"]`)) return id;
  const filter = replaceDef(defs, id, "filter");
  filter.setAttribute("filterUnits", "objectBoundingBox");
  filter.setAttribute("color-interpolation-filters", "sRGB");
  for (const [key, value] of Object.entries(regionFor(shadowReach(level)))) filter.setAttribute(key, value);
  writeMerge(filter, writeShadowLayers(filter, level, normalColor(shadowColor), "s"));
  return id;
}

/** A note's glow filter (with its elevation layers under the glow when it has both). */
export function writeGlowFilter(defs: Element, id: string, glow: NoteGlow, level: Elevation | null | undefined, shadowColor: string | null | undefined, size: { width: number; height: number }): string {
  const filter = replaceDef(defs, id, "filter");
  filter.setAttribute("filterUnits", "objectBoundingBox");
  filter.setAttribute("color-interpolation-filters", "sRGB");
  const shadow = shadowReach(level);
  const spread = glow.radius * 2.5;
  const reach = { top: Math.max(shadow.top, spread), right: Math.max(shadow.right, spread), bottom: Math.max(shadow.bottom, spread), left: Math.max(shadow.left, spread) };
  for (const [key, value] of Object.entries(regionFor(reach, size.width, size.height))) filter.setAttribute(key, value);
  const shadows = writeShadowLayers(filter, level && level !== "e0" ? level : null, normalColor(shadowColor), "s");
  child(filter, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: num(glow.radius / 2), result: "gb" });
  child(filter, "feFlood", { "flood-color": glow.color, "flood-opacity": num(glow.opacity), result: "gc" });
  child(filter, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" });
  writeMerge(filter, [...shadows, "glow"]);
  return id;
}

/** True when a filter attribute value is one of the paint filters (elevation or glow). */
export const isPaintFilter = (value: unknown) => /^url\(#sb-(elev|glow)-/.test(String(value ?? ""));

/** The paint filter a note's shape wears now, or null when its paint asks for none. */
export function paintFilterOf(node: any): string | null {
  const o = node?.options ?? {};
  const level: Elevation | null = (ELEVATIONS as readonly string[]).includes(o.elevation) ? o.elevation : null;
  if (!o.glow && (!level || level === "e0")) return null;
  const defs = defsOf(canvasOfNode(node));
  if (!defs) return null;
  if (o.glow) {
    const size = { width: Number(o.width) || 160, height: Number(o.height) || 160 };
    return writeGlowFilter(defs, glowIdOf(node.id), o.glow, level, o.shadowColor, size);
  }
  defs.querySelector(`[id="${glowIdOf(node.id)}"]`)?.remove();
  return ensureElevationFilter(defs, level!, o.shadowColor);
}

/**
 * Put the right filter on a note's shape: its elevation or glow when it has one (paint wins over
 * the note's effect on the shape), else its effect (dropShadow, postItNote, ...), else none.
 */
export function paintShapeFilter(node: any): void {
  const el = node?.backgroundRect;
  if (!el?.attr) return;
  const id = paintFilterOf(node);
  if (id) {
    try {
      el.attr("filter", `url(#${id})`);
    } catch {}
    return;
  }
  const defs = defsOf(canvasOfNode(node));
  defs?.querySelector(`[id="${glowIdOf(node.id)}"]`)?.remove();
  let current: unknown;
  try {
    current = el.attr("filter");
  } catch {}
  if (isPaintFilter(current)) {
    try {
      el.attr("filter", null);
    } catch {}
  }
  const effect = node.options?.filters?.vect;
  if (effect && isPaintFilter(current)) node.filters?.apply?.(effect, "vect");
  if (defs) collectUnusedFilters(defs);
}

/** Take out shared elevation filters nothing on the canvas wears any more. */
export function collectUnusedFilters(defs: Element): void {
  const root = (defs as SVGElement).ownerSVGElement ?? defs.parentElement;
  if (!root) return;
  for (const filter of Array.from(defs.querySelectorAll('filter[id^="sb-elev-"]'))) {
    const id = filter.getAttribute("id");
    if (!root.querySelector(`[filter="url(#${id})"]`)) filter.remove();
  }
}

// ─── Text contrast ───────────────────────────────────────────────────

const AUTO_FONTS = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];

/**
 * Keep a note's text readable on its gradient: an automatic text color (black, white or none)
 * that reads poorly on the gradient's mean color flips to black or white, as setColors does on
 * a plain fill.
 */
export function keepTextReadable(node: any): void {
  const mean = meanGradientColor(node?.options?.fillGradient);
  if (!mean || !node.textElement) return;
  const font = String(node.options.fontColor || "").toLowerCase();
  if (!AUTO_FONTS.includes(font)) return;
  if (contrastRatio(node.options.fontColor || "#000000", mean) >= 3) return;
  const ideal = whiteOrBlack(mean);
  node.options.fontColor = ideal;
  try {
    node.textElement.font({ fill: ideal });
  } catch {}
}

/** The color text contrast reads on a note: its gradient's mean color, else its plain fill. */
export function contrastColorOf(options: Record<string, any>): string | undefined {
  return meanGradientColor(options?.fillGradient) ?? options?.backgroundColor;
}

// ─── Whole-note paint ────────────────────────────────────────────────

/** Repaint a note's gradient (or plain fill) and its shape filter from its options. */
export function refreshNotePaint(node: any): void {
  if (!node?.backgroundRect) return;
  const el = fillTarget(node);
  if (node.options?.fillGradient) {
    if (paintGradientFill(node, el)) keepTextReadable(node);
  } else {
    defsOf(canvasOfNode(node))?.querySelector(`[id="${gradientIdOf(node.id)}"]`)?.remove();
    const current = (() => {
      try {
        return el?.attr?.("fill");
      } catch {
        return undefined;
      }
    })();
    if (String(current ?? "").startsWith(`url(#${gradientIdOf(node.id)})`)) node.applyShapeFill?.(el, node.options.backgroundColor);
  }
  paintShapeFilter(node);
}

/** A note left the canvas: its own defs go with it. */
export function removeNotePaint(node: any): void {
  const defs = defsOf(canvasOfNode(node));
  if (!defs) return;
  defs.querySelector(`[id="${gradientIdOf(node.id)}"]`)?.remove();
  defs.querySelector(`[id="${glowIdOf(node.id)}"]`)?.remove();
  collectUnusedFilters(defs);
}

/** The glow filter's region follows the note's size. */
export function resizeNotePaint(node: any): void {
  if (node?.options?.glow) paintShapeFilter(node);
}

/** Invoker.onNodePaintChanged: store the paint options on the note and redraw. */
export function applyPaintPackage(slate: Slate, pkg: SlatePackage): void {
  const data = (pkg?.data ?? {}) as Record<string, any>;
  const node: any = (slate as any)?.nodes?.one?.(data.id);
  if (!node) return;
  for (const key of PAINT_KEYS) {
    if (!(key in data)) continue;
    const value = data[key];
    if (value === null || value === undefined) delete node.options[key];
    else node.options[key] = typeof value === "object" ? JSON.parse(JSON.stringify(value)) : value;
  }
  refreshNotePaint(node);
}

// ─── Slate background: glows and grain ───────────────────────────────

export const BACKDROP_ATTR = "data-sb-backdrop";

/** The radial glows laid on the slate background, drawn in a group behind every note. */
export function paintBackdrop(canvas: any, glows: BackgroundGlow[] | undefined | null): void {
  const root: Element | undefined = canvas?.node;
  if (!root?.querySelector) return;
  const defs = defsOf(canvas);
  root.querySelector(`g[${BACKDROP_ATTR}]`)?.remove();
  if (defs) for (const old of Array.from(defs.querySelectorAll('[id^="sb-bg-glow-"]'))) old.remove();
  const list = Array.isArray(glows) ? glows.filter((g) => g && [g.x, g.y, g.radius, g.opacity].every((n) => Number.isFinite(n)) && typeof g.color === "string") : [];
  if (!list.length || !defs) return;
  const doc = root.ownerDocument!;
  const group = doc.createElementNS(SVG_NS, "g");
  group.setAttribute(BACKDROP_ATTR, "");
  group.setAttribute("pointer-events", "none");
  list.forEach((glow, i) => {
    const id = `sb-bg-glow-${i}`;
    const grad = replaceDef(defs, id, "radialGradient");
    child(grad, "stop", { offset: 0, "stop-color": glow.color, "stop-opacity": num(glow.opacity) });
    child(grad, "stop", { offset: 1, "stop-color": glow.color, "stop-opacity": 0 });
    child(group, "circle", { cx: num(glow.x), cy: num(glow.y), r: num(glow.radius), fill: `url(#${id})` });
  });
  // Behind everything but the defs: the first painted content.
  const firstContent = Array.from(root.childNodes).find((n) => (n as Element).tagName?.toLowerCase?.() !== "defs") ?? null;
  root.insertBefore(group, firstContent);
}
