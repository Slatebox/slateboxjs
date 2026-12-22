/**
 * Interaction utilities for SVG Connectable
 * Handles selection, debug mode, plugin integrations, and interactive features
 */
import { isSecondaryPress } from "../../../core/secondaryPress";

/**
 * selectConnector
 * Shows handles for this connector and hides them for others
 *
 * @name selectConnector
 * @function
 * @param {Connectable} con The connectable instance
 * @param {Object} activeConnector Current active connector reference (passed by reference)
 * @return {undefined}
 */
function selectConnector(con, activeConnectorRef) {
  // Deselect any currently active connector
  if (activeConnectorRef.current && activeConnectorRef.current !== con) {
    deselectConnector(activeConnectorRef.current);
  }

  // Select this connector
  activeConnectorRef.current = con;
  con.isSelected = true;
  con.showHandles = true;
  con.update(); // This will create the handles
}

/**
 * deselectConnector
 * Hides handles for this connector
 *
 * @name deselectConnector
 * @function
 * @param {Connectable} con The connectable instance
 * @return {undefined}
 */
function deselectConnector(con) {
  con.isSelected = false;
  con.showHandles = false;
  con.update(); // This will remove the handles
}

/**
 * setupClickHandlers
 * Sets up click handlers for connector selection with click vs drag detection
 *
 * @name setupClickHandlers
 * @function
 * @param {Connectable} con The connectable instance
 * @param {Object} activeConnectorRef Current active connector reference (passed by reference)
 * @return {undefined}
 */
function setupClickHandlers(con, activeConnectorRef) {
  // Track mouse position for click vs drag detection
  let mouseDownPos = null;
  const DRAG_THRESHOLD = 5; // pixels - if mouse moves more than this, it's a drag not a click

  function handleMouseDown(event) {
    // A secondary press (right button, a Mac's Control-press) is the context menu's, never a click on the line.
    if (isSecondaryPress(event)) {
      mouseDownPos = null;
      return;
    }
    mouseDownPos = { x: event.clientX, y: event.clientY };
  }

  function handleMouseUp(event) {
    if (!mouseDownPos) return;

    const distance = Math.hypot(event.clientX - mouseDownPos.x, event.clientY - mouseDownPos.y);

    // Only trigger click if mouse didn't move significantly (not a pan/drag)
    if (distance < DRAG_THRESHOLD) {
      // Let the click reach the canvas too (so the host can clear other
      // selection), but notify the host that THIS line was clicked. The host
      // (Connector) decides what to do — show a cog / open the line pane. We do
      // NOT call the old toggleSelection here: it left the connector "selected"
      // with a deselect that only fired on a bare-container click, which made
      // the canvas feel stuck (only pannable) until a refresh.
      con.onLineClick?.(event);
    }

    mouseDownPos = null;
  }

  // The context menu on a line (a right-click, a Mac's Control-click, a long press on a touch screen) selects
  // it and shows its cog, as a click does, instead of the browser's own menu: the press itself never drags or
  // clicks (handleMouseDown). The host's onLineClick answers true when the line took it (a read-only slate does
  // not, so the browser's menu stays there).
  function handleContextMenu(event) {
    if (con.onLineClick?.(event) === true) event.preventDefault();
  }

  // Use mousedown/mouseup for click detection instead of .click()
  for (const part of [con.hitArea, con.connector]) {
    part.on("mousedown", handleMouseDown);
    part.on("mouseup", handleMouseUp);
    part.on("contextmenu", handleContextMenu);
  }
}

/**
 * setHandleVisibility
 * Shows or hides the connector handles.
 *
 * @name setHandleVisibility
 * @function
 * @param {Connectable} con The connectable instance
 * @param {Boolean} visible Whether handles should be visible
 * @return {Connectable} The connectable instance.
 */
function setHandleVisibility(con, visible) {
  con.showHandles = visible;
  con.update(); // This will create or remove handles based on showHandles
  return con;
}

/**
 * setType
 * Sets the connector's type.
 *
 * @name setType
 * @function
 * @param {Connectable} con The connectable instance
 * @param {String} type Can be either 'straight', 'curved', or 'orthogonal'
 * @return {undefined}
 */
function setType(con, type) {
  if (["straight", "curved", "orthogonal"].indexOf(type) != -1) {
    if (con.type != type) {
      con.type = type;
      con.update();
    }
  }
}

/**
 * makeInteractive
 * Makes the source and target elements draggable, selectable and resizable, each with its own optional svg.js plugin
 *
 * @name makeInteractive
 * @function
 * @param {Connectable} con The connectable instance
 * @param {Object} selectOptions Options for the select plugin
 * @param {Object} dragOptions Not used: dragging is enabled with its defaults
 * @param {Object} resizeOptions Options for the resize plugin
 * @return {Connectable} The connectable instance.
 */
function makeInteractive(con, selectOptions, dragOptions, resizeOptions) {
  // Dragging first, so its plugin captures the primary pointer events before the selector adds any overlay elements.
  for (const [plugin, options] of [["draggable"], ["select", selectOptions || {}], ["resize", resizeOptions || {}]]) {
    for (const end of [con.source, con.target]) {
      if (typeof end?.[plugin] !== "function") console.warn(`svg.${plugin}.js is not installed`);
      else end[plugin](options);
    }
  }
  return con;
}

export {
  selectConnector,
  deselectConnector,
  setupClickHandlers,
  setHandleVisibility,
  setType,
  makeInteractive,
};
