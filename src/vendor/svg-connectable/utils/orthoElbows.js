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
