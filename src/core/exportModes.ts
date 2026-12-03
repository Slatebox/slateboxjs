/**
 * exportModes.ts (owner: engine builder Y; E5): what the portable and designTools exports do to
 * the cloned canvas before it is written out. See docs/infographics-engine-contract.md section 5.
 *
 * portable: fonts embedded (woff2 the app's server subsets), real filters kept, a11y title and
 *   desc, editor cruft gone (every data-* but the role attributes), no mix-blend-mode, no url()
 *   to anything outside the file.
 * designTools (Canva, Illustrator, Figma): no <style> and no CSS, presentation attributes only;
 *   filters flattened to plain translucent shapes; line markers drawn as plain paths; text
 *   transforms are already characters (the canvas draws them so); fonts named, not embedded.
 *
 * Everything that had to be left out or changed is said in a warning sentence, never done
 * silently.
 */
import { ELEVATION_LAYERS, DESIGN_TOOLS_MAX_BYTES, type EmbeddedFont, type ExportA11y, type ExportMode, type FontStyle, type UsedFont } from "../operations/infographic";
import { readFontWeight } from "../operations/keys/type";

const SVG_NS = "http://www.w3.org/2000/svg";
/** The role attributes portable and designTools keep (keepRoles), and the app relies on. */
export const ROLE_ATTRIBUTES = ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"] as const;

/** CSS properties that are also SVG presentation attributes: designTools writes them as attributes. */
const PRESENTATION = new Set([
  "fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin",
  "stroke-miterlimit", "stroke-dasharray", "stroke-dashoffset", "opacity", "color", "visibility", "display",
  "font-family", "font-size", "font-weight", "font-style", "letter-spacing", "word-spacing", "text-anchor",
  "dominant-baseline", "text-decoration", "stop-color", "stop-opacity", "clip-path", "clip-rule", "mask",
  "flood-color", "flood-opacity", "paint-order", "vector-effect", "shape-rendering",
]);
/** CSS that only matters on the canvas (the root's size in its page, the pointer): dropped from designTools without a word. */
const VIEW_ONLY_CSS = new Set(["width", "height", "cursor", "pointer-events", "user-select", "-webkit-user-select", "touch-action", "transition", "will-change", "outline"]);

const SAFE_FAMILY = /^[A-Za-z0-9 _.-]{1,80}$/;
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
const GENERIC_FAMILIES = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);

export interface ModeOptions {
  mode: ExportMode;
  embedFonts?: EmbeddedFont[];
  a11y?: ExportA11y;
  keepRoles?: boolean;
}

// ─── fonts ──────────────────────────────────────────────────────────

/** The first family of a font-family list, without quotes. */
function primaryFamily(value: string | null): string {
  return String(value || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}

/** An attribute's value on the element or the nearest ancestor that sets it (as SVG inherits it). */
function inherited(el: Element, name: string, stop: Element): string | null {
  for (let at: Element | null = el; at; at = at.parentElement) {
    const value = at.getAttribute(name) || (at as any).style?.getPropertyValue?.(name) || "";
    if (value) return value;
    if (at === stop) break;
  }
  return null;
}

/**
 * Every font face the picture draws, and the characters each needs (after text transforms, which
 * the canvas has already drawn as characters). Read from the picture itself, so line labels and
 * anything else a note draws are counted.
 */
export function facesIn(svgNode: Element): UsedFont[] {
  const faces = new Map<string, UsedFont & { set: Set<string> }>();
  for (const text of Array.from(svgNode.querySelectorAll("text"))) {
    const chars = (text.textContent || "").replace(/[\r\n\t]/g, "");
    if (!chars.trim()) continue;
    const family = primaryFamily(inherited(text, "font-family", svgNode));
    if (!family || GENERIC_FAMILIES.has(family.toLowerCase())) continue;
    const weight = readFontWeight(inherited(text, "font-weight", svgNode) ?? undefined);
    const style: FontStyle = inherited(text, "font-style", svgNode) === "italic" ? "italic" : "normal";
    const key = `${family.toLowerCase()}|${weight}|${style}`;
    let face = faces.get(key);
    if (!face) faces.set(key, (face = { family, weight, style, characters: "", set: new Set() }));
    for (const ch of Array.from(chars)) face.set.add(ch);
  }
  return Array.from(faces.values())
    .map(({ set, ...face }) => ({ ...face, characters: Array.from(set).sort().join("") }))
    .sort((a, b) => a.family.localeCompare(b.family) || a.weight - b.weight || a.style.localeCompare(b.style));
}

function embedFontFaces(svgNode: Element, fonts: EmbeddedFont[], warnings: string[]): void {
  const usable = fonts.filter((font) => {
    const ok =
      font && SAFE_FAMILY.test(String(font.family)) && Number.isInteger(font.weight) && font.weight >= 100 && font.weight <= 900 &&
      (font.style === "normal" || font.style === "italic") && typeof font.woff2Base64 === "string" && BASE64.test(font.woff2Base64);
    if (!ok) warnings.push(`A font to embed was left out: ${String(font?.family ?? "unnamed").slice(0, 80)} is not a usable woff2 face.`);
    return ok;
  });
  const used = facesIn(svgNode);
  for (const face of used) {
    const given = usable.some((f) => f.family.toLowerCase() === face.family.toLowerCase() && f.weight === face.weight && f.style === face.style);
    if (!given) warnings.push(`The font ${face.family} ${face.weight}${face.style === "italic" ? " italic" : ""} is drawn but not embedded; viewers without it see a stand-in.`);
  }
  if (!usable.length) return;
  const css = usable
    .map((f) => `@font-face{font-family:"${f.family}";font-weight:${f.weight};font-style:${f.style};src:url(data:font/woff2;base64,${f.woff2Base64}) format("woff2");}`)
    .join("");
  const doc = svgNode.ownerDocument;
  const defs = doc.createElementNS(SVG_NS, "defs");
  const style = doc.createElementNS(SVG_NS, "style");
  style.textContent = css;
  defs.appendChild(style);
  svgNode.insertBefore(defs, svgNode.firstChild);
}

// ─── a11y ───────────────────────────────────────────────────────────

function applyA11y(svgNode: Element, a11y: ExportA11y): void {
  const doc = svgNode.ownerDocument;
  svgNode.querySelectorAll(":scope > title, :scope > desc").forEach((el) => el.remove());
  const title = doc.createElementNS(SVG_NS, "title");
  title.setAttribute("id", "sb-a11y-title");
  title.textContent = String(a11y.title ?? "");
  const desc = doc.createElementNS(SVG_NS, "desc");
  desc.setAttribute("id", "sb-a11y-desc");
  desc.textContent = String(a11y.desc ?? "");
  svgNode.insertBefore(desc, svgNode.firstChild);
  svgNode.insertBefore(title, svgNode.firstChild);
  svgNode.setAttribute("role", "img");
  svgNode.setAttribute("aria-labelledby", "sb-a11y-title sb-a11y-desc");
  // The title and description name the picture now, not the canvas's own label.
  svgNode.removeAttribute("aria-label");
  if (a11y.lang && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(a11y.lang)) svgNode.setAttribute("lang", a11y.lang);
}

// ─── cruft ──────────────────────────────────────────────────────────

/** Editor-only attributes: every data-* but the role attributes, SVG.js's own data, focus and button roles. */
function removeCruft(svgNode: Element, keepRoles: boolean): void {
  const keep = new Set<string>(keepRoles ? ROLE_ATTRIBUTES : []);
  for (const el of [svgNode, ...Array.from(svgNode.querySelectorAll("*"))]) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name;
      if ((name.startsWith("data-") && !keep.has(name)) || name.startsWith("svgjs:") || name === "xmlns:svgjs" || name === "tabindex") {
        el.removeAttribute(name);
      } else if (name === "role" && el !== svgNode && attr.value === "button") {
        el.removeAttribute(name);
      } else if (name === "aria-label" && el !== svgNode && el.tagName.toLowerCase() === "g") {
        // A note group's label repeats its own text for the editor's focus ring.
        el.removeAttribute(name);
      }
    }
  }
}

const OUTSIDE_URL = /url\(\s*(['"]?)(?!#)[^)]*\)/i;

/** No mix-blend-mode anywhere, and no url() to anything outside the file. */
function removeBlendsAndOutsideUrls(svgNode: Element, warnings: string[]): void {
  let blends = 0;
  let outside = 0;
  for (const el of [svgNode, ...Array.from(svgNode.querySelectorAll("*"))]) {
    if (el.hasAttribute("mix-blend-mode")) {
      el.removeAttribute("mix-blend-mode");
      blends++;
    }
    const style = (el as any).style as CSSStyleDeclaration | undefined;
    if (style?.getPropertyValue?.("mix-blend-mode")) {
      style.removeProperty("mix-blend-mode");
      blends++;
    }
    for (const attr of Array.from(el.attributes)) {
      if (attr.name === "style" || !OUTSIDE_URL.test(attr.value)) continue;
      el.removeAttribute(attr.name);
      outside++;
    }
    if (style && OUTSIDE_URL.test(el.getAttribute("style") || "")) {
      for (const prop of Array.from(style)) {
        if (OUTSIDE_URL.test(style.getPropertyValue(prop))) {
          style.removeProperty(prop);
          outside++;
        }
      }
    }
    if (el.getAttribute("style") === "") el.removeAttribute("style");
  }
  if (blends) warnings.push(`Blend modes were taken off ${blends} element${blends === 1 ? "" : "s"}; design tools and some viewers draw them differently.`);
  if (outside) warnings.push(`${outside} reference${outside === 1 ? "" : "s"} to files outside the picture ${outside === 1 ? "was" : "were"} left out.`);
}

function removeForeignObjects(svgNode: Element, warnings: string[]): void {
  const found = Array.from(svgNode.querySelectorAll("foreignObject"));
  if (!found.length) return;
  found.forEach((el) => el.remove());
  warnings.push(`${found.length} embedded web page part${found.length === 1 ? " was" : "s were"} left out (foreignObject).`);
}

function warnOutsidePictures(svgNode: Element, warnings: string[]): void {
  const outside = Array.from(svgNode.querySelectorAll("image")).filter((img) => {
    const href = img.getAttribute("href") || img.getAttribute("xlink:href") || "";
    return href && !/^data:/i.test(href);
  });
  if (outside.length) warnings.push(`${outside.length} picture${outside.length === 1 ? " is" : "s are"} linked, not embedded; export with inlineImages to carry ${outside.length === 1 ? "it" : "them"} in the file.`);
}

// ─── designTools: CSS to attributes ─────────────────────────────────

function cssToAttributes(svgNode: Element, warnings: string[]): void {
  const dropped = new Set<string>();
  const styles = Array.from(svgNode.querySelectorAll("style"));
  if (styles.some((s) => (s.textContent || "").trim())) warnings.push("Style sheets were left out: design tools read presentation attributes only.");
  styles.forEach((s) => s.remove());
  for (const el of [svgNode, ...Array.from(svgNode.querySelectorAll("*"))]) {
    el.removeAttribute("class");
    const raw = el.getAttribute("style");
    if (raw === null) continue;
    const style = (el as any).style as CSSStyleDeclaration | undefined;
    const declarations: Array<[string, string]> = style && style.length
      ? Array.from(style).map((prop) => [prop, style.getPropertyValue(prop)])
      : raw.split(";").map((d) => d.split(":")).filter((d) => d.length >= 2).map(([k, ...v]) => [k.trim().toLowerCase(), v.join(":").trim()]);
    el.removeAttribute("style");
    for (const [prop, value] of declarations) {
      if (!value) continue;
      if (PRESENTATION.has(prop)) el.setAttribute(prop, value);
      else if (!VIEW_ONLY_CSS.has(prop)) dropped.add(prop);
    }
  }
  if (dropped.has("font-variant-numeric")) {
    dropped.delete("font-variant-numeric");
    warnings.push("Tabular figures are left to the font in design tools (font-variant-numeric is CSS).");
  }
  if (dropped.size) warnings.push(`CSS with no attribute form was left out: ${Array.from(dropped).sort().join(", ")}.`);
}

// ─── designTools: filters flattened ─────────────────────────────────

const refId = (value: string | null) => /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(value || "")?.[1] ?? null;
const SHAPES = "rect,circle,ellipse,path,polygon,polyline,line,svg";

/** A copy of a shape, painted one flat color, with no ids, filters or markers of its own. */
function flatCopy(shape: Element, paint: Record<string, string>): Element {
  const copy = shape.cloneNode(true) as Element;
  for (const el of [copy, ...Array.from(copy.querySelectorAll("*"))]) {
    el.removeAttribute("id");
    el.removeAttribute("filter");
    for (const m of ["marker-start", "marker-mid", "marker-end"]) el.removeAttribute(m);
    if (el.matches?.(SHAPES) && el.tagName.toLowerCase() !== "svg") for (const [k, v] of Object.entries(paint)) el.setAttribute(k, v);
  }
  copy.querySelectorAll("text").forEach((t) => t.remove());
  return copy;
}

function insertShadowLayers(shape: Element, layers: ReadonlyArray<{ dx: number; dy: number; blur: number; opacity: number }>, color: string): void {
  const doc = shape.ownerDocument;
  for (const layer of layers) {
    const g = doc.createElementNS(SVG_NS, "g");
    g.setAttribute("transform", `translate(${layer.dx} ${layer.dy})`);
    g.appendChild(
      flatCopy(shape, {
        fill: color,
        "fill-opacity": String(Math.round(layer.opacity * 1000) / 1000),
        stroke: color,
        "stroke-width": String(layer.blur),
        "stroke-opacity": String(Math.round(layer.opacity * 500) / 1000),
        "stroke-linejoin": "round",
      }),
    );
    shape.parentNode!.insertBefore(g, shape);
  }
}

function flattenFilters(slate: any, svgNode: Element, warnings: string[]): void {
  let grain = 0;
  let effects = 0;
  for (const el of Array.from(svgNode.querySelectorAll("[filter]"))) {
    const filter = refId(el.getAttribute("filter"));
    const def = filter ? Array.from(svgNode.querySelectorAll("filter")).find((f) => f.getAttribute("id") === filter) ?? null : null;
    el.removeAttribute("filter");
    if (def?.querySelector("feTurbulence")) {
      el.remove();
      grain++;
      continue;
    }
    const group = el.closest("[data-node-id]");
    const options = group ? slate?.nodes?.one?.(group.getAttribute("data-node-id"))?.options : null;
    const shape = el.matches(SHAPES) ? el : el.querySelector(SHAPES);
    if (!shape?.parentNode) continue;
    let drawn = false;
    if (options?.glow && typeof options.glow.color === "string") {
      const r = Math.max(1, Math.min(60, Number(options.glow.radius) || 8));
      const o = Math.max(0, Math.min(1, Number(options.glow.opacity) || 0.5));
      shape.parentNode.insertBefore(flatCopy(shape, { fill: options.glow.color, "fill-opacity": String(o * 0.35), stroke: options.glow.color, "stroke-width": String(r), "stroke-opacity": String(o * 0.5), "stroke-linejoin": "round" }), shape);
      drawn = true;
    }
    const level = options?.elevation as keyof typeof ELEVATION_LAYERS | undefined;
    if (level && ELEVATION_LAYERS[level]?.length) {
      insertShadowLayers(shape, ELEVATION_LAYERS[level], typeof options.shadowColor === "string" ? options.shadowColor : "#0b1220");
      drawn = true;
    }
    if (!drawn && def?.querySelector("feDropShadow, feOffset")) {
      const flood = def.querySelector("feDropShadow")?.getAttribute("flood-color") || "#000000";
      insertShadowLayers(shape, ELEVATION_LAYERS.e2, flood);
      drawn = true;
    }
    if (!drawn || !level) effects++;
  }
  svgNode.querySelectorAll("filter").forEach((f) => f.remove());
  if (grain) warnings.push("Paper grain was left out: design tools have no noise filter.");
  if (effects) warnings.push(`Effects on ${effects} element${effects === 1 ? " were" : "s were"} drawn as flat shapes (design tools do not keep SVG filters).`);
}

// ─── designTools: markers drawn as paths ────────────────────────────

type Point = { x: number; y: number };
interface PathEnds {
  start: Point;
  startAngle: number;
  end: Point;
  endAngle: number;
}

const angleOf = (from: Point, to: Point) => (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
const same = (a: Point, b: Point) => Math.abs(a.x - b.x) < 1e-9 && Math.abs(a.y - b.y) < 1e-9;

/**
 * Where a path starts and ends, and the direction it runs at each (what orient="auto" turns a
 * marker by). Reads M, L, H, V, C, S, Q, T, A and Z, absolute and relative.
 */
export function pathEnds(d: string): PathEnds | null {
  const tokens = d.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return null;
  let i = 0;
  let cmd = "";
  let cur: Point = { x: 0, y: 0 };
  let subStart: Point = { x: 0, y: 0 };
  let start: Point | null = null;
  let startDir: Point | null = null;
  let end: Point | null = null;
  let endFrom: Point | null = null;
  let bad = false;
  const num = () => {
    const t = tokens[i++];
    const n = t === undefined || /[A-Za-z]/.test(t) ? NaN : Number(t);
    if (!Number.isFinite(n)) bad = true;
    return n;
  };
  const segment = (controls: Point[], to: Point) => {
    const from = cur;
    const firstDistinct = [...controls, to].find((p) => !same(p, from));
    const lastDistinct = [from, ...controls].reverse().find((p) => !same(p, to));
    if (!startDir && firstDistinct) startDir = firstDistinct;
    if (lastDistinct) {
      end = to;
      endFrom = lastDistinct;
    }
    cur = to;
  };
  let lastCtrl: Point | null = null;
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    else if (!cmd) return null;
    const rel = cmd === cmd.toLowerCase();
    const at = (x: number, y: number): Point => (rel ? { x: cur.x + x, y: cur.y + y } : { x, y });
    switch (cmd.toUpperCase()) {
      case "M": {
        cur = at(num(), num());
        subStart = cur;
        if (!start) start = cur;
        cmd = rel ? "l" : "L";
        lastCtrl = null;
        break;
      }
      case "L":
        segment([], at(num(), num()));
        lastCtrl = null;
        break;
      case "H": {
        const x = num();
        segment([], { x: rel ? cur.x + x : x, y: cur.y });
        lastCtrl = null;
        break;
      }
      case "V": {
        const y = num();
        segment([], { x: cur.x, y: rel ? cur.y + y : y });
        lastCtrl = null;
        break;
      }
      case "C": {
        const c1 = at(num(), num());
        const c2 = at(num(), num());
        const to = at(num(), num());
        segment([c1, c2], to);
        lastCtrl = c2;
        break;
      }
      case "S": {
        const c1: Point = lastCtrl ? { x: 2 * cur.x - lastCtrl.x, y: 2 * cur.y - lastCtrl.y } : cur;
        const c2 = at(num(), num());
        const to = at(num(), num());
        segment([c1, c2], to);
        lastCtrl = c2;
        break;
      }
      case "Q": {
        const c = at(num(), num());
        const to = at(num(), num());
        segment([c], to);
        lastCtrl = c;
        break;
      }
      case "T": {
        const c: Point = lastCtrl ? { x: 2 * cur.x - lastCtrl.x, y: 2 * cur.y - lastCtrl.y } : cur;
        segment([c], at(num(), num()));
        lastCtrl = c;
        break;
      }
      case "A": {
        i += 5;
        segment([], at(num(), num()));
        lastCtrl = null;
        break;
      }
      case "Z":
        segment([], subStart);
        lastCtrl = null;
        break;
      default:
        return null;
    }
    if (bad) return null;
  }
  if (!start || !startDir || !end || !endFrom) return null;
  return { start, startAngle: angleOf(start, startDir), end, endAngle: angleOf(endFrom, end) };
}

function endsOf(el: Element): PathEnds | null {
  const tag = el.tagName.toLowerCase();
  if (tag === "path") return pathEnds(el.getAttribute("d") || "");
  if (tag === "line") {
    const n = (a: string) => Number(el.getAttribute(a) || 0);
    return pathEnds(`M${n("x1")} ${n("y1")}L${n("x2")} ${n("y2")}`);
  }
  if (tag === "polyline" || tag === "polygon") {
    const points = (el.getAttribute("points") || "").trim();
    return points ? pathEnds(`M${points}${tag === "polygon" ? "Z" : ""}`) : null;
  }
  return null;
}

/** Draw one marker's children as plain shapes where the marker sits. */
function markerAsShapes(marker: Element, at: Point, angle: number, strokeWidth: number): Element {
  const doc = marker.ownerDocument;
  const num = (name: string, fallback: number) => {
    const v = Number(marker.getAttribute(name));
    return Number.isFinite(v) ? v : fallback;
  };
  const mw = num("markerWidth", 3);
  const mh = num("markerHeight", 3);
  const vb = (marker.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
  const hasVb = vb.length === 4 && vb.every(Number.isFinite) && vb[2] > 0 && vb[3] > 0;
  const [vx, vy, vw, vh] = hasVb ? vb : [0, 0, mw, mh];
  const s = Math.min(mw / vw, mh / vh);
  const off = { x: (mw - vw * s) / 2, y: (mh - vh * s) / 2 };
  const ref = { x: (num("refX", 0) - vx) * s + off.x, y: (num("refY", 0) - vy) * s + off.y };
  const units = marker.getAttribute("markerUnits") === "userSpaceOnUse" ? 1 : strokeWidth || 1;
  const r = (n: number) => Math.round(n * 1000) / 1000;
  const g = doc.createElementNS(SVG_NS, "g");
  g.setAttribute(
    "transform",
    `translate(${r(at.x)} ${r(at.y)}) rotate(${r(angle)}) scale(${r(units)}) translate(${r(-ref.x)} ${r(-ref.y)}) translate(${r(off.x)} ${r(off.y)}) scale(${r(s)}) translate(${r(-vx)} ${r(-vy)})`,
  );
  for (const child of Array.from(marker.children)) {
    const copy = child.cloneNode(true) as Element;
    copy.removeAttribute("id");
    g.appendChild(copy);
  }
  return g;
}

function markersAsPaths(svgNode: Element, warnings: string[]): void {
  let skipped = 0;
  for (const el of Array.from(svgNode.querySelectorAll("[marker-start], [marker-end], [marker-mid]"))) {
    const ends = endsOf(el);
    const width = Number(el.getAttribute("stroke-width")) || 1;
    const drawn: Element[] = [];
    for (const which of ["marker-start", "marker-end"] as const) {
      const id = refId(el.getAttribute(which));
      if (!id) continue;
      const marker = Array.from(svgNode.querySelectorAll("marker")).find((m) => m.getAttribute("id") === id);
      if (!marker || !ends) {
        skipped++;
        continue;
      }
      const orient = marker.getAttribute("orient") || "0";
      const auto = orient === "auto" || orient === "auto-start-reverse";
      const base = which === "marker-start" ? ends.startAngle + (orient === "auto-start-reverse" ? 180 : 0) : ends.endAngle;
      const angle = auto ? base : Number(orient) || 0;
      drawn.push(markerAsShapes(marker, which === "marker-start" ? ends.start : ends.end, angle, width));
    }
    if (el.hasAttribute("marker-mid")) skipped++;
    for (const m of ["marker-start", "marker-mid", "marker-end"]) el.removeAttribute(m);
    let after: Node = el;
    for (const g of drawn) {
      el.parentNode!.insertBefore(g, after.nextSibling);
      after = g;
    }
  }
  svgNode.querySelectorAll("marker").forEach((m) => m.remove());
  if (skipped) warnings.push(`${skipped} line end${skipped === 1 ? "" : "s"} could not be drawn as a plain shape and ${skipped === 1 ? "was" : "were"} left off.`);
}

/**
 * The canvas keeps some definitions outside the part an export clones (the line markers sit in the
 * page's outer <svg>): copy every one the picture points at (url(#id), href="#id") into its own
 * <defs>, so the file stands alone. Repeats for definitions that point at others.
 */
function importOutsideDefs(svgNode: Element, live: Document | null | undefined): void {
  if (!live?.getElementById) return;
  const has = new Set(Array.from(svgNode.querySelectorAll("[id]")).map((el) => el.getAttribute("id")));
  let defs: Element | null = null;
  for (let round = 0; round < 4; round++) {
    const wanted = new Set<string>();
    for (const el of [svgNode, ...Array.from(svgNode.querySelectorAll("*"))]) {
      for (const attr of Array.from(el.attributes)) {
        const ids = attr.name === "href" || attr.name === "xlink:href"
          ? [/^#(.+)$/.exec(attr.value)?.[1]]
          : Array.from(attr.value.matchAll(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g), (m) => m[1]);
        for (const id of ids) if (id && !has.has(id)) wanted.add(id);
      }
    }
    if (!wanted.size) return;
    let added = 0;
    for (const id of wanted) {
      const found = live.getElementById(id);
      if (!found || !/^(marker|filter|linearGradient|radialGradient|clipPath|mask|pattern|symbol)$/.test(found.tagName)) continue;
      if (!defs) {
        defs = svgNode.ownerDocument.createElementNS(SVG_NS, "defs");
        svgNode.insertBefore(defs, svgNode.firstChild);
      }
      defs.appendChild(svgNode.ownerDocument.importNode(found, true));
      has.add(id);
      added++;
    }
    if (!added) return;
  }
}

/** Groups and defs a flattening left empty. */
function removeEmptyDefs(svgNode: Element): void {
  svgNode.querySelectorAll("defs").forEach((d) => {
    if (!d.children.length && !(d.textContent || "").trim()) d.remove();
  });
}

// ─── the mode pass ──────────────────────────────────────────────────

/**
 * Finish a cloned canvas for its mode. Runs before serialization, on the clone only. Returns the
 * warnings it produced (appended to `warnings`).
 */
export function finishForMode(slate: any, svgNode: Element, opts: ModeOptions, warnings: string[]): void {
  const mode = opts.mode;
  if (opts.a11y) applyA11y(svgNode, opts.a11y);
  if (mode === "canvas") return;
  const keepRoles = opts.keepRoles !== false;
  importOutsideDefs(svgNode, slate?.canvas?.node?.ownerDocument);

  if (mode === "designTools") {
    // Needs the notes' data (elevation, glow) and their ids, so it runs before the cruft goes.
    flattenFilters(slate, svgNode, warnings);
    markersAsPaths(svgNode, warnings);
  }
  removeCruft(svgNode, keepRoles);
  removeForeignObjects(svgNode, warnings);
  removeBlendsAndOutsideUrls(svgNode, warnings);
  warnOutsidePictures(svgNode, warnings);

  if (mode === "portable") {
    if (opts.embedFonts?.length) embedFontFaces(svgNode, opts.embedFonts, warnings);
    else {
      const faces = facesIn(svgNode);
      if (faces.length) warnings.push(`No fonts were embedded; viewers without ${faces.map((f) => f.family).filter((f, i, all) => all.indexOf(f) === i).join(", ")} see a stand-in.`);
    }
  } else {
    cssToAttributes(svgNode, warnings);
    removeEmptyDefs(svgNode);
    const faces = facesIn(svgNode);
    if (faces.length) {
      warnings.push(`Fonts are not embedded for design tools; the tool needs: ${faces.map((f) => `${f.family} ${f.weight}${f.style === "italic" ? " italic" : ""}`).join(", ")}.`);
    }
    if (opts.embedFonts?.length) warnings.push("embedFonts is for the portable export; design tools take fonts by name.");
  }
}

/** The size warning for a designTools file over the limit (never a silent cut). */
export function sizeWarning(mode: ExportMode, bytes: number): string | null {
  if (mode !== "designTools" || bytes <= DESIGN_TOOLS_MAX_BYTES) return null;
  return `The file is ${(bytes / 1048576).toFixed(1)} MB, over the ${DESIGN_TOOLS_MAX_BYTES / 1048576} MB design tools take; it may not import.`;
}
