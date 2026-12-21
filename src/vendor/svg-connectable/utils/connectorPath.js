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

/**
 * An orthogonal line's numbers on one grid, 2^-22 of a canvas unit (a power of two: the router's sums of lengths and
 * middles stay exact, so routes of equal cost cost exactly the same), before the route is chosen.
 *
 * PROD /canvas/4a3f28d306 2026-12-18 (tests/fixtures/real-slates/prod-zoom-noise-lines.json): the canvas reads a line's
 * ends, its notes' middles and their boxes through the page's transforms (geometry.js localToSvgCoords), a few 1e-13
 * off at most zooms (395.99999999999994 for 396), while core/slateLines.ts (the server's first paint, Present, the
 * exports) reads them exact from the stored notes. The router breaks a tie between routes of the same cost by where
 * they sit on its grid, which is made of these very numbers (a stub 6e-14 short of a note's margin was a grid line of
 * its own), so "publishes" into the npm registry ran 68.5 px higher on the canvas than in Present and on the server,
 * and moved with the zoom. On this grid both read 396 and draw one route.
 *
 * The notes in the way go on it too, and the step stays under the router's own 1e-6 of slack: an end moved alone, or
 * further, no longer lines up with a note it shares a fraction with (33.333 beside 33.333), and the line took a longer
 * way round. A box goes by its edges, so boxes that touch still touch.
 */
const onGrid = (v) => {
  if (typeof v === "number") return Math.round(v * 4194304) / 4194304;
  if (!v || v.map) return v && v.map(onGrid);
  const x = onGrid(v.x);
  const y = onGrid(v.y);
  return { ...v, x, y, width: onGrid(v.x + v.width) - x, height: onGrid(v.y + v.height) - y };
};

export function connectorPath(end) {
  const pp1 = end.p1;
  const pp2 = end.p2;
  const sourceCenter = end.c1;
  const targetCenter = end.c2;
  let points;

  const dx = pp2[0] - pp1[0];
  const dy = pp2[1] - pp1[1];
  const distance = Math.sqrt(dx * dx + dy * dy);

  // (a curve under 1 unit long is drawn straight, below; too short for an arrowhead's trim, at least 12 * 1.5)
  if (end.type === "curved" && distance >= 1) {
    // Perpendicular-port curve: leave the source and ENTER the target along the
    // line through each node's CENTER, so each endpoint meets the edge at ~90°
    // and the arrowhead points at the node's center.
    // (an end on its note's middle aims along the line itself: fx, fy, at least 1 long here)
    const norm = (vx, vy, fx, fy) => {
      const m = Math.sqrt(vx * vx + vy * vy);
      return m > 0.0001 ? [vx / m, vy / m] : norm(fx, fy);
    };
    // A RELATIVE end aims along the line through its note's center; a PINNED end meets its edge at
    // 90° (the edge's normal), so a pinned arrow stays perpendicular to the edge where it was dropped.
    const sDir = (end.sourceAnchored && end.sourceNormal && end.sourceNormal()) || norm(pp1[0] - sourceCenter[0], pp1[1] - sourceCenter[1], dx, dy);
    const tDir = (end.targetAnchored && end.targetNormal && end.targetNormal()) || norm(pp2[0] - targetCenter[0], pp2[1] - targetCenter[1], -dx, -dy);
    // The "Line Curve" slider (lineCurviness, 0..1) scales how far the control points bow out, as a
    // fraction of the span; a small floor keeps the perpendicular approach visible.
    const curviness = typeof end.lineCurviness === "number" ? end.lineCurviness : 0.3;
    const handle = Math.max(20, distance * (0.12 + curviness * 0.55));

    const cp1 = [pp1[0] + sDir[0] * handle, pp1[1] + sDir[1] * handle];
    const cp2 = [pp2[0] + tDir[0] * handle, pp2[1] + tDir[1] * handle];

    points = [
      ["M", pp1[0], pp1[1]],
      end.lineCurveType === "quadratic"
        ? // One control point (the average of the two cubic ones) gives a similar bow with one handle.
          ["Q", (cp1[0] + cp2[0]) / 2, (cp1[1] + cp2[1]) / 2, pp2[0], pp2[1]]
        : ["C", cp1[0], cp1[1], cp2[0], cp2[1], pp2[0], pp2[1]],
    ];
  } else if (end.type === "orthogonal") {
    // The usual elbows, or a route around the notes they would run through (utils/orthoRoute.js), from the ends,
    // middles and every box on one grid (onGrid). A caller that names no obstacles (the bare plugin) keeps the usual elbows.
    const [p1, p2, c1, c2, source, target, boxes] = onGrid([pp1, pp2, sourceCenter, targetCenter, end.sourceBox, end.targetBox, end.obstacles]);
    const route =
      boxes && source && target
        ? orthogonalPoints({ source, target, start: p1, end: p2, c1, c2, curveRadius: end.curveRadius, boxes, startPinned: end.startPinned, endPinned: end.endPinned })
        : { points: defaultOrthogonal(p1, p2, c1, c2, end.curveRadius) };
    const pts = route.points.slice();
    // An end that moved to another side touches the shape's real outline there (an octagon, a cylinder),
    // straight out of that side's middle, so the first and last runs stay square.
    const moved = route.routed;
    if (moved && end.settle && pts.length > 1) {
      const settle = (index, nextIndex, which, side) => {
        const edge = end.settle(which, side);
        if (edge && isFinite(edge[0]) && isFinite(edge[1])) {
          pts[index] = side === "left" || side === "right" ? [edge[0], pts[nextIndex][1]] : [pts[nextIndex][0], edge[1]];
        }
      };
      if (moved.startMoved) settle(0, 1, "source", moved.startSide);
      if (moved.endMoved) settle(pts.length - 1, pts.length - 2, "target", moved.endSide);
    }
    points = pts.map((p, i) => [i === 0 ? "M" : "L", p[0], p[1]]);
  } else {
    // Straight line (default)
    points = [
      ["M", pp1[0], pp1[1]],
      ["L", pp2[0], pp2[1]],
    ];
  }

  // Each arrowed end stops at its arrowhead's BASE, a curve only where it is long enough that the trim cannot invert
  // (toBase sees to that for the others). At the source the line is pushed forward (its marker uses refX=arrowWidth, so
  // the tip stays on the note's edge); at the target it is pulled back, so the stroke never pokes out of the arrowhead's sides near its point, while the
  // base-anchored marker (refX=0) still reaches forward to put its TIP on the note's edge (pp2). A cubic's control point
  // next to that end moves with it, and a quadratic's end moves toward its one control point (left where it is, as the
  // other end's tangent needs it), so the approach tangent (and the arrow's aim) is unchanged.
  const next = points[1];
  const last = points[points.length - 1];
  const curved = next[0] !== "L";
  const trims = (size) => size && (!curved || distance > size * 1.5);
  if (trims(end.markerSourceSize)) toBase(points[0], [next[1], next[2]], end.markerSourceSize, next[0] === "C" && next, 1);
  if (trims(end.markerTargetSize)) {
    toBase(last, last[0] === "L" ? points[points.length - 2].slice(-2) : last.slice(-4, -2), end.markerTargetSize, last[0] === "C" && last, 3);
  }

  return points;
}

/**
 * Moves a command's end point `size` toward `toward` (a point), and the control point at `at` of `control` with it.
 * Never past the corner `toward`: the arrowhead goes the way of the line's last run, so it would turn round there. On a
 * run shorter than itself its tip goes on into the note instead.
 */
function toBase(command, toward, size, control, at) {
  const n = command.length;
  const dx = toward[0] - command[n - 2];
  const dy = toward[1] - command[n - 1];
  const m = Math.hypot(dx, dy);
  if (m > 0.5) {
    const share = (control ? size : Math.min(size, m - 0.5)) / m;
    command[n - 2] += dx * share;
    command[n - 1] += dy * share;
    if (control) {
      control[at] += dx * share;
      control[at + 1] += dy * share;
    }
  }
}

/** The arrowhead's length for a line this wide (utils/markers.js createMarker). */
export const markerSize = (strokeWidth) => Math.max(12, (Number(strokeWidth) || 0) * 3 + 6);
