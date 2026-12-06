// The usual elbows of an orthogonal line, and the routing's constants: small and pure, so the canvas entry
// (slateboxjs/canvas) draws an orthogonal line at once while the routing around notes (orthoRoute.js) arrives
// as a chunk of its own (orthoRouteLazy.js, vite.canvas.config.ts). Every other build imports orthoRoute.js,
// which re-exports these.
export const ORTHO = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });

/** The usual elbows from p1 (on the source, centered at c1) to p2 (on the target, centered at c2). */
export function defaultOrthogonal(p1, p2, c1, c2, curveRadius = 20) {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const sourceIsLeft = p1[0] < c1[0];
  const sourceIsTop = p1[1] < c1[1];
  const targetIsLeft = p2[0] < c2[0];
  const targetIsTop = p2[1] < c2[1];
  // Nearly co-linear anchors: one straight run on the shared middle, each end still on its note's edge.
  if (Math.abs(dx) <= ORTHO.snap && Math.abs(dy) > ORTHO.snap) {
    const x = (p1[0] + p2[0]) / 2;
    return [[x, p1[1]], [x, p2[1]]];
  }
  if (Math.abs(dy) <= ORTHO.snap && Math.abs(dx) > ORTHO.snap) {
    const y = (p1[1] + p2[1]) / 2;
    return [[p1[0], y], [p2[0], y]];
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    if (sourceIsLeft === targetIsLeft) {
      const offset = Math.max(curveRadius, Math.abs(dy) / 2);
      const y = p1[1] + (dy > 0 ? -offset : offset);
      return [[p1[0], p1[1]], [p1[0], y], [p2[0], y], [p2[0], p2[1]]];
    }
    const x = p1[0] + dx / 2;
    return [[p1[0], p1[1]], [x, p1[1]], [x, p2[1]], [p2[0], p2[1]]];
  }
  if (sourceIsTop === targetIsTop) {
    const offset = Math.max(curveRadius, Math.abs(dx) / 2);
    const x = p1[0] + (dx > 0 ? -offset : offset);
    return [[p1[0], p1[1]], [x, p1[1]], [x, p2[1]], [p2[0], p2[1]]];
  }
  const y = p1[1] + dy / 2;
  return [[p1[0], p1[1]], [p1[0], y], [p2[0], y], [p2[0], p2[1]]];
}

/**
 * The box a note's words take when they sit at its top (a frame's title: "Main app service [Meteor on
 * Node]"), in canvas units, or null (no words, or words in the middle or at the bottom, which the note's
 * members keep clear of themselves). The words are measured as the canvas draws them closely enough for
 * routing: 5 units in from the note's side and top (core/Node.ts positionText), lines of fontSize times
 * the line height (1.3 unless set), Arial's letters at most 0.6 of the font size wide, wrapped to the
 * note's width. Hosts that cannot read a note's own options (the app's architecture views) call this
 * with what they store on it, so both draw the same band.
 * note: { x, y, width, height, text, fontSize?, lineHeight?, textXAlign?, textYAlign? }
 */
export function titleBandOf(note) {
  if (!note || note.textYAlign !== "top") return null;
  const text = String(note.text ?? "").trim();
  const width = Number(note.width);
  const height = Number(note.height);
  if (!text || !(width > 0) || !(height > 0)) return null;
  const fontSize = Number(note.fontSize) > 0 ? Number(note.fontSize) : 14;
  const lineHeight = Number(note.lineHeight) >= 0.8 && Number(note.lineHeight) <= 3 ? Number(note.lineHeight) : 1.3;
  const room = Math.max(fontSize, width - 10);
  const letter = fontSize * 0.6;
  let lines = 0;
  let widest = 0;
  for (const paragraph of text.split("\n")) {
    const wide = paragraph.trim().length * letter;
    lines += Math.max(1, Math.ceil(wide / room));
    widest = Math.max(widest, Math.min(room, wide));
  }
  const bandWidth = Math.min(width, widest + 10);
  const bandHeight = Math.min(height, 5 + lines * fontSize * lineHeight + 4);
  const x = note.textXAlign === "left" ? note.x : note.textXAlign === "right" ? note.x + width - bandWidth : note.x + (width - bandWidth) / 2;
  return { x, y: note.y, width: bandWidth, height: bandHeight };
}
