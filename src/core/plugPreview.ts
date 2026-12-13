/**
 * plugPreview.ts: the ghost a plug dot shows while it is hovered (the note a click would add, its line and
 * arrowhead). Fetched with a note's plug dots the first time they are drawn (Node.createConnectionHandles), so
 * a page that only shows slates never loads it; keeps the canvas first load within its budget
 * (tests/unit/canvas-first-load.test.ts). Moved from Node.ts unchanged.
 */
import { debugLog } from "./debugLog";
import { resolveShapePath, shapePathAt } from "./ShapeRegistry";
import { previewMarkup } from "./noteExtras";

export function showPlugPreview(node: any, direction: "top" | "right" | "bottom" | "left"): void {
  // Prevent creating duplicate previews
  if (node.connectionPreview?.container) {
    return; // Preview already exists, don't create another
  }

  debugLog(
    "CONNECTION_HANDLES_DEBUG: Showing preview for",
    direction,
    "on",
    node.id
  );

  // Clean up existing preview (shouldn't be needed now, but safe)
  node.hideConnectionPreview();

  // Create preview container in ROOT space (not in node's group) to avoid coordinate system issues
  // The node's svgGroup might be rotated, which would interfere with the preview rotation
  const viewport = node.svgGroup.root();
  node.connectionPreview = {
    container: viewport.group().attr("pointer-events", "none"),
  };

  const nodeWidth = node.options.width!;
  const nodeHeight = node.options.height!;
  const spacing = 75; // Reduced spacing for better layout (was 120)

  // Get the current node's rotation angle
  const rotationAngle = node.getRotation();

  // Get the ACTUAL center of the rotated shape (not the bbox center)
  // For rotated shapes, bbox() gives the axis-aligned bounding box which has a different center
  // We need to use rbox() to get the real position after rotation
  // Measure the note's box (the selector's proxy, as the plug dots do), never
  // the drawn outline: an animation moves the outline, and a path shape's
  // nested <svg> measures in its own viewBox units.
  const geo = (node.resizeTarget ?? node.backgroundRect) as any;
  const { matrix: fromShapeToUiMatrix, cx: actualCenterX, cy: actualCenterY } = node.restingGeometry(geo);

  // Get the connection handle's position (the blue dot that was hovered)
  const handle = node.connectionHandles[direction];
  if (!handle) {
    console.warn("CONNECTION_HANDLES_DEBUG: Handle not found for direction", direction);
    return;
  }

  // Get the handle's center position (the blue dot)
  const handleBBox = handle.bbox();
  const handleCenter = {
    x: handleBBox.x + handleBBox.width / 2,
    y: handleBBox.y + handleBBox.height / 2,
  };

  // Calculate the perpendicular direction from geometry
  // The vector from node center to handle IS the perpendicular direction to that edge
  const dirX = handleCenter.x - actualCenterX;
  const dirY = handleCenter.y - actualCenterY;
  const dirLength = Math.sqrt(dirX * dirX + dirY * dirY);

  // Normalize to unit vector (this is our perpendicular direction)
  const rotatedDirX = dirX / dirLength;
  const rotatedDirY = dirY / dirLength;

  // Calculate edge distance by finding the actual edge position using transformation matrix
  const bbox = geo.bbox();
  const bboxCenterX = bbox.x + bbox.width / 2;
  const bboxCenterY = bbox.y + bbox.height / 2;

  // Inverse transform the direction vector to bbox space to correctly identify the edge
  const inverseMatrix = fromShapeToUiMatrix.inverse();

  // Transform direction vector (not point) - use matrix without translation
  const bboxDirX = rotatedDirX * inverseMatrix.a + rotatedDirY * inverseMatrix.c;
  const bboxDirY = rotatedDirX * inverseMatrix.b + rotatedDirY * inverseMatrix.d;

  // Now determine which bbox edge based on bbox-space direction
  let bboxEdgeX, bboxEdgeY;
  const absX = Math.abs(bboxDirX);
  const absY = Math.abs(bboxDirY);

  if (absY > absX) {
    // Top or bottom edge in bbox space
    if (bboxDirY < 0) {
      // Top edge
      bboxEdgeX = bboxCenterX;
      bboxEdgeY = bbox.y;
    } else {
      // Bottom edge
      bboxEdgeX = bboxCenterX;
      bboxEdgeY = bbox.y + bbox.height;
    }
  } else {
    // Left or right edge in bbox space
    if (bboxDirX < 0) {
      // Left edge
      bboxEdgeX = bbox.x;
      bboxEdgeY = bboxCenterY;
    } else {
      // Right edge
      bboxEdgeX = bbox.x + bbox.width;
      bboxEdgeY = bboxCenterY;
    }
  }

  // Transform edge position to world space
  const transformPoint = ([x, y]: number[], { a, b, c, d, e, f }: any) => {
    return [x * a + y * c + e, x * b + y * d + f];
  };

  const [worldEdgeX, worldEdgeY] = transformPoint([bboxEdgeX, bboxEdgeY], fromShapeToUiMatrix);

  // Calculate actual edge distance in world space
  const sourceEdgeDistance = Math.sqrt(
    Math.pow(worldEdgeX - actualCenterX, 2) + Math.pow(worldEdgeY - actualCenterY, 2)
  );

  const previewEdgeDistance = sourceEdgeDistance; // Same size and rotation

  // Position preview with consistent edge-to-edge gap
  // Total distance = source center to edge + gap + preview edge to center
  const totalDistance = sourceEdgeDistance + spacing + previewEdgeDistance;

  const newCenterX = actualCenterX + rotatedDirX * totalDistance;
  const newCenterY = actualCenterY + rotatedDirY * totalDistance;
  const newNodeX = newCenterX - nodeWidth / 2;
  const newNodeY = newCenterY - nodeHeight / 2;

  // Ensure container exists
  if (!node.connectionPreview.container) {
    console.warn("CONNECTION_HANDLES_DEBUG: Preview container not found");
    return;
  }

  // Create ghost node preview that mirrors the original node's shape
  node.connectionPreview.node = previewShape(
    node,
    node.connectionPreview.container,
    newNodeX,
    newNodeY,
    nodeWidth,
    nodeHeight,
    rotationAngle // Pass rotation angle to preview
  );

  // Calculate arrow endpoint to touch the preview node's near edge
  // Preview near edge is at: sourceCenter + direction * (sourceEdgeDistance + spacing)
  // Arrow should extend from handle to this exact point
  const previewNearEdgeDistance = sourceEdgeDistance + spacing;
  const arrowLength = previewNearEdgeDistance - dirLength; // dirLength is distance from center to handle
  const arrowEnd = {
    x: handleCenter.x + rotatedDirX * arrowLength,
    y: handleCenter.y + rotatedDirY * arrowLength,
  };

  // Create the connector line from handle center extending perpendicular to the edge
  node.connectionPreview.connector = node.connectionPreview.container
    .line(handleCenter.x, handleCenter.y, arrowEnd.x, arrowEnd.y)
    .stroke({ color: "#007cff", width: 2, opacity: 0.7 })
    .attr("pointer-events", "none");

  // Add arrowhead at the end of the perpendicular line
  arrowhead(
    node.connectionPreview.container,
    handleCenter,
    arrowEnd
  );
}

/** The outline the plug preview draws: any path shape but the plain rectangle (kept as the rounded ghost). */
function previewOutline(node: any) {
  const name = String(node.options.vectorPath || node.options.shape || "rectangle");
  if (name.toLowerCase() === "rectangle") return undefined;
  return resolveShapePath(node.options.shape, node.options.vectorPath);
}

function previewShape(
  node: any,
  container: any,
  x: number,
  y: number,
  width: number,
  height: number,
  rotationAngle: number = 0
): any {
  let previewNode;
  const fillColor = node.options.backgroundColor || "#007cff"; // Use node's actual color
  const strokeColor = "#ffffff";
  const strokeWidth = 2;
  const opacity = 0.6;

  // Calculate the center point for rotation
  const centerX = x + width / 2;
  const centerY = y + height / 2;

  // Mirror the original node's shape
  switch (node.options.shape) {
    case "circle":
      const radius = Math.min(width, height) / 2;
      previewNode = container
        .circle(radius * 2)
        .center(centerX, centerY)
        .fill(fillColor)
        .stroke({ color: strokeColor, width: strokeWidth })
        .opacity(opacity);
      if (rotationAngle !== 0) {
        previewNode.rotate(rotationAngle, centerX, centerY);
      }
      break;

    case "ellipse":
      previewNode = container
        .ellipse(width, height)
        .center(centerX, centerY)
        .fill(fillColor)
        .stroke({ color: strokeColor, width: strokeWidth })
        .opacity(opacity);
      if (rotationAngle !== 0) {
        previewNode.rotate(rotationAngle, centerX, centerY);
      }
      break;

    default: // rectangle or any other shape defaults to rectangle
      if (node.options.svgContent) {
        // For SVG content nodes, create a preview that shows the actual SVG
        previewNode = container
          .rect(width, height)
          .move(x, y)
          .fill("none")
          .stroke({ color: strokeColor, width: strokeWidth })
          .opacity(opacity)
          .radius(4);

        // Create nested SVG with the actual content
        // never the stored markup as it is: an artwork note's is rebuilt from its sanitized tree (Artwork.ts)
        const previewSvg = container.nested().size(width, height).move(x, y);
        const markup = previewMarkup(node);
        if (markup) previewSvg.svg(markup);

        // Apply the preview styling to the nested content
        node._previewViewboxTimeoutId = setTimeout(() => {
          if (node._destroyed) return;
          const content = previewSvg.children()[0] as any;
          if (content) {
            let bb = content.bbox();
            if (bb.width <= 0 || bb.height <= 0) {
              bb = node.calculatePathBounds(
                node.options.svgContent!,
                width,
                height
              );
            }

            if (bb.width > 0 && bb.height > 0) {
              previewSvg.viewbox(bb.x, bb.y, bb.width, bb.height);
              previewSvg.node.setAttribute("preserveAspectRatio", "none");
            }

            // Apply blue color and opacity to the SVG content
            content.fill(fillColor).opacity(opacity);
          }
        }, 1);

        previewSvg.attr("pointer-events", "none");

        // Apply rotation if specified
        if (rotationAngle !== 0) {
          previewNode.rotate(rotationAngle, centerX, centerY);
          previewSvg.rotate(rotationAngle, centerX, centerY);
        }
      } else if (previewOutline(node)) {
        // A path shape (star, diamond, a custom outline…): the ghost is the same
        // outline fitted to the new note's box, as the note itself is drawn.
        const def = previewOutline(node)!;
        const sized = shapePathAt(def, width, height);
        previewNode = container.nested().size(width, height).move(x, y);
        const outline = previewNode
          .path(sized ? sized.path : def.path)
          .fill(fillColor)
          .stroke({ color: strokeColor, width: strokeWidth })
          .attr("vector-effect", "non-scaling-stroke");
        if (node.isCustomShape()) outline.attr("fill-rule", node.options.fillRule === "evenodd" ? "evenodd" : "nonzero");
        if (sized) {
          previewNode.viewbox(sized.viewBox);
        } else {
          try {
            const bb = outline.bbox();
            previewNode.viewbox(bb.width > 0 && bb.height > 0 ? `${bb.x} ${bb.y} ${bb.width} ${bb.height}` : def.viewBox);
          } catch {
            previewNode.viewbox(def.viewBox);
          }
        }
        if (String(node.options.vectorPath || node.options.shape || "").toLowerCase() !== "circle") {
          previewNode.attr("preserveAspectRatio", "none");
        }
        previewNode.attr({ overflow: "visible", opacity }).attr("data-preview-shape", "path");
        if (rotationAngle !== 0) {
          // A nested <svg> takes no transform of its own: rotate a group around it.
          const holder = container.group();
          holder.add(previewNode);
          holder.rotate(rotationAngle, centerX, centerY);
        }
      } else {
        // Regular rectangle node
        previewNode = container
          .rect(width, height)
          .move(x, y)
          .fill(fillColor)
          .stroke({ color: strokeColor, width: strokeWidth })
          .opacity(opacity)
          .radius(4);

        // Apply rotation if specified
        if (rotationAngle !== 0) {
          previewNode.rotate(rotationAngle, centerX, centerY);
        }
      }
      break;
  }

  return previewNode.attr("pointer-events", "none");
}

function arrowhead(
  container: any,
  start: { x: number; y: number },
  end: { x: number; y: number }
) {
  // Calculate arrow direction
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.sqrt(dx * dx + dy * dy);

  if (length === 0) return;

  // Normalize direction
  const unitX = dx / length;
  const unitY = dy / length;

  // Arrow size
  const arrowLength = 12;
  const arrowWidth = 6;

  // Position arrowhead at the end of the line
  const arrowTipX = end.x;
  const arrowTipY = end.y;

  // Calculate arrow base points
  const baseX = arrowTipX - unitX * arrowLength;
  const baseY = arrowTipY - unitY * arrowLength;

  // Perpendicular vector for arrow width
  const perpX = -unitY * arrowWidth;
  const perpY = unitX * arrowWidth;

  // Arrow points
  const arrowPoints = [
    [arrowTipX, arrowTipY],
    [baseX + perpX, baseY + perpY],
    [baseX - perpX, baseY - perpY],
    [arrowTipX, arrowTipY],
  ];

  // Create arrowhead
  container
    .polygon(arrowPoints)
    .fill("#007cff")
    .opacity(0.8)
    .attr("pointer-events", "none");
}

