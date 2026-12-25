/**
 * Geometry utilities for SVG Connectable
 * Handles coordinate calculations, edge detection, and path computation
 */

import { connectorPath } from "./connectorPath.js";
import { edgeSamples } from "../../../core/PathGeometry";

/**
 * Helper function to calculate angle between two points
 */
function calculateAngle(p1, p2) {
  return (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
}

/**
 * Helper function to get the tangent angle at a point on a curve
 */
function getTangentAngle(pathData, isStart) {
  if (pathData.length < 2) return 0;

  if (isStart) {
    // For start point, use direction from first to second control point
    const p1 = [pathData[0][1], pathData[0][2]]; // M command
    const nextCmd = pathData[1];
    let p2;

    if (nextCmd[0] === "C") {
      // Cubic bezier - use first control point
      p2 = [nextCmd[1], nextCmd[2]];
    } else if (nextCmd[0] === "L") {
      // Line - use end point
      p2 = [nextCmd[1], nextCmd[2]];
    } else {
      // Fallback
      p2 = [nextCmd[nextCmd.length - 2], nextCmd[nextCmd.length - 1]];
    }

    return calculateAngle(p1, p2);
  } else {
    // For end point, use direction from last control point to end
    const lastCmd = pathData[pathData.length - 1];
    const p2 = [lastCmd[lastCmd.length - 2], lastCmd[lastCmd.length - 1]];
    let p1;

    if (lastCmd[0] === "C") {
      // Cubic bezier - use last control point
      p1 = [lastCmd[lastCmd.length - 4], lastCmd[lastCmd.length - 3]];
    } else if (pathData.length > 1) {
      // Use previous point
      const prevCmd = pathData[pathData.length - 2];
      p1 = [prevCmd[prevCmd.length - 2], prevCmd[prevCmd.length - 1]];
    } else {
      // Fallback
      p1 = [lastCmd[1], lastCmd[2]];
    }

    return calculateAngle(p1, p2);
  }
}

/**
 * Transform a point from element-local coordinates to SVG user coordinates.
 * This properly handles the viewBox transform that getCTM() includes.
 *
 * getCTM() = viewBoxTransform * elementOwnTransform
 * We need just: elementOwnTransform * localPoint
 * So: svgUserCoords = inverse(rootCTM) * elementCTM * localPoint
 */
function localToSvgCoords(element, localX, localY) {
  try {
    // Get the root SVG element
    const svgRoot = element.node.ownerSVGElement || element.node;

    // Use SVGPoint + getScreenCTM for reliable coordinate transformation
    const screenCTM = element.node.getScreenCTM();
    const rootScreenCTM = svgRoot.getScreenCTM();

    if (!screenCTM || !rootScreenCTM) {
      return [localX, localY];
    }

    // Transform local point to screen coordinates using element's screenCTM
    const screenX = screenCTM.a * localX + screenCTM.c * localY + screenCTM.e;
    const screenY = screenCTM.b * localX + screenCTM.d * localY + screenCTM.f;

    // Transform screen coordinates back to SVG user coordinates using inverse of root's screenCTM
    const det = rootScreenCTM.a * rootScreenCTM.d - rootScreenCTM.b * rootScreenCTM.c;
    if (Math.abs(det) < 1e-10) {
      return [localX, localY];
    }

    const invA = rootScreenCTM.d / det;
    const invB = -rootScreenCTM.b / det;
    const invC = -rootScreenCTM.c / det;
    const invD = rootScreenCTM.a / det;
    const invE = (rootScreenCTM.c * rootScreenCTM.f - rootScreenCTM.d * rootScreenCTM.e) / det;
    const invF = (rootScreenCTM.b * rootScreenCTM.e - rootScreenCTM.a * rootScreenCTM.f) / det;

    const svgX = invA * screenX + invC * screenY + invE;
    const svgY = invB * screenX + invD * screenY + invF;

    return [svgX, svgY];
  } catch (e) {
    return [localX, localY];
  }
}

/**
 * Transform a point from SVG user coordinates to element-local coordinates.
 */
function svgCoordsToLocal(element, svgX, svgY) {
  try {
    const svgRoot = element.node.ownerSVGElement || element.node;
    const screenCTM = element.node.getScreenCTM();
    const rootScreenCTM = svgRoot.getScreenCTM();

    if (!screenCTM || !rootScreenCTM) {
      return [svgX, svgY];
    }

    // First: SVG user coords → screen coords using root's screenCTM
    const screenX = rootScreenCTM.a * svgX + rootScreenCTM.c * svgY + rootScreenCTM.e;
    const screenY = rootScreenCTM.b * svgX + rootScreenCTM.d * svgY + rootScreenCTM.f;

    // Then: screen coords → element local coords using inverse of element's screenCTM
    const det = screenCTM.a * screenCTM.d - screenCTM.b * screenCTM.c;
    if (Math.abs(det) < 1e-10) {
      return [svgX, svgY];
    }

    const invA = screenCTM.d / det;
    const invB = -screenCTM.b / det;
    const invC = -screenCTM.c / det;
    const invD = screenCTM.a / det;
    const invE = (screenCTM.c * screenCTM.f - screenCTM.d * screenCTM.e) / det;
    const invF = (screenCTM.b * screenCTM.e - screenCTM.a * screenCTM.f) / det;

    const localX = invA * screenX + invC * screenY + invE;
    const localY = invB * screenX + invD * screenY + invF;

    return [localX, localY];
  } catch (e) {
    return [svgX, svgY];
  }
}

/**
 * The box a line meets, in the element's local coords, with the parts of SVG.js's bbox() read here ({ x, y, width, height, cx, cy }).
 * A note's group names its own box (core/Node.ts noteBox: its shape at its size), so a line's ends, its center and the
 * box its route leaves are the note's, as every picture without a canvas draws them from the stored size
 * (core/slateLines.ts). The group's drawn box also holds whatever is drawn past the note: words a little taller than a
 * custom shape (PROD 2026-12-15: 0.3 units under a folded note, and one line went into its top instead of its left
 * side), a badge, a mark. Any other element keeps its drawn box.
 */
function boxOf(element) {
  const b = element.noteBox?.();
  return b ? { ...b, cx: b.x + b.width / 2, cy: b.y + b.height / 2 } : element.bbox();
}

/**
 * getElementCenter
 * Gets the center point of an SVG element in SVG user coordinates
 */
function getElementCenter(element) {
  const bbox = boxOf(element);
  return localToSvgCoords(element, bbox.cx, bbox.cy);
}

/** `ctm`, a screen matrix, without the frame of the node animation host `node` is or stands in; null where there is none. */
function withoutHostFrame(node, ctm) {
  while (node && node.nodeType === 1) {
    if (node.hasAttribute?.("data-sb-animation-host")) {
      const hostCtm = node.getScreenCTM?.();
      const parentCtm = node.parentNode?.getScreenCTM?.();
      return hostCtm && parentCtm ? parentCtm.multiply(hostCtm.inverse()).multiply(ctm) : ctm;
    }
    if (node.tagName?.toLowerCase() === "svg" && !node.ownerSVGElement) break;
    node = node.parentNode;
  }
  return null;
}

/** A path's screen CTM without the frame of a node animation host around it. */
function restingPathCTM(pathEl) {
  const ctm = pathEl.getScreenCTM && pathEl.getScreenCTM();
  try {
    return (ctm && withoutHostFrame(pathEl.parentNode, ctm)) || ctm;
  } catch (e) {
    return ctm; /* the drawn matrix */
  }
}

/**
 * getClosestPointOnEdge
 * Calculates the closest point on the edge of a shape to another point.
 * All coordinates are in SVG user coordinate space (viewBox coords).
 */
/**
 * For vector (path) shapes, attach the connector to the ACTUAL path outline
 * rather than the bounding box, so arrows touch the real shape (star arms, etc.).
 * Samples the tagged shape <path> and picks the outline point best aligned with
 * the ray from the shape centre toward `targetPoint`. Returns null for shapes
 * without a tagged path (native rect/circle/ellipse keep their exact math).
 */
function closestPointOnPathOutline(shape, targetPoint) {
  try {
    const node = shape && shape.node;
    let pathEl =
      node && node.querySelector && node.querySelector("path[data-shape-path]");
    // svgContent nodes (custom SVG artwork — e.g. a flower/cloud shape) have no
    // tagged shape path, so the connector was falling back to the bounding BOX and
    // the arrow floated in the empty corner instead of touching the artwork. Use
    // the largest <path> inside the node's nested <svg> as the outline so the arrow
    // attaches flush to the shape. (Native rect/circle have no nested path → still
    // null → their exact edge math is used, unchanged.)
    if (!pathEl && node && node.querySelectorAll) {
      let bestArea = 0;
      node
        .querySelectorAll("svg path:not([data-node-background-path])")
        .forEach((cand) => {
          if (typeof cand.getTotalLength !== "function") return;
          try {
            const b = cand.getBBox();
            const area = b.width * b.height;
            if (area > bestArea) {
              bestArea = area;
              pathEl = cand;
            }
          } catch (e) {
            /* noop */
          }
        });
    }
    if (!pathEl || typeof pathEl.getTotalLength !== "function") return null;

    // The path lives in a nested <svg> with its own viewBox. Convert its local
    // points to the connector's coordinate space via screen CTMs: path-local →
    // screen → root SVG user space (the space getElementCenter/points use).
    // ownerSVGElement is the NEAREST ancestor <svg>. A shape outline lives in a
    // nested <svg> (its own viewBox), so ownerSVGElement is that nested svg —
    // whose screen CTM equals the path's, making the local→user transform a no-op
    // (outline points come back in viewBox coords and get rejected as "too far").
    // Walk up to the OUTERMOST svg, which is the connector's coordinate space.
    let rootSvg = pathEl.ownerSVGElement;
    while (rootSvg && rootSvg.ownerSVGElement) rootSvg = rootSvg.ownerSVGElement;
    // A node animation runs on a <g> wrapped around the shape's nested <svg>
    // (core/Animations.ts, data-sb-animation-host): the path's own screen CTM
    // then carries the animation's frame, and a line drawn during an entrance
    // pointed wherever the outline was flying. Undo the host's frame so the line
    // anchors to the outline at rest. The path's own CTM is kept as the base (it
    // includes the nested <svg>'s viewBox stretch in every browser; the nested
    // <svg>'s CTM does not in Firefox).
    const pathCTM = restingPathCTM(pathEl);
    const rootScreenCTM = rootSvg && rootSvg.getScreenCTM && rootSvg.getScreenCTM();
    if (!rootSvg || !pathCTM || !rootScreenCTM) return null;
    // path-local -> root user space in one matrix, applied by hand (no DOM point per sample)
    const m = rootScreenCTM.inverse().multiply(pathCTM);

    const [cx, cy] = getElementCenter(shape);
    const dirX = targetPoint[0] - cx;
    const dirY = targetPoint[1] - cy;
    const dm = Math.sqrt(dirX * dirX + dirY * dirY) || 1;
    const ux = dirX / dm;
    const uy = dirY / dm;

    let best = null;
    let bestScore = -Infinity;
    // getPointAtLength is an expensive DOM call, and this runs on every connector
    // update (every frame of a node drag). The path's LOCAL outline is constant —
    // only its transform changes — so sample the local points ONCE and cache them
    // on the element, then just matrix-transform the cached points per frame. This
    // is what made dragging nodes with complex custom-shape connectors slow.
    //
    // The samples are the path's own data flattened in script (PathGeometry edgeSamples, 48 points a segment),
    // keyed by that data. They were 96 getPointAtLength calls: Chrome walks a path of arcs again for each, 9-73 ms for
    // the 96 on a laptop and 4x that on a phone, one long task per shaped note while a slate loads (boot TBT headroom,
    // 2026-12-15). A path with no points gives none here, so the note's box is used, as for a shape with no path.
    const data = pathEl.getAttribute("d");
    let samples = pathEl.__outlineSamples;
    if (!samples || pathEl.__outlineLen !== data) {
      // Detailed artwork (an icon's path of thousands of segments) keeps at most 2048 points, evenly spread, so the
      // loop below stays cheap on every frame of a drag. slateboxjs/lines takes the same points (edgeSamples).
      samples = edgeSamples(data);
      pathEl.__outlineSamples = samples;
      pathEl.__outlineLen = data;
    }
    for (const { x, y } of samples) {
      const wx = m.a * x + m.c * y + m.e;
      const wy = m.b * x + m.d * y + m.f;
      if (!isFinite(wx) || !isFinite(wy)) continue;
      const px = wx - cx;
      const py = wy - cy;
      const proj = px * ux + py * uy; // toward the target direction
      const perp = Math.abs(px * uy - py * ux); // offset from the ray
      const score = proj - perp * 1.5; // outermost point on the ray
      if (score > bestScore) {
        bestScore = score;
        best = [wx, wy];
      }
    }
    return best;
  } catch (e) {
    return null;
  }
}

function getClosestPointOnEdge(shape, targetPoint) {
  // Vector shapes: attach to the real outline when we can transform it reliably.
  // (Guarded — nested-SVG viewBox paths need the correct coordinate transform;
  // falls back to the bbox intersection otherwise so the connector never breaks.)
  const outline = closestPointOnPathOutline(shape, targetPoint);
  if (outline && isFinite(outline[0]) && isFinite(outline[1])) {
    // Sanity: the outline point must be within a reasonable distance of the
    // shape's bbox (guards against a bad coordinate transform sending it away).
    const bb = boxOf(shape);
    const [ccx, ccy] = localToSvgCoords(shape, bb.cx, bb.cy);
    const span = Math.max(bb.width, bb.height, 1) * 3;
    if (Math.hypot(outline[0] - ccx, outline[1] - ccy) <= span) {
      return outline;
    }
  }

  const bbox = boxOf(shape);

  // Convert target point from SVG coords to shape's local coords
  const [localTargetX, localTargetY] = svgCoordsToLocal(shape, targetPoint[0], targetPoint[1]);

  // Calculate direction vector from shape center to local target point
  const centerX = bbox.cx;
  const centerY = bbox.cy;
  const dx = localTargetX - centerX;
  const dy = localTargetY - centerY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // Avoid division by zero
  if (distance === 0) {
    return localToSvgCoords(shape, centerX, centerY);
  }

  // Normalize direction vector
  const ux = dx / distance;
  const uy = dy / distance;

  // Calculate edge point in local coordinates
  let localEdgePoint;

  if (shape.type === "circle") {
    const radius = parseFloat(shape.attr("r")) || 0;
    localEdgePoint = [centerX + radius * ux, centerY + radius * uy];
  } else if (shape.type === "ellipse") {
    const rx = parseFloat(shape.attr("rx")) || 0;
    const ry = parseFloat(shape.attr("ry")) || 0;
    const angle = Math.atan2(uy, ux);
    localEdgePoint = [
      centerX + rx * Math.cos(angle),
      centerY + ry * Math.sin(angle),
    ];
  } else {
    // For rectangles/groups, find intersection with bbox edges
    const left = bbox.x;
    const right = bbox.x + bbox.width;
    const top = bbox.y;
    const bottom = bbox.y + bbox.height;

    const intersections = [];

    if (ux !== 0) {
      const t = (left - centerX) / ux;
      const y = centerY + t * uy;
      if (y >= top && y <= bottom && t > 0) {
        intersections.push([left, y, t]);
      }
    }

    if (ux !== 0) {
      const t = (right - centerX) / ux;
      const y = centerY + t * uy;
      if (y >= top && y <= bottom && t > 0) {
        intersections.push([right, y, t]);
      }
    }

    if (uy !== 0) {
      const t = (top - centerY) / uy;
      const x = centerX + t * ux;
      if (x >= left && x <= right && t > 0) {
        intersections.push([x, top, t]);
      }
    }

    if (uy !== 0) {
      const t = (bottom - centerY) / uy;
      const x = centerX + t * ux;
      if (x >= left && x <= right && t > 0) {
        intersections.push([x, bottom, t]);
      }
    }

    if (intersections.length > 0) {
      intersections.sort(function (a, b) {
        return a[2] - b[2];
      });
      localEdgePoint = [intersections[0][0], intersections[0][1]];
    } else {
      localEdgePoint = [centerX, centerY];
    }
  }

  // Transform edge point back to SVG user coordinates
  const [worldEdgeX, worldEdgeY] = localToSvgCoords(shape, localEdgePoint[0], localEdgePoint[1]);

  if (isNaN(worldEdgeX) || isNaN(worldEdgeY) || !isFinite(worldEdgeX) || !isFinite(worldEdgeY)) {
    return localToSvgCoords(shape, centerX, centerY);
  }

  return [worldEdgeX, worldEdgeY];
}

/**
 * computeConnectorCoordinates
 * Computes the connector path between source and target elements.
 * All coordinates are in SVG user coordinate space.
 */
/**
 * Compute a fixed anchor point on a shape from a normalized local anchor
 * {x,y} in 0..1 (0,0 = top-left, 0.5,0.5 = center, 1,1 = bottom-right of the
 * shape's local bbox), transformed to SVG user coords through the shape's
 * matrix. Because the transform includes rotation, an edge-pinned endpoint
 * rotates WITH the node (edge-pin mode).
 */
function anchorPointOnShape(shape, anchor) {
  const bbox = boxOf(shape);
  const lx = bbox.x + (anchor.x != null ? anchor.x : 0.5) * bbox.width;
  const ly = bbox.y + (anchor.y != null ? anchor.y : 0.5) * bbox.height;
  const [wx, wy] = localToSvgCoords(shape, lx, ly);
  if (isNaN(wx) || isNaN(wy) || !isFinite(wx) || !isFinite(wy)) {
    return getElementCenter(shape);
  }
  return [wx, wy];
}

/**
 * edgeNormalAt
 * Outward unit normal of the node EDGE that `portSvg` sits on, in SVG coords.
 * For a rectangle this is axis-aligned (perpendicular to the specific edge), which
 * is what makes an arrow tip meet the edge at 90° — unlike the radial center→port
 * direction, which only equals the normal at edge midpoints. Rotation is honored
 * by mapping the local normal through two points. Returns null on failure so the
 * caller can fall back to the radial direction (correct for circles).
 */
function edgeNormalAt(shape, portSvg) {
  try {
    const bb = boxOf(shape);
    if (!bb || !bb.width || !bb.height) return null;
    const [lx, ly] = svgCoordsToLocal(shape, portSvg[0], portSvg[1]);
    const nx = (lx - bb.x) / bb.width;
    const ny = (ly - bb.y) / bb.height;
    const dl = nx;
    const dr = 1 - nx;
    const dt = ny;
    const db = 1 - ny;
    const m = Math.min(dl, dr, dt, db);
    let lnx = 0;
    let lny = 0;
    if (m === dl) lnx = -1;
    else if (m === dr) lnx = 1;
    else if (m === dt) lny = -1;
    else lny = 1;
    // Map the local normal DIRECTION to SVG coords via center and center+normal.
    const p0 = localToSvgCoords(shape, bb.cx, bb.cy);
    const p1 = localToSvgCoords(shape, bb.cx + lnx, bb.cy + lny);
    const vx = p1[0] - p0[0];
    const vy = p1[1] - p0[1];
    const mag = Math.hypot(vx, vy);
    if (!(mag > 0.0001)) return null;
    return [vx / mag, vy / mag];
  } catch (e) {
    return null;
  }
}

/** A shape's box in SVG user coords (its corners through its transform; axis-aligned). */
function svgBoxOf(shape) {
  try {
    const bb = boxOf(shape);
    if (!bb || !(bb.width > 0) || !(bb.height > 0)) return null;
    const corners = [
      localToSvgCoords(shape, bb.x, bb.y),
      localToSvgCoords(shape, bb.x + bb.width, bb.y),
      localToSvgCoords(shape, bb.x, bb.y + bb.height),
      localToSvgCoords(shape, bb.x + bb.width, bb.y + bb.height),
    ];
    const xs = corners.map((c) => c[0]);
    const ys = corners.map((c) => c[1]);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    if (![x, y].every(isFinite)) return null;
    return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
  } catch (e) {
    return null;
  }
}

function computeConnectorCoordinates(con) {
  const temp = {};

  if (!con.source || !con.target) {
    return [
      ["M", 0, 0],
      ["L", 50, 50],
    ];
  }

  // Get centers in SVG user coordinates
  const sourceCenter = getElementCenter(con.source);
  const targetCenter = getElementCenter(con.target);

  // Calculate attachment points
  // Edge-pin mode: a fixed normalized local anchor that rotates with the node.
  if (con.sourceAnchor) {
    temp.point1 = anchorPointOnShape(con.source, con.sourceAnchor);
  } else if (con.sourceAttach === "center") {
    temp.point1 = sourceCenter;
  } else {
    // Endpoint sits exactly on the node edge. The arrow marker is anchored at
    // its TIP (refX), so the point touches the edge — no outward offset needed
    // (an offset here would leave a gap between the arrow tip and the node).
    temp.point1 = getClosestPointOnEdge(con.source, targetCenter);
  }

  if (con.targetAnchor) {
    temp.point2 = anchorPointOnShape(con.target, con.targetAnchor);
  } else if (con.targetAttach === "center") {
    temp.point2 = targetCenter;
  } else {
    // Endpoint sits exactly on the node edge (arrow is tip-anchored — see above).
    temp.point2 = getClosestPointOnEdge(con.target, sourceCenter);
  }

  const pp1 = temp.point1;
  const pp2 = temp.point2;

  // The path itself is drawn by the one pure function every picture of a slate shares
  // (utils/connectorPath.js; core/slateLines.ts draws a stored slate's lines with it too).
  const toward = (side, c) =>
    side === "left" ? [c[0] - 1e5, c[1]] : side === "right" ? [c[0] + 1e5, c[1]] : side === "top" ? [c[0], c[1] - 1e5] : [c[0], c[1] + 1e5];
  let obstacles = null;
  if (con.type === "orthogonal" && typeof con.obstacles === "function") {
    // The host names the other notes' boxes (SVG user coords); a host that names none keeps the usual elbows.
    try {
      obstacles = con.obstacles() || [];
    } catch (e) {
      obstacles = [];
    }
  }
  return connectorPath({
    type: con.type,
    p1: pp1,
    p2: pp2,
    c1: sourceCenter,
    c2: targetCenter,
    sourceAnchored: !!con.sourceAnchor,
    targetAnchored: !!con.targetAnchor,
    sourceNormal: () => edgeNormalAt(con.source, pp1),
    targetNormal: () => edgeNormalAt(con.target, pp2),
    lineCurviness: con.lineCurviness,
    lineCurveType: con.lineCurveType,
    curveRadius: con.curveRadius,
    obstacles,
    sourceBox: obstacles ? svgBoxOf(con.source) : null,
    targetBox: obstacles ? svgBoxOf(con.target) : null,
    startPinned: !!con.sourceAnchor || con.sourceAttach === "center",
    endPinned: !!con.targetAnchor || con.targetAttach === "center",
    settle: (which, side) =>
      which === "source"
        ? getClosestPointOnEdge(con.source, toward(side, sourceCenter))
        : getClosestPointOnEdge(con.target, toward(side, targetCenter)),
    markerSourceSize: con.markerSource && con.markerSource.size,
    markerTargetSize: con.markerTarget && con.markerTarget.size,
  });
}

export {
  withoutHostFrame,
  boxOf,
  calculateAngle,
  getTangentAngle,
  getElementCenter,
  getClosestPointOnEdge,
  computeConnectorCoordinates,
  svgCoordsToLocal,
};
