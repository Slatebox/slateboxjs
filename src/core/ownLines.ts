/**
 * ownLines.ts: how tall the words of a note that carries its own line height (options.lineHeight) are, fetched once
 * such a note is drawn (noteSettle.ts), so no first load carries it. Node.fitHeightToText grows a note to them and
 * fitTextToNode shrinks words that need more than the note: as it loads, this wraps both so that, for such a note, they
 * read its text's box as that tall. Every other note is measured by its text's box, as before.
 *
 * Its lines as that line height sets them (the last one lineHeight x size high, as CSS sets
 * a line, where the text's box gives it its face's full ascent and descent), and never less than where the ink of its
 * letters reaches for its alignment (a descender or an accent reaches past a tight line), with 2 of room; never more
 * than the text's box and 14. Infinity, so it measures by its text's box as ever: a line height out of
 * range, a text inset, words shrunk to fit a long one, or letters' ink that cannot be measured (no canvas metrics:
 * NaN, which the wrapper below reads as Infinity).
 */
import { Node } from "./Node";
import { canvasFont, inRange } from "./Typography";
import { TYPE_LIMITS } from "../operations/infographicBasics";

export function wordsNeed(node: Node): number {
  const n: any = node, o: any = node.options, lineHeight = o.lineHeight;
  const inset = n.textInsetSides?.() ?? {};
  if (!inRange(lineHeight, TYPE_LIMITS.lineHeightMin, TYPE_LIMITS.lineHeightMax) || (n._textFitScale ?? 1) < 1 || inset.top || inset.bottom) return 1 / 0;
  const lines = n.textElement.node.querySelectorAll("tspan");
  const first = lines[0], last = lines[lines.length - 1];
  let box: any, top: any, end: any, ctx: CanvasRenderingContext2D | null;
  try {
    [box, top, end] = [n.textElement.node, first, last].map((el) => el.getBBox());
    ctx = (n._measureCanvas ||= document.createElement("canvas")).getContext("2d");
  } catch {
    return 1 / 0;
  }
  if (!ctx || !(box.height > 0 && top.height > 0 && end.height > 0)) return 1 / 0;
  const size = (line: Element) => Number(line.getAttribute("font-size")) || Number(o.fontSize) || 14;
  // The share of a line's box above its letters' ink ([0]) and below it ([1]); NaN where there are no such metrics.
  const ink = (line: Element) => {
    ctx!.font = canvasFont(o, size(line), o.fontFamily || "sans-serif");
    const m: any = ctx!.measureText(line.textContent || " ");
    const face = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
    return [(m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / face, (m.fontBoundingBoxDescent - m.actualBoundingBoxDescent) / face];
  };
  const inkTop = top.y + ink(first)[0] * top.height;
  const inkBottom = end.y + end.height - ink(last)[1] * end.height;
  // The note's box, and its words' middle (centerText: the middle of the note, moved by a text offset).
  const y = n.backgroundRect?.y?.() ?? 0, h = o.height || 0, middle = y + h / 2 + (o.textOffset?.y || 0);
  const reach = o.textYAlign === "top" ? inkBottom - y : o.textYAlign === "bottom" ? y + h - inkTop : 2 * Math.max(middle - inkTop, inkBottom - middle);
  // its lines as its line height sets them: the text's box less what its last line's face takes past one line
  const set = box.height - Math.max(0, end.height - lineHeight * size(last));
  return Math.min(Math.ceil(box.height) + 14, Math.max(Math.ceil(set) + 14, Math.ceil(reach) + 2));
}

/**
 * Fit the notes drawn before this code came, from the height each was drawn from: they grew by their text's box then
 * (`_fitted`: what that gave, and gave again in its web font), and are measured as above now. A note sized by anyone since
 * keeps that size. Together, a slate's notes at a time: the change is nobody's step, so the undo records are given the
 * new height.
 */
export function fitOwnLines(node: Node, from?: number): Promise<void> {
  const s: any = (node as any).slate;
  (s._ownLines ??= []).push([node, from]);
  return (s._ownLinesDue ??= Promise.resolve().then(() => {
    s._ownLinesDue = null;
    const notes = s._ownLines.splice(0).filter(([n]: any) => !n._byLines && !n._removed && n.textElement && !n.nestedSvg);
    if (s._destroyed || !notes.length) return;
    const undo = s.undoRedo, records = [...(undo?.undoStack ?? []), ...(undo?.redoStack ?? [])];
    for (const [n, from] of notes) {
      const height = n.options.height;
      if (!(from && height > from && n._fitted.includes(height))) {
        n.centerText();
        continue;
      }
      n.setSize(n.options.width || 100, from);
      n.fitHeightToText();
      if (n.options.height === height) continue;
      n.svgGroup.fire("transform");
      // (a record that holds a height it grew to holds this one; it is no step, and still this person's note)
      for (const record of records) for (const { options } of record.nodes ?? []) if (options.id === n.id && n._fitted.includes(options.height)) options.height = n.options.height;
    }
  }));
}

// Node's own fitting, for such a note, reads its text's box as tall as its words need (less the 14 it adds itself), kept to
// the edge its words are aligned to: words shrunk to fit stay at their top, their bottom, or their middle.
const P: any = Node.prototype;
for (const name of ["fitHeightToText", "fitTextToNode"]) {
  const before = P[name];
  P[name] = function (this: any, ...args: any[]) {
    const text = this.textElement?.node;
    const need = text && this.options.lineHeight != null ? wordsNeed(this) : 1 / 0;
    if (!(need < 1 / 0)) return before.apply(this, args);
    this._byLines = true;
    const align = this.options.textYAlign;
    text.getBBox = () => {
      // (read once: a note that grows lays its words out again, and they are measured anew)
      delete text.getBBox;
      const { x, y, width, height } = text.getBBox();
      return { x, y: y + (height + 14 - need) * (align === "top" ? 0 : align === "bottom" ? 1 : 0.5), width, height: need - 14 };
    };
    try {
      return before.apply(this, args);
    } finally {
      delete text.getBBox;
    }
  };
}
