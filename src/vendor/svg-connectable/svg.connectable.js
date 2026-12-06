/*!
 * SVG.js Connectable Plugin v2.2.0
 * =================================
 *
 * A JavaScript library for connecting SVG things - compatible with SVG.js 3.x
 *
 * svg.connectable.js 2.2.0
 * Licensed under the MIT license.
 * Copyright (c) 2014-15 jillix
 * Copyright (c) 2015-17 Loredana Cirstea
 * Copyright (c) 2015 Christian Tzurcanu - Algorithm for creating connector curves, connector paths.
 * Copyright (c) 2025 - Updated for SVG.js 3.x compatibility with optional interactive features
 *
 * */

import { Element, SVG, extend } from "@svgdotjs/svg.js";

// Import utility modules
import {
  computeConnectorCoordinates,
  getElementCenter,
  getClosestPointOnEdge,
  svgCoordsToLocal,
} from "./utils/geometry.js";
import {
  setMarker,
  setMarkerSettings,
  setStrokeWidth,
  setConnectorColor,
} from "./utils/markers.js";
import { updateHandles } from "./utils/handles.js";
import { unculledAll } from "../../core/viewCullHandle";
import { onOrthoRouteReady } from "./utils/connectorPath.js";
import {
  selectConnector,
  deselectConnector,
  toggleSelection,
  setupClickHandlers,
  setConnectorAttachment,
  setHandleVisibility,
  getHandles,
  setClickAreaWidth,
  setConnector,
  setType,
  setDebugMode,
  toggleDebugMode,
  makeSelectable,
  makeDraggable,
  makeResizable,
  makeInteractive,
} from "./utils/interactions.js";

let container = null;
let markers = null;
// Create a single shared reference object for all connectors
const globalActiveConnectorRef = { current: null };

/**
 * Helper function to check if a plugin method is available
 */
function hasMethod(element, methodName) {
  return element && typeof element[methodName] === "function";
}

/**
 * connectable
 * Connects two elements with interactive handles for drag-and-drop reconnection.
 *
 * @name connectable
 * @function
 * @param {Object} options An object containing any of the following fields:
 *
 *  - `container` (SVGElement): The connector elements container. Defaults to source parent.
 *  - `markers` (SVGElement): The marker elements container. Defaults to source parent.
 *  - `sourceAttach` (String): Connector attachment for source element: 'center' / 'perifery'. Defaults to 'perifery'
 *  - `targetAttach` (String): Connector attachment for target element: 'center' / 'perifery'. Defaults to 'perifery'
 *  - `type` (String): Connector type: 'straight', 'curved', or 'orthogonal'. Defaults to 'straight'
 *  - `marker` (String): Can be: an SVGElement / 'null' / 'default'. Defaults to 'null'
 *  - `markerSource` (String): Arrow marker for source end: 'null' / 'default'. Defaults to 'null'
 *  - `markerTarget` (String): Arrow marker for target end: 'null' / 'default'. Defaults to 'default'
 *  - `color` (String): Connector color. Defaults to '#000000'.
 *  - `strokeWidth` (Number): Connector stroke width. Defaults to 2.
 *  - `curveRadius` (Number): Radius for curved connections. Defaults to 20.
 *  - `showHandles` (Boolean): Whether to show draggable handles at connector endpoints. Defaults to false (click to show).
 *  - `handleRadius` (Number): Radius of connector handles. Defaults to 6.
 *  - `handleStrokeWidth` (Number): Stroke width of handles. Defaults to 2.
 *  - `handleStroke` (String): Handle stroke color. Defaults to '#1f6feb'.
 *  - `handleHitRadius` (Number): Radius of the transparent circle that takes the pointer at each end. Defaults to 14.
 *  - `handleContainer` (SVGElement): Where the end handles are drawn. Defaults to the markers container, else the line's container.
 *  - `handleFill` (String): Handle fill color. Defaults to 'none'.
 *  - `clickAreaWidth` (Number): Width of invisible click area for easier selection. Defaults to max(12, strokeWidth * 3).
 *  - `debugMode` (Boolean): Whether to visualize hit areas for debugging. Defaults to false.
 *
 * @param {SVGElement} elmTarget The target SVG element.
 * @return {Object} The connectable object containing:
 *
 *  - `source` (SVGElement): The source element.
 *  - `target` (SVGElement): The target element.
 *  - `connector` (SVGElement): The connector element (line / path / polygon).
 *  - `markerSource` (SVGElement): The source marker element.
 *  - `markerTarget` (SVGElement): The target marker element.
 *  - `sourceHandle` (Object): The source endpoint handle with drag-and-drop functionality.
 *  - `targetHandle` (Object): The target endpoint handle with drag-and-drop functionality.
 *  - `hitArea` (SVGElement): The invisible click area element.
 *  - [`computeConnectorCoordinates` (Function)](#computeconnectorcoordinatescon)
 *  - [`update` (Function)](#update)
 *  - [`updateHandles` (Function)](#updatehandles)
 *  - [`setConnectorColor` (Function)](#setconnectorcolorcolor-c)
 *  - [`setMarker` (Function)](#setmarker)
 *  - [`setConnectorAttachment` (Function)](#setconnectorattachment)
 *  - [`setHandleVisibility` (Function)](#sethandlevisibility)
 *  - [`getHandles` (Function)](#gethandles)
 *  - [`setClickAreaWidth` (Function)](#setclickareawidth)
 *  - [`selectConnector` (Function)](#selectconnector)
 *  - [`deselectConnector` (Function)](#deselectconnector)
 *  - [`toggleSelection` (Function)](#toggleselection)
 *  - [`setConnector` (Function)](#setconnector)
 *  - [`setType` (Function)](#settype)
 *  - [`setDebugMode` (Function)](#setdebugmode)
 *  - [`toggleDebugMode` (Function)](#toggledebugmode)
 *  - [`makeSelectable` (Function)](#makeselectableoptions) - *Optional: requires @svgdotjs/svg.select.js*
 *  - [`makeDraggable` (Function)](#makedraggableoptions) - *Optional: requires @svgdotjs/svg.draggable.js*
 *  - [`makeInteractive` (Function)](#makeinteractiveselectoptions-dragoptions) - *Optional: requires interactive plugins*
 */

function connectable(options, elmTarget) {
  const con = {};

  if (elmTarget === undefined) {
    elmTarget = options;
    options = {};
  }

  container = options.container || this.parent() || container;
  const elmSource = this;
  markers = options.markers || this.parent() || markers;

  // Store container reference for utility functions
  con.container = container;

  // Append the SVG elements
  con.source = elmSource; //'center', 'perifery'
  con.target = elmTarget;
  con.type = options.type || "straight"; //'straight', 'curved', 'orthogonal'

  // Initialize core properties early (before creating elements)
  con.strokeWidth = options.strokeWidth || 2;
  con.color = options.color || "#000000";

  // Click area configuration - calculate this early
  con.clickAreaWidth =
    options.clickAreaWidth || Math.max(12, con.strokeWidth * 3); // Minimum 12px click area

  // Debug mode for visualizing hit areas
  con.debugMode = options.debugMode || false;

  if (options.connector) {
    const target = SVG.find(
      "#" + options.connector.node.getAttribute("href").slice(1)
    )[0];
    if (target && target.type == "path") {
      con.connector = options.connector;
      const patharr = target.array();
      if (
        !(patharr[1] && patharr[1][0] == "M") ||
        !(patharr[2] && patharr[2][0] == "M")
      ) {
        const box = target.bbox();
        patharr.splice(
          0,
          0,
          ["M", box.x + box.width / 2, box.y],
          ["M", box.x + box.width / 2, box.y + box.height]
        );
        target.plot(patharr);
      }
      con.connector.target = target;
    }
  }

  if (!con.connector) {
    con.connector = container
      .path()
      .attr("connectortype", "default")
      .fill("none")
      .stroke(con.color)
      .attr("stroke-width", con.strokeWidth);
  }

  // Create invisible hit area for easier clicking (now with correct width)
  con.hitArea = container.path().attr({
    connectortype: "hitarea",
    fill: "none",
    stroke: con.debugMode ? "#ff0000" : "#000000",
    "stroke-width": con.clickAreaWidth,
    "stroke-opacity": con.debugMode ? 0.5 : 0.01, // Visible in debug mode, nearly invisible otherwise
    "pointer-events": "stroke",
  });

  // Set cursor styles using setAttribute for broader compatibility
  try {
    con.connector.node.style.cursor = "pointer";
    con.hitArea.node.style.cursor = "pointer";
  } catch (e) {
    // Fallback: use setAttribute
    con.connector.node.setAttribute("style", "cursor: pointer");
    con.hitArea.node.setAttribute("style", "cursor: pointer");
  }

  // Ensure hit area is behind the visible connector
  con.hitArea.back();

  con.sourceAttach = options.sourceAttach || "perifery";
  con.targetAttach = options.targetAttach || "perifery";
  // Edge-pin mode: normalized local anchor {x,y} in 0..1 on the source/target
  // node. When set, the endpoint is pinned to that point and rotates with the
  // node (instead of auto-flow to the nearest edge). null = auto-flow.
  con.sourceAnchor = options.sourceAnchor || null;
  con.targetAnchor = options.targetAnchor || null;
  con.curveRadius = options.curveRadius || 20;
  // The other notes' boxes an orthogonal line goes around (utils/orthoRoute.js): a function the host gives.
  con.obstacles = typeof options.obstacles === "function" ? options.obstacles : null;
  // Bezier bow amount as a 0..1 fraction of the connector length (the app's
  // "Line Curve" slider). Distinct from curveRadius (a pixel value used by the
  // orthogonal router). Defaults to a moderate curve.
  con.lineCurviness =
    typeof options.lineCurviness === "number" ? options.lineCurviness : 0.3;
  // Bezier sub-type: 'cubic' (default, two control points) or 'quadratic' (one).
  con.lineCurveType = options.lineCurveType || "cubic";

  // Support for separate source and target markers
  con.markerSourceType = options.markerSource || "null";
  con.markerTargetType = options.markerTarget || options.marker || "default";

  // Handle configuration
  con.showHandles = options.showHandles || false; // Default to false - only show when clicked
  con.handleRadius = options.handleRadius || 6;
  // The transparent circle that takes the pointer at each end (wider than the mark).
  con.handleHitRadius = options.handleHitRadius || 14;
  // Where the end handles are drawn: the markers layer (kept above the notes, so
  // an end on a note's edge is never under it), unless given another.
  con.handleContainer = options.handleContainer || options.markers || null;
  con.handleStrokeWidth = options.handleStrokeWidth || 2;
  con.handleStroke = options.handleStroke || "#1f6feb";
  con.handleFill = options.handleFill || "none";
  con.isSelected = false; // Track selection state

  // Add computeConnectorCoordinates method
  con.computeConnectorCoordinates = function (conInstance) {
    return computeConnectorCoordinates(conInstance || con);
  };

  elmSource.cons = elmSource.cons || [];
  elmSource.cons.push(con);

  // Also track the connector on the target element
  elmTarget.targetCons = elmTarget.targetCons || [];
  elmTarget.targetCons.push(con);

  /**
   * update
   * Updates the connector's path and handles
   *
   * @name update
   * @function
   * @return {undefined}
   */
  // A note the view cull set aside (core/viewCull.ts) measures as nothing: the line and both of its notes are laid
  // out for the measure (a drag of one end, a collaborator's move of a note off screen).
  const laidOut = (fn) =>
    unculledAll([con.source && con.source.node, con.target && con.target.node, con.connector && con.connector.node], fn);
  con.update = function () {
    return laidOut(updateNow);
  };
  function updateNow() {
    if (con.connector.attr("connectortype") == "default") {
      const pathData = con.computeConnectorCoordinates(con);

      // Validate path data before plotting
      let isValid = true;
      for (let i = 0; i < pathData.length; i++) {
        for (let j = 1; j < pathData[i].length; j++) {
          if (isNaN(pathData[i][j]) || !isFinite(pathData[i][j])) {
            console.error(
              "Invalid coordinate in path data:",
              pathData[i][j],
              "at",
              [i, j]
            );
            isValid = false;
          }
        }
      }

      if (isValid) {
        con.connector.plot(pathData);
        con.hitArea.plot(pathData); // Update hit area with same path
        updateHandles(con, pathData);
        // Keep the edge LABEL (if any) centered on the line as it reshapes.
        if (con.positionLabel) con.positionLabel();
      } else {
        console.error("Skipping plot due to invalid path data");
      }
    }
  }

  // Initialize markers using utility function
  setMarker(con, con.markerSourceType, con.markerTargetType, markers);

  // Initialize handles (will be positioned in first update)
  con.sourceHandle = null;
  con.targetHandle = null;

  // Attach methods from utility modules
  con.setMarker = function (sourceMarker, targetMarker, markersContainer) {
    return setMarker(con, sourceMarker, targetMarker, markersContainer);
  };

  con.setMarkerSettings = function (sourceMarker, targetMarker) {
    return setMarkerSettings(con, sourceMarker, targetMarker);
  };

  // --- Edge label (Miro-style) ---------------------------------------------
  // A connector can carry a text label centered on the line. Rendered lazily —
  // connectors WITHOUT a label create no extra elements and positionLabel() is a
  // no-op, so existing connectors are completely unaffected.
  con.positionLabel = function () {
    if (!con.label || !con.connector || !con.connector.node) return;
    laidOut(positionLabelNow);
  };
  function positionLabelNow() {
    try {
      const total = con.connector.node.getTotalLength();
      if (!total || !isFinite(total)) return;
      // Where along the line the label sits: the middle, unless the line names a place (0.05-0.95).
      const at = typeof con.labelAt === "number" && isFinite(con.labelAt) ? Math.min(0.95, Math.max(0.05, con.labelAt)) : 0.5;
      const mid = con.connector.node.getPointAtLength(total * at);
      con.label.center(mid.x, mid.y);
      if (con.labelBg) {
        const bb = con.label.bbox();
        con.labelBg
          .size(bb.width + 10, bb.height + 4)
          .center(mid.x, mid.y);
      }
    } catch (e) {
      /* noop */
    }
  }

  con.setLabel = function (text) {
    con.labelText = text == null ? "" : String(text);
    if (!con.labelText) {
      if (con.label) {
        con.label.remove();
        con.label = null;
      }
      if (con.labelBg) {
        con.labelBg.remove();
        con.labelBg = null;
      }
      return;
    }
    if (!con.label) {
      // A translucent chip behind the text keeps it readable over the line.
      con.labelBg = container
        .rect(0, 0)
        .attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" })
        .radius(3);
      con.label = container
        .text(con.labelText)
        .attr({
          "font-size": 13,
          "font-family": "Arial, sans-serif",
          fill: "#333333",
          "text-anchor": "middle",
          "pointer-events": "none",
        });
    } else {
      con.label.text(con.labelText);
    }
    con.positionLabel();
  };

  con.setStrokeWidth = function (width) {
    return setStrokeWidth(con, width);
  };

  con.setConnectorColor = function (color) {
    setConnectorColor(con, color);
    return con;
  };

  // Fully remove this connector's DOM (line, hit area, handles, markers, and
  // any free-floating phantom rects). Without this, removing a connection left
  // the SVG elements behind as "rogue lines" (the caller only knew con.line/
  // con.marker, which don't exist — the real elements are con.connector etc.).
  con.remove = function () {
    const rm = (el) => {
      try {
        el && el.remove && el.remove();
      } catch (e) {
        /* noop */
      }
    };
    rm(con.connector);
    rm(con.hitArea);
    rm(con.sourceHandle && con.sourceHandle.element);
    rm(con.sourceHandle && con.sourceHandle.glyph);
    rm(con.targetHandle && con.targetHandle.element);
    rm(con.targetHandle && con.targetHandle.glyph);
    // An arrowhead is { element, id, size } (createMarker): its <marker> in <defs> is .element.
    rm(con.markerSource && con.markerSource.element);
    rm(con.markerTarget && con.markerTarget.element);
    con.markerSource = null;
    con.markerTarget = null;
    rm(con._sourcePhantomRect);
    rm(con._targetPhantomRect);
    rm(con.label);
    rm(con.labelBg);
    return con;
  };

  // Compute the endpoint's CURRENT attachment as a normalized local anchor
  // {x,y} in 0..1 on the node — used to switch an endpoint to ABSOLUTE lock
  // (freeze it where it is now) for L5.
  con.getCurrentAnchor = function (which) {
    return laidOut(() => currentAnchor(which));
  };
  function currentAnchor(which) {
    const shape = which === "source" ? con.source : con.target;
    const other = which === "source" ? con.target : con.source;
    if (!shape || !shape.bbox || !other) return { x: 0.5, y: 0.5 };
    try {
      const otherCenter = getElementCenter(other);
      const edge = getClosestPointOnEdge(shape, otherCenter); // world coords
      const local = svgCoordsToLocal(shape, edge[0], edge[1]);
      const bb = shape.bbox();
      if (!bb.width || !bb.height) return { x: 0.5, y: 0.5 };
      return {
        x: (local[0] - bb.x) / bb.width,
        y: (local[1] - bb.y) / bb.height,
      };
    } catch (e) {
      return { x: 0.5, y: 0.5 };
    }
  }

  // Edge-pin API: pin (or unpin with null) an endpoint to a normalized local
  // anchor {x,y} in 0..1 on the source/target node; re-solves immediately.
  con.setAttachmentAnchor = function (which, anchor) {
    if (which === "source") con.sourceAnchor = anchor || null;
    else if (which === "target") con.targetAnchor = anchor || null;
    con.update();
    return con;
  };

  con.updateHandles = function (pathData) {
    updateHandles(con, pathData);
  };

  con.selectConnector = function () {
    selectConnector(con, globalActiveConnectorRef);
  };

  con.deselectConnector = function () {
    deselectConnector(con);
    if (globalActiveConnectorRef.current === con) {
      globalActiveConnectorRef.current = null;
    }
  };

  con.toggleSelection = function () {
    toggleSelection(con, globalActiveConnectorRef);
  };

  con.setConnectorAttachment = function (element, type) {
    setConnectorAttachment(con, element, type);
  };

  con.setHandleVisibility = function (visible) {
    return setHandleVisibility(con, visible);
  };

  con.getHandles = function () {
    return getHandles(con);
  };

  con.setClickAreaWidth = function (width) {
    return setClickAreaWidth(con, width);
  };

  con.setConnector = function (connector) {
    setConnector(con, connector);
  };

  con.setType = function (type) {
    setType(con, type);
  };

  con.setDebugMode = function (enabled) {
    return setDebugMode(con, enabled);
  };

  con.toggleDebugMode = function () {
    return toggleDebugMode(con);
  };

  con.makeSelectable = function (options) {
    return makeSelectable(con, options);
  };

  con.makeDraggable = function (options) {
    return makeDraggable(con, options);
  };

  con.makeResizable = function (options) {
    return makeResizable(con, options);
  };

  con.makeInteractive = function (selectOptions, dragOptions, resizeOptions) {
    return makeInteractive(con, selectOptions, dragOptions, resizeOptions);
  };

  // Set up click handlers using utility function
  setupClickHandlers(con, globalActiveConnectorRef);

  con.update();
  // The canvas entry fetches the routing around notes on first use (utils/orthoRouteLazy.js): an orthogonal line
  // drawn before it arrived took the usual elbows, so it draws again once the routing is here.
  if (con.obstacles) {
    onOrthoRouteReady(() => {
      if (con.connector?.node?.isConnected) con.update();
    });
  }

  // Generic update function for backward compatibility
  function updateConnector(event) {
    con.update();
  }

  // Create element-specific update functions to preserve context
  function updateConnectorFromSource(event) {
    // No need to track angles anymore - CTM handles all transformations
    con.update();
  }

  function updateConnectorFromTarget(event) {
    // No need to track angles anymore - CTM handles all transformations
    con.update();
  }

  // Store update functions on the connector for proper removal during reattachment
  con._sourceUpdateFunction = updateConnectorFromSource;
  con._targetUpdateFunction = updateConnectorFromTarget;

  // Bind to drag events
  elmSource.on("dragmove", updateConnectorFromSource);
  elmTarget.on("dragmove", updateConnectorFromTarget);

  // If elements have the new draggable plugin, update on those events too
  elmSource.on("beforedrag", updateConnectorFromSource);
  elmSource.on("dragstart", updateConnectorFromSource);
  elmSource.on("dragend", updateConnectorFromSource);
  elmTarget.on("beforedrag", updateConnectorFromTarget);
  elmTarget.on("dragstart", updateConnectorFromTarget);
  elmTarget.on("dragend", updateConnectorFromTarget);

  // Bind to resize events for both source and target elements (these can include rotation)
  elmSource.on("resize", updateConnectorFromSource);
  elmTarget.on("resize", updateConnectorFromTarget);

  // Bind to rotation-specific events if available
  elmSource.on("rotate", updateConnectorFromSource);
  elmTarget.on("rotate", updateConnectorFromTarget);

  // Bind to transform events to catch any transformation changes
  elmSource.on("transform", updateConnectorFromSource);
  elmTarget.on("transform", updateConnectorFromTarget);

  // Store update function for external access
  con.updateConnector = updateConnector;

  // Set initial connector color
  setConnectorColor(con, con.color);

  return con;
}

// Extend Element with the connectable method and convenience methods
extend(Element, {
  connectable: connectable,

  /**
   * makeConnectableAndInteractive
   * Creates a connection to target and makes both elements interactive
   *
   * @param {Object} connectOptions Options for the connectable plugin
   * @param {SVGElement} target The target element to connect to
   * @param {Object} selectOptions Options for the select plugin
   * @param {Object} dragOptions Options for the draggable plugin
   * @return {Connectable} The connectable instance.
   */
  makeConnectableAndInteractive: function (
    connectOptions,
    target,
    selectOptions,
    dragOptions
  ) {
    const connection = this.connectable(connectOptions, target);
    connection.makeInteractive(selectOptions, dragOptions);
    return connection;
  },
});
