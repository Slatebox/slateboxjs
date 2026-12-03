/**
 * backgroundGrain.ts: a slate background's paper grain as a CSS layer, laid over its other layers
 * (containerBackground.ts). The canvas entry fetches it with the note paint (Paint.ts), so a page with no grain never does.
 */
import type { ContainerBackground } from "./containerBackground";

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
export function withGrain(paint: ContainerBackground, grain: unknown): ContainerBackground {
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
