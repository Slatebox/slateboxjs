/**
 * What a note wears in 3D when its color alone does not say it: the whole of it as the canvas draws it (its drawing or
 * photo, a dashed border, the lines inside its outline, its shadow or glow), painted once for the sheet of fills. Lying
 * flat it is this picture that is seen, so the first frame of a talk is the flat slate.
 */
import { ELEVATION_LAYERS } from "../../../operations/infographic";
import type { Kit } from "../solid-stage";
import type { NoteLook } from "../notes";
import type { Pictures } from "../fills";

type Pen = CanvasRenderingContext2D;
/** Lengths of a dash and its gap, in border widths (Node.borderDashArray). */
const DASHES: Record<string, number[]> = { "-": [3, 1], dashed: [3, 1], ".": [1, 1], dotted: [1, 1], "--.": [8, 3, 1, 3], combo: [8, 3, 1, 3] };
export const dashOf = (o: Record<string, any>): number[] | null => (o.borderStyle && Object.prototype.hasOwnProperty.call(DASHES, o.borderStyle) ? DASHES[o.borderStyle].map((n) => n * (Number(o.borderWidth) || 1)) : null);

interface Shade { dx: number; dy: number; blur: number; color: string }
const clear = (color: string, opacity: number): string => { const hex = /^#([0-9a-f]{6})$/i.exec(color?.trim?.() ?? ""), n = hex ? parseInt(hex[1], 16) : null; return n === null ? (/^#[0-9a-f]{3}$/i.test(color ?? "") ? clear(`#${[...color.trim().slice(1)].map((c) => c + c).join("")}`, opacity) : `rgba(0,0,0,${opacity})`) : `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${opacity})`; };
/** The shadows and the glow a note has on the canvas, the widest at the back. blur: the spread of the light, as SVG has it. */
export function shadesOf(o: Record<string, any>): Shade[] {
  const layers = (ELEVATION_LAYERS as Record<string, ReadonlyArray<{ dx: number; dy: number; blur: number; opacity: number }>>)[o.elevation] ?? [], out = [...layers].reverse().map(({ dx, dy, blur, opacity }) => ({ dx, dy, blur, color: clear(o.shadowColor ?? "#000000", opacity) }));
  if (o.glow?.radius > 0) out.push({ dx: 0, dy: 0, blur: o.glow.radius / 2, color: clear(o.glow.color, Number(o.glow.opacity ?? 1)) });
  if (!out.length && o.effect === "dropShadow") out.push({ dx: 3, dy: 3, blur: 4, color: "rgba(0,0,0,.3)" });
  return out;
}
/** How far past its box a note is painted. */
export const spillOf = (note: NoteLook): number => Math.ceil(Math.max(note.border && !note.options.svgContent ? note.border.outside + 1 : 0, note.options.effect === "blur" ? 6 : 0, ...shadesOf(note.options).map(({ dx, dy, blur }) => Math.max(Math.abs(dx), Math.abs(dy)) + blur * 3)));

/** Draws `paint` once out of sight, then only its shadows: each in one go, or the parts of it would shade one another. */
function shaded(pen: Pen, w: number, h: number, pad: number, shades: Shade[], paint: (pen: Pen) => void, own = true) {
  const at = pen.getTransform(), k = Math.max(0.05, Math.hypot(at.a, at.b)), canvas = document.createElement("canvas"), wide = (w + 2 * pad) * k, away = 4 * (wide + 1000);
  canvas.width = Math.max(1, Math.ceil(wide)); canvas.height = Math.max(1, Math.ceil((h + 2 * pad) * k));
  const inner = canvas.getContext("2d");
  if (!inner) return paint(pen);
  inner.setTransform(k, 0, 0, k, pad * k, pad * k);
  paint(inner);
  pen.save();
  pen.setTransform(1, 0, 0, 1, at.e - pad * k, at.f - pad * k);
  for (const { dx, dy, blur, color } of shades) { pen.shadowColor = color; pen.shadowBlur = blur * 2 * k; pen.shadowOffsetX = away + dx * k; pen.shadowOffsetY = dy * k; pen.drawImage(canvas, -away, 0); }
  pen.shadowColor = "transparent";
  if (own) pen.drawImage(canvas, 0, 0);
  pen.restore();
}

/** The whole note but for its words, its top left at 0, 0. */
export function paintWhole(pen: Pen, note: NoteLook, pictures: Pictures, kit: Pick<Kit, "paintFlat">) {
  const o = note.options, { border } = note, own = (to: Pen) => {
    to.save();
    if (border && !border.outside) { to.beginPath(); to.rect(0, 0, note.w, note.h); to.clip(); }
    const dash = dashOf(o);
    if (dash && border) to.setLineDash(dash);
    kit.paintFlat(to, border && !border.outside ? { ...note, border: { ...border, outside: border.inside } } : note, pictures);
    to.restore();
  };
  const shades = shadesOf(o);
  if (o.effect === "blur" && !shades.length && "filter" in pen) { pen.save(); pen.filter = `blur(${2 * Math.hypot(pen.getTransform().a, pen.getTransform().b)}px)`; own(pen); pen.restore(); }
  else if (shades.length) shaded(pen, note.w, note.h, spillOf(note), shades, own); else own(pen);
}

/** The light round a note that is a lamp. */
export const haloOf = (note: NoteLook): number => Math.max(14, Math.min(70, note.options.glow?.radius ? note.options.glow.radius * 1.6 : Math.min(note.w, note.h) * 0.3));
export function paintHalo(pen: Pen, note: NoteLook, pictures: Pictures, kit: Pick<Kit, "paintFlat">, color: string) {
  const r = haloOf(note), soft = { dx: 0, dy: 0, color };
  shaded(pen, note.w, note.h, r * 1.6, [{ ...soft, blur: r * 0.5 }, { ...soft, blur: r * 0.24 }], (to) => kit.paintFlat(to, note, pictures), false);
}
