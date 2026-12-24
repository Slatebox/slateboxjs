/** Fills of more than one color, pictures and drawings, painted for the sheet of fills (atlas.ts). */
import { sheetWriter, type Styled } from "../../core/legacySheets";
import { parseArtwork } from "../../operations/artwork-sanitize";
import { linearGradientLine } from "../../operations/keys/paint";
import { drawnParts, drawsTooMuch, type SvgPart } from "../../operations/svg-parts";
import { outlineOf, type NoteLook } from "./notes";

/** Pictures by address, loaded once. One its host will not share is null: the note's own color shows. */
export class Pictures {
  private known = new Map<string, HTMLImageElement | null | "loading">();
  private waiting: Array<() => void> = [];
  constructor(private readonly loaded: () => void) {}
  get(url: string): HTMLImageElement | null {
    const found = this.known.get(url);
    if (found !== undefined) return found === "loading" ? null : found;
    this.known.set(url, "loading");
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => { this.known.set(url, image); this.loaded(); this.told(); };
    const none = (gone: boolean) => { if (gone) this.gone.add(url); this.known.set(url, null); this.told(); };
    // Asked for once more, only to be seen: one the canvas has and this may not read is missed, and one that is nowhere is not.
    image.onerror = () => { if (/^data:/.test(url)) { none(true); return; } const seen = new Image(); seen.onload = () => none(false); seen.onerror = () => none(true); seen.src = url; };
    image.src = url;
    return null;
  }
  private gone = new Set<string>();
  /** Nothing is missed without it: it is here, or the canvas cannot show it either. */
  done = (url: string): boolean => this.ready(url) || this.gone.has(url);
  /** Part of a picture's mark: it is painted again when it has loaded. */
  ready = (url: string): boolean => typeof this.known.get(url) === "object" && this.known.get(url) !== null;
  /** Resolves when none of those asked for is still on its way. */
  settled(): Promise<void> { return new Promise((done) => { this.waiting.push(done); this.told(); }); }
  private told() { if (![...this.known.values()].includes("loading")) this.waiting.splice(0).forEach((done) => done()); }
  clear() { this.known.clear(); this.gone.clear(); this.told(); }
}

type Pen = CanvasRenderingContext2D;

function gradientOf(note: NoteLook, pen: Pen): CanvasGradient | null {
  const g = note.options.fillGradient, { w, h } = note;
  const parts = note.fill.split("-").filter(Boolean);
  const stops: Array<{ offset: number; color: string; opacity?: number }> = g?.stops?.length ? g.stops : parts.length > 1 ? [{ offset: 0, color: parts[0] }, { offset: 1, color: parts[parts.length - 1] }] : [];
  if (stops.length < 2) return null;
  // Written in the unit box, as SVG's objectBoundingBox, so a radial one is an oval on a wide note.
  let made: CanvasGradient;
  if (g?.type === "radial") {
    const x = g.center?.x ?? 0.5, y = g.center?.y ?? 0.5;
    made = pen.createRadialGradient(x, y, 0, x, y, g.radius ?? 0.5);
  } else {
    const line = linearGradientLine(g?.stops ? g.angle ?? 90 : 0);
    made = pen.createLinearGradient(line.x1, line.y1, line.x2, line.y2);
  }
  pen.scale(w, h);
  for (const stop of stops) { try { made.addColorStop(Math.min(1, Math.max(0, stop.offset)), faded(stop.color, stop.opacity ?? 1)); } catch { /* a color it cannot read */ } }
  return made;
}

const faded = (color: string, opacity: number) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(color.trim());
  return hex && opacity < 1 ? `#${hex[1]}${Math.round(opacity * 255).toString(16).padStart(2, "0")}` : color;
};

/** Laid over (cover) or whole inside (contain) the note's box, as core/Images.ts does. */
function placePicture(pen: Pen, image: HTMLImageElement, note: NoteLook) {
  const o = note.options, iw = image.naturalWidth || o.imageOrigWidth || 1, ih = image.naturalHeight || o.imageOrigHeight || 1;
  const k = (o.imageFit === "cover" ? Math.max : Math.min)(note.w / iw, note.h / ih);
  pen.drawImage(image, (note.w - iw * k) / 2, (note.h - ih * k) / 2, iw * k, ih * k);
}

/**
 * Whether the canvas draws it: an artwork note holds nothing but what it may (core/ArtworkDraw.ts), and an icon no more than
 * a browser draws at once (core/legacySvg.ts), such as a symbol used ten times in one that is used ten times.
 */
function draws(svg: Element, { artwork, svgContent }: Record<string, any>): boolean {
  if (artwork) return Boolean(parseArtwork(svgContent));
  const all = svg.cloneNode(true) as Styled;
  sheetWriter()!(all, svgContent.length);
  // Counted with what its sheets and its styles say.
  for (const el of [all, ...all.querySelectorAll<Styled>("*")]) {
    const { style } = el;
    if (style) style.cssText = (el.css ?? "") + (el.getAttribute("style") ?? "");
    Object.assign(el, { name: el.localName, attrs: [...Array.from(el.attributes, ({ name, value }) => [name, value]), ...Array.from(style ?? [], (name) => [name, style.getPropertyValue(name)])] });
  }
  return !drawsTooMuch(drawnParts(all as unknown as SvgPart));
}

/** The address of a note's drawing as a picture on its own: nothing in it can run or fetch. null when it cannot be read. */
export function artworkUrl(note: NoteLook): string | null {
  const o = note.options;
  if (typeof o.svgContent !== "string" || o.svgContent.length > 400_000 || typeof DOMParser === "undefined") return null;
  const svg = new DOMParser().parseFromString(o.svgContent, "image/svg+xml").documentElement;
  if (svg.nodeName !== "svg" || svg.querySelector("parsererror")) return null;
  if (!draws(svg, o)) return null;
  const art = o.artwork, tokens = art?.tokens ?? {};
  for (const [slot, attribute] of [["data-sb-token-fill", "fill"], ["data-sb-token-stroke", "stroke"], ["data-sb-token-stop", "stop-color"]]) {
    for (const el of svg.querySelectorAll(`[${slot}]`)) { const color = tokens[el.getAttribute(slot)!]; if (typeof color === "string") el.setAttribute(attribute, color); }
  }
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.setAttribute("width", String(note.w));
  svg.setAttribute("height", String(note.h));
  if (Array.isArray(art?.viewBox)) svg.setAttribute("viewBox", art.viewBox.join(" "));
  if (art?.fit) svg.setAttribute("preserveAspectRatio", art.fit === "none" ? "none" : `${art.align ?? "xMidYMid"} ${art.fit}`);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
}

const artwork = new WeakMap<object, string | null>();
/** Every picture a note needs. */
export function pictureUrls(note: NoteLook): string[] {
  const o = note.options, urls = typeof o.image === "string" && o.image ? [o.image] : [];
  if (o.svgContent) {
    // What the reading of it throws on (half a character, a sheet of styles) is a drawing that cannot be read.
    if (!artwork.has(o)) { let url: string | null = null; try { url = artworkUrl(note); } catch { /* none */ } artwork.set(o, url); }
    const url = artwork.get(o);
    if (url) urls.push(url);
  }
  return urls;
}

/** The whole of a solid's top, corner to corner: the part's own outline cuts it. `under` is its plain color. */
export function paintTop(pen: Pen, note: NoteLook, pictures: Pictures, under: string) {
  pen.fillStyle = under;
  pen.fillRect(0, 0, note.w, note.h);
  pen.save();
  const gradient = gradientOf(note, pen);
  if (gradient) { pen.fillStyle = gradient; pen.fillRect(0, 0, 1, 1); }
  pen.restore();
  for (const url of pictureUrls(note)) { const image = pictures.get(url); if (image) placePicture(pen, image, note); }
}

/** A note that is not a solid, as the canvas draws it but for its words. */
export function paintFlat(pen: Pen, note: NoteLook, pictures: Pictures) {
  const o = note.options, opacity = o.opacity === undefined ? 1 : Number(o.opacity) || 0, rule = o.fillRule === "evenodd" ? "evenodd" : "nonzero";
  if (o.svgContent) {
    for (const url of pictureUrls(note)) { const image = pictures.get(url); if (image) pen.drawImage(image, 0, 0, note.w, note.h); }
    return;
  }
  const path = outlineOf(note);
  pen.globalAlpha = opacity;
  const image = typeof o.image === "string" && o.image ? pictures.get(o.image) : null;
  pen.save();
  if (image) {
    pen.clip(path, rule);
    placePicture(pen, image, note);
  } else if (o.image) {
    pen.fillStyle = /^#|^rgb/.test(note.fill) ? note.fill : "#d8dde6";
    pen.fill(path, rule);
  } else {
    pen.save();
    const gradient = gradientOf(note, pen);
    pen.restore();
    if (gradient) { pen.clip(path, rule); pen.scale(note.w, note.h); pen.fillStyle = gradient; pen.fillRect(0, 0, 1, 1); }
    else if (note.fill !== "none" && note.fill !== "transparent") { pen.fillStyle = note.fill; pen.fill(path, rule); }
  }
  pen.restore();
  if (note.border) {
    pen.globalAlpha = note.border.opacity;
    pen.strokeStyle = note.border.color;
    pen.lineWidth = note.border.inside + note.border.outside;
    pen.stroke(path);
  }
}

/** A smart component, which is changed in 2D. */
export function paintBoard(pen: Pen, w: number, h: number, title: string, dark: boolean) {
  pen.beginPath();
  pen.roundRect?.(1, 1, w - 2, h - 2, 12);
  pen.fillStyle = dark ? "#1d2433" : "#f5f7fb";
  pen.fill();
  pen.strokeStyle = dark ? "#3b4560" : "#cfd6e4";
  pen.lineWidth = 2;
  pen.stroke();
  pen.textAlign = "center";
  pen.fillStyle = dark ? "#e6eaf4" : "#1b2333";
  const size = Math.min(28, w / 14);
  pen.font = `600 ${size}px system-ui, sans-serif`;
  pen.fillText(title, w / 2, h / 2 - size * 0.2, w - 24);
  pen.fillStyle = dark ? "#9aa5bd" : "#5b667c";
  pen.font = `${size * 0.62}px system-ui, sans-serif`;
  pen.fillText("Edit this board in 2D", w / 2, h / 2 + size * 1.1, w - 24);
}
