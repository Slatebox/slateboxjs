/**
 * A line's path from its two ends (pure: points and boxes in, path commands out; no DOM).
 *
 * The canvas draws every line with this (geometry.js computeConnectorCoordinates reads the ends off
 * the drawn shapes and hands them here), and so does every picture of a slate drawn without a canvas
 * (core/slateLines.ts reads the ends off the stored notes: the server's export, the agents' slate
 * view). One path for both, so a picture's lines are the canvas's lines (owner bug 2026-12-02: the
 * presenter's lines ran through the App server box while the canvas's went around it).
 *
 * `end` is what the caller knows of the line:
 *   type        'curved' | 'orthogonal' | anything else (straight)
 *   p1, p2      where the line leaves the source and reaches the target ([x, y])
 *   c1, c2      the source's and target's middles
 *   sourceAnchored, targetAnchored   an end pinned to a spot on its note (edge-pin mode)
 *   sourceNormal(), targetNormal()   a pinned end's outward edge normal, or null (curved lines)
 *   lineCurviness, lineCurveType     a curved line's bow (0..1) and 'quadratic' | 'cubic'
 *   curveRadius                      an orthogonal line's least elbow
 *   obstacles   the other notes' boxes an orthogonal line goes around (null: the usual elbows)
 *   sourceBox, targetBox             the ends' boxes (orthogonal routing)
 *   startPinned, endPinned           an end that keeps its place (pinned, or attached at the middle)
 *   settle(which, side)              where an end moved to another side touches the shape's outline
 *   markerSourceSize, markerTargetSize   arrowheads' lengths: the line stops at their base
 */
import { defaultOrthogonal, orthogonalPoints } from "./orthoRoute.js";
export { onOrthoRouteReady } from "./orthoRoute.js";

export function connectorPath(end) {
  const pp1 = end.p1;
  const pp2 = end.p2;
  const sourceCenter = end.c1;
  const targetCenter = end.c2;
  let points;

  if (end.type === "curved") {
    const dx = pp2[0] - pp1[0];
    const dy = pp2[1] - pp1[1];
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 1) {
      return [["M", pp1[0], pp1[1]], ["L", pp2[0], pp2[1]]];
    }

    // Perpendicular-port curve: leave the source and ENTER the target along the
    // line through each node's CENTER, so each endpoint meets the edge at ~90°
    // and the arrowhead points at the node's center.
    const norm = (vx, vy, fx, fy) => {
      const m = Math.sqrt(vx * vx + vy * vy);
      if (m > 0.0001) return [vx / m, vy / m];
      const fm = Math.sqrt(fx * fx + fy * fy) || 1;
      return [fx / fm, fy / fm];
    };
    // A RELATIVE end aims along the line through its note's center; a PINNED end meets its edge at
    // 90° (the edge's normal), so a pinned arrow stays perpendicular to the edge where it was dropped.
    const sDir = end.sourceAnchored
      ? (end.sourceNormal && end.sourceNormal()) || norm(pp1[0] - sourceCenter[0], pp1[1] - sourceCenter[1], dx, dy)
      : norm(pp1[0] - sourceCenter[0], pp1[1] - sourceCenter[1], dx, dy);
    const tDir = end.targetAnchored
      ? (end.targetNormal && end.targetNormal()) || norm(pp2[0] - targetCenter[0], pp2[1] - targetCenter[1], -dx, -dy)
      : norm(pp2[0] - targetCenter[0], pp2[1] - targetCenter[1], -dx, -dy);
    // The "Line Curve" slider (lineCurviness, 0..1) scales how far the control points bow out, as a
    // fraction of the span; a small floor keeps the perpendicular approach visible.
    const curviness = typeof end.lineCurviness === "number" ? end.lineCurviness : 0.3;
    const handle = Math.max(20, distance * (0.12 + curviness * 0.55));

    const cp1 = [pp1[0] + sDir[0] * handle, pp1[1] + sDir[1] * handle];
    const cp2 = [pp2[0] + tDir[0] * handle, pp2[1] + tDir[1] * handle];

    if (end.lineCurveType === "quadratic") {
      // One control point (the average of the two cubic ones) gives a similar bow with one handle.
      const qcp = [(cp1[0] + cp2[0]) / 2, (cp1[1] + cp2[1]) / 2];
      points = [
        ["M", pp1[0], pp1[1]],
        ["Q", qcp[0], qcp[1], pp2[0], pp2[1]],
      ];
    } else {
      points = [
        ["M", pp1[0], pp1[1]],
        ["C", cp1[0], cp1[1], cp2[0], cp2[1], pp2[0], pp2[1]],
      ];
    }
  } else if (end.type === "orthogonal") {
    // The usual elbows, or a route around the notes they would run through (utils/orthoRoute.js).
    // A caller that names no obstacles (the bare plugin) keeps the usual elbows.
    const boxes = end.obstacles;
    let route = { points: defaultOrthogonal(pp1, pp2, sourceCenter, targetCenter, end.curveRadius), routed: null };
    if (boxes && end.sourceBox && end.targetBox) {
      route = orthogonalPoints({
        source: end.sourceBox,
        target: end.targetBox,
        start: pp1,
        end: pp2,
        c1: sourceCenter,
        c2: targetCenter,
        curveRadius: end.curveRadius,
        boxes,
        startPinned: !!end.startPinned,
        endPinned: !!end.endPinned,
      });
    }
    const pts = route.points.map((p) => [p[0], p[1]]);
    // An end that moved to another side touches the shape's real outline there (an octagon, a cylinder),
    // straight out of that side's middle, so the first and last runs stay square.
    if (route.routed && end.settle) {
      const settle = (index, nextIndex, which, side) => {
        const edge = end.settle(which, side);
        if (!edge || !isFinite(edge[0]) || !isFinite(edge[1])) return;
        const horizontal = side === "left" || side === "right";
        pts[index] = horizontal ? [edge[0], pts[nextIndex][1]] : [pts[nextIndex][0], edge[1]];
      };
      if (route.routed.startMoved && pts.length > 1) settle(0, 1, "source", route.routed.startSide);
      if (route.routed.endMoved && pts.length > 1) settle(pts.length - 1, pts.length - 2, "target", route.routed.endSide);
    }
    points = pts.map((p, i) => [i === 0 ? "M" : "L", p[0], p[1]]);
  } else {
    // Straight line (default)
    points = [
      ["M", pp1[0], pp1[1]],
      ["L", pp2[0], pp2[1]],
    ];
  }

  // Push the line forward to the source arrowhead's BASE. Its marker uses
  // refX=arrowWidth, so the left-facing tip remains on the original node edge.
  const sourceArrowWidth = end.markerSourceSize;
  if (sourceArrowWidth && points && points.length >= 2) {
    const span = Math.hypot(pp2[0] - pp1[0], pp2[1] - pp1[1]);
    if (span > sourceArrowWidth * 1.5) {
      const first = points[0];
      const next = points[1];
      const sx = first[first.length - 2];
      const sy = first[first.length - 1];
      let tx = next[1] - sx;
      let ty = next[2] - sy;
      const m = Math.hypot(tx, ty);
      if (m > 0.001) {
        tx /= m;
        ty /= m;
        first[first.length - 2] = sx + tx * sourceArrowWidth;
        first[first.length - 1] = sy + ty * sourceArrowWidth;
        if (next[0] === "C" || next[0] === "Q") {
          next[1] += tx * sourceArrowWidth;
          next[2] += ty * sourceArrowWidth;
        }
      }
    }
  }

  // Pull the drawn line back to the arrowhead's BASE at the arrowed (target) end, so the stroke never
  // pokes out of the arrowhead's sides near its point. The base-anchored target marker (refX=0) still
  // reaches forward so its TIP lands on the node's edge (pp2). Guarded to lines long enough that the
  // trim cannot invert.
  const aw = end.markerTargetSize;
  if (aw && points && points.length >= 2) {
    const span = Math.hypot(pp2[0] - pp1[0], pp2[1] - pp1[1]);
    if (span > aw * 1.5) {
      const last = points[points.length - 1];
      const ex = last[last.length - 2];
      const ey = last[last.length - 1];
      let rx, ry;
      if (last[0] === "C") {
        rx = last[3]; // cp2
        ry = last[4];
      } else {
        const prev = points[points.length - 2];
        rx = prev[prev.length - 2];
        ry = prev[prev.length - 1];
      }
      let tx = ex - rx;
      let ty = ey - ry;
      const m = Math.hypot(tx, ty);
      if (m > 0.001) {
        tx /= m;
        ty /= m;
        last[last.length - 2] = ex - tx * aw;
        last[last.length - 1] = ey - ty * aw;
        // Shift the trailing control point too so the approach tangent (and thus the arrow's aim) is unchanged.
        if (last[0] === "C") {
          last[3] -= tx * aw;
          last[4] -= ty * aw;
        }
      }
    }
  }

  return points;
}

/** The arrowhead's length for a line this wide (utils/markers.js createMarker). */
export const markerSize = (strokeWidth) => Math.max(12, (Number(strokeWidth) || 0) * 3 + 6);
