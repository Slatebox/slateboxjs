import type { GradientStop } from "./infographic";

/**
 * A linear gradient's line across the unit box for an angle (degrees clockwise from left to
 * right), long enough that the first and last stop reach the box's corners, as CSS draws it.
 */
export function linearGradientLine(angle: number = 90): { x1: number; y1: number; x2: number; y2: number } {
  const rad = (angle * Math.PI) / 180;
  const [cos, sin] = [Math.cos(rad), Math.sin(rad)];
  const half = (Math.abs(cos) + Math.abs(sin)) / 2;
  const round = (n: number) => Math.round(n * 10000) / 10000 + 0;
  return { x1: round(0.5 - cos * half), y1: round(0.5 - sin * half), x2: round(0.5 + cos * half), y2: round(0.5 + sin * half) };
}

/**
 * A note's fill as text, taken apart: one color, or a first slate's several with dashes between them ("90-#fff-#000:20-red").
 * Before those may stand the angle Slatebox 1 drew them at, counterclockwise from left to right; `angle` is it clockwise, as
 * a note gradient has it. A color may say its place in percent; the others lie evenly between those that do. (Only a short
 * text is read as several colors: of a longer one the first is given.)
 */
export function olderFill(fill: string): { angle: number; stops: GradientStop[] } {
  const short = fill.length < 99;
  let colors = (short ? fill.split(/-(?![^()]*\))/) : fill.split("-")).filter(Boolean);
  const turn = colors.length > 1 && /^\s*\d+(\.\d+)?\s*$/.test(colors[0]) ? Number(colors.shift()) : 0;
  if (!short) colors = colors.slice(0, 1);
  const last = colors.length - 1, places = colors.map((color) => /:(\d+(?:\.\d+)?)\s*$/.exec(color)?.[1]);
  const at = places.map((place, i) => (place ? Math.min(1, Number(place) / 100) : i === last && i ? 1 : i ? NaN : 0));
  const stops = colors.map((color, i) => {
    if (i) {
      let next = i;
      while (!(at[next] >= 0)) next++;
      at[i] = Math.max(at[i - 1], Math.min(1, at[i - 1] + (at[next] - at[i - 1]) / (next - i + 1)));
    }
    return { offset: at[i], color: places[i] ? color.slice(0, color.lastIndexOf(":")) : color };
  });
  return { angle: (360 - (turn % 360)) % 360, stops };
}

/** The one color a small stand-in for a note is filled with (the overview map, a plug's ghost): the first of its fill's. */
export const firstColor = (fill: unknown): string | undefined => (fill ? olderFill(String(fill)).stops[0]?.color : undefined);
