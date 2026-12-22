/**
 * Light, shade and color, in one place: another look (a stage for presenting) is another set of these numbers. The rule
 * all of them keep: a face that looks straight up and is not in a shadow has exactly the color the note has in 2D.
 */
import type { V3 } from "./camera";

export interface Look {
  /** Towards the light. */
  key: V3;
  /** How light a wall is that looks away from the light, and one that looks at it (1 = the note's own color). */
  wall: [number, number];
  /** A wall's shade at its foot, against its top. */
  foot: number;
  /** The floor of a pocket. */
  pocket: number;
  /** How strong the light's shadow is on a note and on the floor, and its color. */
  shadow: number;
  floorShadow: number;
  shade: V3;
  /** The dark hem where a part stands on something. */
  hem: number;
  /** The edge that catches the light, and the edge that turns from it. */
  rim: [number, number];
  /** Laid over the slate's background as the light comes up. */
  backdrop: string;
}

const KEY: V3 = [-0.52, 0.2, 0.83];

const DAY: Look = {
  key: KEY, wall: [0.43, 0.76], foot: 0.86, pocket: 0.86, shadow: 0.2, floorShadow: 0.17, shade: [0.07, 0.1, 0.2], hem: 0.24, rim: [0.62, 0.3],
  backdrop: "radial-gradient(120% 90% at 46% 34%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 46%, rgba(38,52,86,.075) 100%)",
};
const NIGHT: Look = {
  key: KEY, wall: [0.3, 0.6], foot: 0.72, pocket: 0.74, shadow: 0.34, floorShadow: 0.5, shade: [0, 0.005, 0.02], hem: 0.5, rim: [0.5, 0.12],
  backdrop: "radial-gradient(110% 85% at 46% 36%, rgba(126,150,205,.17) 0%, rgba(90,112,168,.06) 45%, rgba(0,0,0,.34) 100%)",
};

/** Looks by name, for a slate with a light and with a dark background. */
export const LOOKS: Record<string, { light: Look; dark: Look }> = { everyday: { light: DAY, dark: NIGHT } };
export const lookOf = (name: string | undefined, dark: boolean): Look => (Object.prototype.hasOwnProperty.call(LOOKS, name ?? "") ? LOOKS[name!] : LOOKS.everyday)[dark ? "dark" : "light"];

export type Rgb = [number, number, number];
let pen: CanvasRenderingContext2D | null | undefined;
const colors = new Map<string, [number, number, number, number]>();
/** Any CSS color as 0 to 1; one that cannot be read is `otherwise`. */
export function cssColor(color: string, otherwise: [number, number, number, number] = [0.5, 0.5, 0.5, 1]): [number, number, number, number] {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color?.trim?.() ?? "");
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return [parseInt(full.slice(0, 2), 16) / 255, parseInt(full.slice(2, 4), 16) / 255, parseInt(full.slice(4, 6), 16) / 255, 1];
  }
  const known = colors.get(color);
  if (known) return known;
  if (pen === undefined) { try { const c = document.createElement("canvas"); c.width = c.height = 1; pen = c.getContext("2d", { willReadFrequently: true }); } catch { pen = null; } }
  if (!pen || !color) return otherwise;
  pen.clearRect(0, 0, 1, 1);
  pen.fillStyle = "#010203";
  pen.fillStyle = color;
  if (pen.fillStyle === "#010203") return otherwise;
  pen.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data, found: [number, number, number, number] = [r / 255, g / 255, b / 255, a / 255];
  if (colors.size > 500) colors.clear();
  colors.set(color, found);
  return found;
}

export const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
/** How light a color looks, 0 to 1. */
export const lightness = ([r, g, b]: ArrayLike<number> & Iterable<number>) => (0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)) ** (1 / 2.2);
