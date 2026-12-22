/**
 * SVG at true size: one unit is one millimeter, the drawing's top left corner at 0, 0. Cut lines only: no fill, no
 * styles, no transforms, because many cutters read none of them. A round hole is a <circle>.
 */
import { plainName, xmlText } from "../escape";
import { arcAngles, pointAt } from "../geom";
import type { Loop, P, Seg, SolidWriter } from "../types";
import { numberText } from "../units";
import { circleOf, flatDrawing, stop } from "./flat";

/** An arc of more than a third of a turn as shorter ones: SVG finds a circle from its two ends, badly for half of one. */
function short(seg: Seg): Seg[] {
  if (seg.k !== "A" && seg.k !== "E") return [seg];
  const turn = seg.k === "A" ? arcAngles(seg).turn : seg.t1 - seg.t0, n = Math.max(1, Math.ceil(Math.abs(turn) / 1.7));
  const points = Array.from({ length: n + 1 }, (_, i) => pointAt(seg, i / n));
  // Written from its ends and its direction alone, so an oval's angles need not be cut to match.
  return points.slice(1).map((b, i) => ({ ...seg, a: points[i], b }));
}

export const writeSvg: SolidWriter = async (model, options) => {
  const drawing = flatDrawing(model, { pockets: false, straight: false }), { scale } = drawing;
  const num = (value: number) => numberText(value), at = ([x, y]: P) => `${num((x - drawing.min[0]) * scale)} ${num((drawing.max[1] - y) * scale)}`;
  const width = num((drawing.max[0] - drawing.min[0]) * scale), height = num((drawing.max[1] - drawing.min[1]) * scale);

  const shape = (loop: Loop, name: string): string => {
    const circle = circleOf(loop);
    if (circle) {
      const [cx, cy] = at(circle.c).split(" "), r = num(circle.r * scale);
      return r === "0" ? tooSmall(name) : `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    }
    let from = at(loop[0].a);
    const start = from, steps: string[] = [];
    for (const seg of loop.flatMap(short)) {
      const to = at(seg.b);
      if (to === from) continue;
      if (seg.k === "L") steps.push(`L${to}`);
      else if (seg.k === "C") steps.push(`C${at(seg.c1)} ${at(seg.c2)} ${to}`);
      // Y is down here, so counter-clockwise is sweep 0 and an oval's own turn changes sign.
      else if (seg.k === "A") steps.push(`A${num(seg.r * scale)} ${num(seg.r * scale)} 0 0 ${seg.ccw ? 0 : 1} ${to}`);
      else steps.push(`A${num(seg.rx * scale)} ${num(seg.ry * scale)} ${num((-seg.phi * 180) / Math.PI)} 0 ${seg.t1 > seg.t0 ? 0 : 1} ${to}`);
      from = to;
    }
    if (steps.length < 2 || (steps.length === 2 && steps.every((step) => step[0] === "L"))) tooSmall(name);
    // The last line back is the Z.
    if (steps[steps.length - 1] === `L${start}`) steps.pop();
    return `<path d="M${start}${steps.join("")}Z"/>`;
  };
  const tooSmall = (name: string) => stop("scale_needed", model.solids.filter((solid) => solid.name === name), `${name} is too small to write at this real size. Check the real size.`);

  const parts = drawing.parts.map(({ solid, outline }) =>
    `<g><title>${xmlText(solid.name)}</title>${outline.flatMap((region) => [region.outer, ...region.holes]).map((loop) => shape(loop, solid.name)).join("")}</g>`);
  const text = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" overflow="visible">\n` +
    `<title>${xmlText(plainName(options.name, "Slate"))}</title>\n<g fill="none" stroke="#000000" stroke-width="0.1">\n${parts.join("\n")}\n</g>\n</svg>\n`;
  return { bytes: new TextEncoder().encode(text), bodies: drawing.bodies, warnings: drawing.warnings };
};
