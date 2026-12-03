/**
 * The CSS a slate's containerStyle paints on its container: a color, a gradient (two or more
 * stops, linear at an angle or radial) or a picture (cover, contain or tiled, with the color laid
 * over it by `backgroundDim` so notes on it stay readable). One answer for the canvas
 * (Slate.applyContainerStyle) and any host that paints the same background around it.
 */
export interface ContainerBackground {
  image: string;
  size: string;
  repeat: string;
  position: string;
}

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
/**
 * A gradient stop the canvas draws: a color (hex, a name, rgb()/hsl()), optionally at a percent.
 * Anything else is left out, so a stored or sent stop can never add a url() or another layer.
 */
const SAFE_STOP = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i;
const DIM_MAX = 0.8;

/** A CSS url() for any stored address: quoted, with the characters that could end it escaped. */
export function cssUrl(url: string): string {
  return `url("${url.replace(/[\\"\n\r\f]/g, (c) => `\\${c.charCodeAt(0).toString(16)} `)}")`;
}

/** The color as rgba() at `alpha`; black when it is not a hex color. */
function veil(color: unknown, alpha: number): string {
  const hex = typeof color === "string" && HEX.test(color.trim()) ? color.trim().slice(1) : "000000";
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${Math.round(alpha * 100) / 100})`;
}

/**
 * Stored stops with offsets ({offset, color, opacity?}) as CSS stops ("#ff0000 25%"), with a hex
 * color's opacity written into it as rgba(). An unreadable stop is left out.
 */
function cssStops(stops: unknown): string[] {
  if (!Array.isArray(stops)) return [];
  const out: string[] = [];
  for (const stop of stops) {
    if (!stop || typeof stop !== "object" || typeof stop.color !== "string" || !Number.isFinite(stop.offset)) continue;
    const color = stop.color.trim();
    const opacity = Number.isFinite(stop.opacity) ? Math.min(Math.max(stop.opacity, 0), 1) : 1;
    const painted = opacity < 1 && HEX.test(color) ? veil(color, opacity) : color;
    const text = `${painted} ${Math.round(Math.min(Math.max(stop.offset, 0), 1) * 10000) / 100}%`;
    if (SAFE_STOP.test(text)) out.push(text);
  }
  return out;
}

/** The side of one grain tile, in CSS px. */
export const GRAIN_TILE = 240;

/**
 * Paper grain as a CSS layer: one tile of feTurbulence fractal noise (grey, stitched so tiles
 * meet without a seam) at the grain's opacity, repeated. No blend mode. Only numbers go into it.
 */
export function grainLayer(grain: unknown): string {
  if (!grain || typeof grain !== "object") return "";
  const g = grain as Record<string, unknown>;
  const clamp = (n: unknown, min: number, max: number, or: number) => (typeof n === "number" && Number.isFinite(n) ? Math.min(Math.max(n, min), max) : or);
  const opacity = clamp(g.opacity, 0, 0.3, 0);
  if (!opacity) return "";
  const frequency = clamp(g.frequency, 0.2, 2, 0.9);
  const seed = Math.round(clamp(g.seed, 0, 9999, 1));
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${GRAIN_TILE}" height="${GRAIN_TILE}">` +
    `<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>` +
    `<rect width="100%" height="100%" filter="url(#n)" opacity="${opacity}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** How many comma-separated layers a CSS background-image value has (commas inside brackets do not count). */
function topLevelCount(value: string): number {
  let depth = 0;
  let count = 1;
  for (const c of value) {
    if (c === "(") depth++;
    else if (c === ")") depth = Math.max(0, depth - 1);
    else if (c === "," && depth === 0) count++;
  }
  return count;
}

/** Lay the grain over a background's layers (or over its plain color). */
function withGrain(paint: ContainerBackground, grain: unknown): ContainerBackground {
  const layer = grainLayer(grain);
  if (!layer) return paint;
  if (!paint.image) return { image: layer, size: `${GRAIN_TILE}px ${GRAIN_TILE}px`, repeat: "repeat", position: "0 0" };
  const count = topLevelCount(paint.image);
  const each = (value: string, fallback: string) => (value ? value : Array(count).fill(fallback).join(", "));
  return {
    image: `${layer}, ${paint.image}`,
    size: `${GRAIN_TILE}px ${GRAIN_TILE}px, ${each(paint.size, "auto")}`,
    repeat: `repeat, ${each(paint.repeat, "repeat")}`,
    position: `0 0, ${each(paint.position, "0% 0%")}`,
  };
}

export function containerBackground(cs: Record<string, any> | undefined | null): ContainerBackground {
  return withGrain(baseBackground(cs), cs?.backgroundGrain);
}

function baseBackground(cs: Record<string, any> | undefined | null): ContainerBackground {
  const none = { image: "", size: "", repeat: "", position: "" };
  if (!cs) return none;
  const stops = Array.isArray(cs.backgroundGradientColors) ? cs.backgroundGradientColors.filter((c: unknown) => typeof c === "string" && SAFE_STOP.test(c.trim())).map((c: string) => c.trim()) : [];
  const placed = cssStops(cs.backgroundGradientStops);
  if (cs.backgroundColorAsGradient && (placed.length > 1 || stops.length > 1)) {
    // Stops with their own offsets win over evenly spaced colors.
    const colors = (placed.length > 1 ? placed : stops).join(", ");
    if (cs.backgroundGradientType === "radial") return { ...none, image: `radial-gradient(circle, ${colors})` };
    const angle = Number(cs.backgroundGradientAngle);
    // A gradient saved without an angle runs top to bottom, as it always has.
    const image = Number.isFinite(angle) && cs.backgroundGradientAngle !== null && cs.backgroundGradientAngle !== undefined
      ? `linear-gradient(${Math.round(((angle % 360) + 360) % 360)}deg, ${colors})`
      : `linear-gradient(${colors})`;
    return { ...none, image };
  }
  if (typeof cs.backgroundImage === "string" && cs.backgroundImage && cs.backgroundImage !== "none") {
    const fit = cs.backgroundSize === "contain" || cs.backgroundSize === "repeat" ? cs.backgroundSize : "cover";
    const dim = Math.min(Math.max(Number(cs.backgroundDim) || 0, 0), DIM_MAX);
    const picture = {
      image: cssUrl(cs.backgroundImage),
      size: fit === "repeat" ? "auto" : fit,
      repeat: fit === "repeat" ? "repeat" : "no-repeat",
      position: "center",
    };
    if (!dim) return picture;
    const over = veil(cs.backgroundColor, dim);
    return {
      image: `linear-gradient(${over}, ${over}), ${picture.image}`,
      size: `100% 100%, ${picture.size}`,
      repeat: `no-repeat, ${picture.repeat}`,
      position: `center, ${picture.position}`,
    };
  }
  return none;
}
