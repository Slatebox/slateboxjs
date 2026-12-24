/**
 * The hand a design's art is drawn in: what can be measured in its other drawings, said in plain sentences for the next
 * one. Line weights are read in the slate's own units, so a drawing twice the size gets a line as thick on the page.
 */
import { parseArtwork } from "../operations";
import { attr, each, elements, type ArtworkElement } from "./tree";
import { hexOf } from "./color";

export interface Piece {
  /** The drawing's markup, and the note it stands in. */
  svg: string;
  width: number;
  height: number;
}

export interface Hand {
  /** Drawings read. */
  pieces: number;
  /** The usual outline, in slate units, when most shapes with a fill have one. */
  outline: number | null;
  outlineColor: string | null;
  /** The usual weight of the lines that are drawn as lines. */
  line: number | null;
  caps: "round" | "square";
  /** flat: one color a shape. soft: gradients or blurs do the shading. */
  shading: "flat" | "soft";
  /** Shapes in a drawing, as a rule. */
  shapes: number;
}

const SHAPES = new Set(["path", "rect", "circle", "ellipse", "line", "polyline", "polygon"]);
const middle = (numbers: number[]): number | null => (numbers.length ? [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)] : null);
const usual = (names: string[]): string | null => {
  const uses = new Map<string, number>();
  for (const name of names) uses.set(name, (uses.get(name) || 0) + 1);
  return [...uses].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
};
const scaleIn = (value: string | undefined): number => {
  const [, x] = /scale\(\s*(-?[\d.]+)/.exec(value ?? "") || [];
  return x ? Math.abs(Number(x)) || 1 : 1;
};

/** Read the hand of some drawings that belong together. Null when there is none to read. */
export function handOf(pieces: Piece[]): Hand | null {
  const outlines: number[] = [];
  const lines: number[] = [];
  const outlineColors: string[] = [];
  const amounts: number[] = [];
  let [read, filled, round, square, soft] = [0, 0, 0, 0, 0];
  for (const piece of pieces.slice(0, 12)) {
    const root = parseArtwork(piece.svg);
    const box = root && (attr(root, "viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
    if (!root || !box || !(box[2] > 0) || !(box[3] > 0)) continue;
    read += 1;
    const unit = Math.min(piece.width / box[2], piece.height / box[3]) || 1;
    let shapes = 0;
    let softened = 0;
    const visit = (element: ArtworkElement, paint: { fill?: string; stroke?: string; width?: string; cap?: string }, scale: number) => {
      const here = { fill: attr(element, "fill") ?? paint.fill, stroke: attr(element, "stroke") ?? paint.stroke, width: attr(element, "stroke-width") ?? paint.width, cap: attr(element, "stroke-linecap") ?? paint.cap };
      const size = scale * scaleIn(attr(element, "transform"));
      if (SHAPES.has(element.name)) {
        shapes += 1;
        const hasFill = here.fill !== "none" && element.name !== "line";
        const stroked = Boolean(here.stroke) && here.stroke !== "none";
        const weight = (parseFloat(here.width ?? "1") || 0) * size * unit;
        if (hasFill) filled += 1;
        if (stroked && weight > 0) {
          (hasFill ? outlines : lines).push(weight);
          if (hasFill) outlineColors.push(hexOf(here.stroke) ?? "");
          if (here.cap === "round") round += 1;
          else if (!hasFill) square += 1;
        }
        if (/^url\(/.test(here.fill ?? "")) softened += 1;
      }
      elements(element).forEach((child) => visit(child, here, size));
    };
    visit(root, {}, 1);
    let blurs = 0;
    each(root, (element) => { if (element.name === "feGaussianBlur" || element.name === "feDropShadow") blurs += 1; });
    amounts.push(shapes);
    if (softened > shapes * 0.12 || blurs > 1) soft += 1;
  }
  if (!read) return null;
  const outlined = filled > 0 && outlines.length >= filled * 0.4;
  return {
    pieces: read,
    outline: outlined ? middle(outlines) : null,
    outlineColor: outlined ? usual(outlineColors.filter(Boolean)) : null,
    line: middle(lines),
    caps: square > round ? "square" : "round",
    shading: soft * 2 > read ? "soft" : "flat",
    shapes: middle(amounts) ?? 0,
  };
}

/**
 * The hand in words, for a drawing whose frame is `frame` units across and lands `width` slate units wide, so a line of 6
 * on the page is asked for as a line of 6 there.
 */
export function handText(hand: Hand | null, { frame = 400, width = frame }: { frame?: number; width?: number } = {}): string {
  if (!hand) return "";
  const units = (weight: number) => Math.max(1, Math.round((weight * frame) / Math.max(1, width) * 2) / 2);
  const said = [
    hand.outline
      ? `Shapes have an outline of ${units(hand.outline)} units${hand.outlineColor ? ` in ${hand.outlineColor}` : ""}, the same all round.`
      : "Shapes have no outlines: they meet edge to edge and are told apart by color.",
    hand.shading === "flat"
      ? "Fills are flat, with no gradients and no blurs. Shade is one darker shape with a hard edge, light is one lighter shape."
      : "Large forms are shaded with soft gradients.",
    hand.line ? `Lines drawn as lines are ${units(hand.line)} units thick, with ${hand.caps} ends.` : "",
    hand.shapes < 25 ? "Drawings are simple: a few large shapes, little detail." : hand.shapes > 90 ? "Drawings are rich: many small, repeated details on simple large shapes." : "",
  ];
  return `It hangs beside other art in the same design and must look drawn by the same hand. ${said.filter(Boolean).join(" ")}`;
}

/** One of the design's drawings to look at, whole and short, its own colors in it: the smallest that is a real drawing. Null when none fits. */
export function sampleOf(pieces: Piece[], most = 5000): string | null {
  return pieces.map(({ svg }) => svg).filter((svg) => svg.length <= most && (svg.match(/<(?:path|rect|circle|ellipse|polygon)\b/g) || []).length >= 4).sort((a, b) => b.length - a.length)[0] ?? null;
}
