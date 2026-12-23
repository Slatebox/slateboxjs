/**
 * Paint.ts (owner: engine builder X): note gradients, elevation and glow filters, background
 * grain and glows, drawn as real SVG <linearGradient>/<radialGradient>/<filter> defs so they
 * survive export. See docs/infographics-engine-contract.md.
 *
 * Every def lives in the canvas's own <defs>, so exportSVG's clone carries them:
 * - sb-g-<scope>-<noteId>: a note's gradient (objectBoundingBox units).
 * - sb-elev-<scope>-<noteId>: a note's elevation, two shadow layers from ELEVATION_LAYERS.
 * - sb-glow-<scope>-<noteId>: a note's glow, with its elevation layers under it when it has both (one filter).
 * - sb-bg-glow-<scope>-<i>: the slate background's glows, radial gradients in a backdrop group behind the notes.
 * <scope> is the slate's own (defsScope.ts), so two slates on one page never share a def; a canvas without one
 * (a bare svg.js canvas) writes the names without it.
 *
 * Shadow and glow filters are written in the note's bounding-box units (primitiveUnits
 * objectBoundingBox): a path shape is a nested <svg> whose viewBox stretches its inside, and
 * browsers disagree on whether its filter runs inside that stretch or outside it. As shares of the
 * box, a shadow measures the same canvas units either way, which is why each note has its own
 * filter (rewritten when the note is resized) rather than one per level.
 *
 * Filters are written with feGaussianBlur, feOffset, feFlood, feComposite and feMerge (each
 * shadow layer is the same picture as an feDropShadow) so the source is drawn once and design
 * tools that do not know feDropShadow still read them.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { contrastRatio, whiteOrBlack } from "../utils";
import { ELEVATIONS, ELEVATION_LAYERS, type BackgroundGlow, type Elevation, type NoteGradient, type NoteGlow } from "../operations/infographic";
import { withGrain } from "./backgroundGrain";
import type { ContainerBackground } from "./containerBackground";
import { defsScopeOf } from "./defsScope";
import { colorToRgb, DEFAULT_SHADOW_COLOR, linearGradientLine, meanGradientColor, rgbToHex } from "../operations/keys/paint";

const SVG_NS = "http://www.w3.org/2000/svg";
const PAINT_KEYS = ["fillGradient", "elevation", "shadowColor", "glow"] as const;

/** A note id as it may sit in an element id and a url(#...) reference. */
export function safeId(id: unknown): string {
  return String(id ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
/** `<base>-<scope>-<noteId>`, or `<base>-<noteId>` on a canvas without a scope. */
const noteDefId = (base: string, noteId: unknown, scope = "") => `${base}-${scope ? `${scope}-` : ""}${safeId(noteId)}`;
export const gradientIdOf = (noteId: unknown, scope?: string) => noteDefId("sb-g", noteId, scope);
export const glowIdOf = (noteId: unknown, scope?: string) => noteDefId("sb-glow", noteId, scope);
export const elevationIdOf = (noteId: unknown, scope?: string) => noteDefId("sb-elev", noteId, scope);

/** A shadow color as #rrggbb when it reads as one; anything else falls back to the default. */
function normalColor(color?: string | null): string {
  const rgb = colorToRgb(color ?? DEFAULT_SHADOW_COLOR);
  return rgb ? rgbToHex(rgb) : DEFAULT_SHADOW_COLOR;
}

/** A plain color: hex, a name, rgb() or hsl(). Anything else is left out. */
const SAFE = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%/+-]{1,60}\))$/i;

const num = (n: number) => String(Math.round(n * 10000) / 10000);

/**
 * The canvas <defs> element, or null off the DOM. Made only when `make` is set (something is about
 * to be written): a slate without paint keeps the canvas it always had.
 */
const foundDefs = new WeakMap<Element, Element>();

function defsOf(canvas: any, make = true): Element | null {
  if (!make) {
    const root: Element | undefined = canvas?.node;
    if (!root) return null;
    // Every note asks as it is drawn and as it goes: the <defs> found once is kept while it stays on the canvas, and
    // the canvas's children are walked, not copied (a copy of them for each note made a slate cost the square of its size).
    const known = foundDefs.get(root);
    if (known?.parentNode === root) return known;
    for (let el = root.firstElementChild; el; el = el.nextElementSibling) {
      if (el.tagName.toLowerCase() === "defs") {
        foundDefs.set(root, el);
        return el;
      }
    }
    return null;
  }
  try {
    return (canvas?.defs?.()?.node as Element) ?? null;
  } catch {
    return null;
  }
}

/**
 * The def with this id in `defs`, or null. The page's id index finds it at once (each note asks for its own defs as it
 * is drawn and as it goes; a search of a <defs> that holds every line's arrowhead made that cost the square of the
 * slate's size). An id another canvas on the page also uses (one without a scope) falls back to the search.
 */
function defById(defs: Element, id: string): Element | null {
  const found = defs.isConnected ? defs.ownerDocument.getElementById(id) : undefined;
  return found === null ? null : found && defs.contains(found) ? found : defs.querySelector(`[id="${id}"]`);
}

function canvasOfNode(node: any): any {
  return node?.slate?.canvas ?? node?.backgroundRect?.root?.() ?? null;
}

/** The scope of the slate a note is drawn on (defsScope.ts). */
const scopeOfNode = (node: any) => defsScopeOf(canvasOfNode(node));

/** Make or replace the def with this id. */
function replaceDef(defs: Element, id: string, tag: string): Element {
  const old = defById(defs, id);
  const el = defs.ownerDocument!.createElementNS(SVG_NS, tag);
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
    if ((stop.opacity ?? 1) !== 1) attrs["stop-opacity"] = num(stop.opacity!);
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
  // A note that holds a picture shows the picture; its gradient shows once the picture is taken away (Images.clear).
  if (!gradient || !el || node.images?.hasImage() || gradient.stops?.some((s) => s?.color != null && !SAFE.test(s.color))) return false;
  const defs = defsOf(canvasOfNode(node));
  if (!defs) return false;
  const id = gradientIdOf(node.id, scopeOfNode(node));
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

type Size = { width: number; height: number };
const sizeOf = (o: Record<string, any>): Size => ({ width: Math.max(Number(o?.width) || 160, 1), height: Math.max(Number(o?.height) || 160, 1) });

/** The filter region as shares of the note's box, with room for how far the paint reaches. */
function regionFor(reach: { top: number; right: number; bottom: number; left: number }, size: Size): Record<string, string> {
  // Each margin rounded up to a thousandth, so the region never falls short of the reach.
  const share = (n: number, of: number) => Math.ceil(Math.max(0.05, n / of) * 1000) / 1000;
  const [l, r, t, b] = [share(reach.left, size.width), share(reach.right, size.width), share(reach.top, size.height), share(reach.bottom, size.height)];
  return { x: num(-l), y: num(-t), width: num(1 + l + r), height: num(1 + t + b) };
}

/** A filter in the note's bounding-box units (see the note at the top). */
function boxFilter(defs: Element, id: string, reach: { top: number; right: number; bottom: number; left: number }, size: Size): Element {
  const filter = replaceDef(defs, id, "filter");
  filter.setAttribute("filterUnits", "objectBoundingBox");
  filter.setAttribute("primitiveUnits", "objectBoundingBox");
  filter.setAttribute("color-interpolation-filters", "sRGB");
  for (const [key, value] of Object.entries(regionFor(reach, size))) filter.setAttribute(key, value);
  return filter;
}

/** A blur of so many canvas units, as shares of the box ("x y"). */
const blurOf = (units: number, size: Size) => `${num(units / size.width)} ${num(units / size.height)}`;

/** Shadow layers into a filter: each blurred, offset and colored; returns their result names. */
function writeShadowLayers(filter: Element, level: Elevation | null | undefined, color: string, size: Size): string[] {
  const results: string[] = [];
  (level ? ELEVATION_LAYERS[level] ?? [] : []).forEach((layer, i) => {
    const name = `s${i}`;
    child(filter, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: blurOf(layer.blur, size), result: `${name}b` });
    child(filter, "feOffset", { in: `${name}b`, dx: num(layer.dx / size.width), dy: num(layer.dy / size.height), result: `${name}o` });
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

/** A note's elevation filter: the level's two shadow layers in the shadow color, for a box of this size. */
export function writeElevationFilter(defs: Element, id: string, level: Elevation, shadowColor: string | null | undefined, size: Size): string | null {
  if (level === "e0" || !(ELEVATIONS as readonly string[]).includes(level)) return null;
  const filter = boxFilter(defs, id, shadowReach(level), size);
  writeMerge(filter, writeShadowLayers(filter, level, normalColor(shadowColor), size));
  return id;
}

/** A note's glow filter (with its elevation layers under the glow when it has both). */
export function writeGlowFilter(defs: Element, id: string, glow: NoteGlow, level: Elevation | null | undefined, shadowColor: string | null | undefined, size: Size): string {
  const shadow = shadowReach(level);
  const spread = glow.radius * 2.5;
  const reach = { top: Math.max(shadow.top, spread), right: Math.max(shadow.right, spread), bottom: Math.max(shadow.bottom, spread), left: Math.max(shadow.left, spread) };
  const filter = boxFilter(defs, id, reach, size);
  const shadows = writeShadowLayers(filter, level && level !== "e0" ? level : null, normalColor(shadowColor), size);
  child(filter, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: blurOf(glow.radius / 2, size), result: "gb" });
  child(filter, "feFlood", { "flood-color": glow.color, "flood-opacity": num(glow.opacity), result: "gc" });
  child(filter, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" });
  writeMerge(filter, [...shadows, "glow"]);
  return id;
}

/** True when a filter attribute value is one of the paint filters (elevation or glow). */
export const isPaintFilter = (value: unknown) => /^url\(#sb-(elev|glow)-/.test(String(value ?? ""));

/** The paint filter a note's shape wears now (written for its size), or null when its paint asks for none. */
export function paintFilterOf(node: any): string | null {
  const o = node?.options ?? {};
  const level: Elevation | null = (ELEVATIONS as readonly string[]).includes(o.elevation) ? o.elevation : null;
  const defs = defsOf(canvasOfNode(node), Boolean(o.glow || (level && level !== "e0")));
  if (!defs) return null;
  const scope = scopeOfNode(node);
  const [glowId, elevationId] = [glowIdOf(node.id, scope), elevationIdOf(node.id, scope)];
  if (o.glow) {
    defById(defs, elevationId)?.remove();
    return writeGlowFilter(defs, glowId, o.glow, level, o.shadowColor, sizeOf(o));
  }
  defById(defs, glowId)?.remove();
  if (!level || level === "e0") {
    defById(defs, elevationId)?.remove();
    return null;
  }
  return writeElevationFilter(defs, elevationId, level, o.shadowColor, sizeOf(o));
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
}

// ─── Effect filters (Filters.ts: dropShadow, postItNote, pencil) ─────

const EFFECTS: Record<string, [string, { dx: number; dy: number; blur: number; opacity: number } | null]> = {
  dropShadow: ["sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }],
  postItNote: ["sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }],
  pencil: ["sb-pencil-filter", null],
};

/**
 * An effect's <filter> on the canvas an element is drawn on, written into its <defs> the first time: one per slate,
 * named in its scope (sb-drop-shadow-<scope>, sb-postit-drop-shadow-<scope>, sb-pencil-filter-<scope>). A shadow is
 * the CSS drop-shadow(dx dy blur color) it replaced (the CSS blur radius is twice the SVG standard deviation), and its
 * id keeps "drop-shadow", so `[filter*="drop-shadow"]` (slateboxjs.css's moving rule, PanZoom's shadow count) finds
 * it. The pencil jitters the edges with feTurbulence and feDisplacementMap. null off a canvas, or for another effect.
 */
export function effectFilterId(element: any, effect: string): string | null {
  const known = EFFECTS[effect];
  const root = element?.root?.();
  const defs = known ? defsOf(root) : null;
  if (!known || !defs) return null;
  const scope = defsScopeOf(root);
  const id = scope ? `${known[0]}-${scope}` : known[0];
  if (defById(defs, id)) return id;
  const filter = replaceDef(defs, id, "filter");
  const shadow = known[1];
  const box = shadow ? { x: "-25%", y: "-25%", width: "160%", height: "170%", "color-interpolation-filters": "sRGB" } : { x: "-10%", y: "-10%", width: "120%", height: "120%" };
  for (const [key, value] of Object.entries(box)) filter.setAttribute(key, value);
  if (shadow) {
    child(filter, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: shadow.blur / 2, result: "b" });
    child(filter, "feOffset", { in: "b", dx: shadow.dx, dy: shadow.dy, result: "o" });
    child(filter, "feFlood", { "flood-color": "#000000", "flood-opacity": shadow.opacity, result: "c" });
    child(filter, "feComposite", { in: "c", in2: "o", operator: "in", result: "s" });
    writeMerge(filter, ["s"]);
  } else {
    child(filter, "feTurbulence", { type: "fractalNoise", baseFrequency: 0.03, numOctaves: 3, seed: 1, result: "noise" });
    child(filter, "feDisplacementMap", { xChannelSelector: "R", yChannelSelector: "G", scale: 3, in: "SourceGraphic", in2: "noise" });
  }
  return id;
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
    const id = gradientIdOf(node.id, scopeOfNode(node));
    const defs = defsOf(canvasOfNode(node), false);
    if (defs) defById(defs, id)?.remove();
    let current;
    try {
      current = el?.attr?.("fill");
    } catch {
      /* no fill to read */
    }
    if (String(current).startsWith(`url(#${id})`)) node.applyShapeFill?.(el, node.options.backgroundColor);
  }
  paintShapeFilter(node);
}

/** A note left the canvas: its own defs go with it. */
export function removeNotePaint(node: any): void {
  const defs = defsOf(canvasOfNode(node), false);
  if (!defs) return;
  const scope = scopeOfNode(node);
  for (const id of [gradientIdOf(node.id, scope), glowIdOf(node.id, scope), elevationIdOf(node.id, scope)]) defById(defs, id)?.remove();
}

/** A note's shadow and glow are measured in its box: a new size rewrites them. */
export function resizeNotePaint(node: any): void {
  const o = node?.options;
  if (o?.glow || (o?.elevation && o.elevation !== "e0")) paintShapeFilter(node);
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
  root.querySelector(`g[${BACKDROP_ATTR}]`)?.remove();
  const old = defsOf(canvas, false);
  if (old) for (const glow of Array.from(old.querySelectorAll('[id^="sb-bg-glow-"]'))) glow.remove();
  const list = Array.isArray(glows) ? glows.filter((g) => g && [g.x, g.y, g.radius, g.opacity].every((n) => Number.isFinite(n)) && SAFE.test(g.color)) : [];
  if (!list.length) return;
  const defs = defsOf(canvas);
  if (!defs) return;
  const doc = root.ownerDocument!;
  const scope = defsScopeOf(root);
  const group = doc.createElementNS(SVG_NS, "g");
  group.setAttribute(BACKDROP_ATTR, "");
  group.setAttribute("pointer-events", "none");
  list.forEach((glow, i) => {
    const id = noteDefId("sb-bg-glow", i, scope);
    const grad = replaceDef(defs, id, "radialGradient");
    child(grad, "stop", { offset: 0, "stop-color": glow.color, "stop-opacity": num(glow.opacity) });
    child(grad, "stop", { offset: 1, "stop-color": glow.color, "stop-opacity": 0 });
    child(group, "circle", { cx: num(glow.x), cy: num(glow.y), r: num(glow.radius), fill: `url(#${id})` });
  });
  // Behind everything but the defs: the first painted content.
  const firstContent = Array.from(root.childNodes).find((n) => (n as Element).tagName?.toLowerCase?.() !== "defs") ?? null;
  root.insertBefore(group, firstContent);
}

/**
 * A slate background's layers with its paper grain laid over them (backgroundGrain.ts). `reapply` is for the canvas
 * entry's stand-in (paintLazy.ts), which paints the background again once this code is here; here it is never needed.
 */
export function withBackgroundGrain(base: ContainerBackground, grain: unknown, _reapply?: () => void): ContainerBackground {
  return withGrain(base, grain);
}
