/**
 * coordinateReadout.ts: the dev-only readout of the view's pan and zoom (x, y, zoom) in the slate's top-left corner,
 * drawn only when a host opts in with the top-level `showCoordinates` option (Slate.addCoordinateDisplay). The built
 * entries fetch this module then (core/coordinateReadoutLazy.ts): no page that leaves the option off loads it.
 */
import { debugLog } from "./debugLog";

/** Draw the readout in `slate`'s element, kept current on every pan and zoom and every 200 ms until destroy(). */
export function showCoordinates(slate: any): void {
  debugLog("COORD_DEBUG: Starting coordinate display creation");

  // Create coordinate display in upper left
  const coordDisplay = document.createElement("div");
  coordDisplay.id = "slate-coordinates";
  coordDisplay.style.cssText = `
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 8px 12px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 12px;
    pointer-events: none;
    z-index: 1000;
    min-width: 150px;
  `;

  // Ensure parent element has relative positioning
  slate.element.style.position = slate.element.style.position || "relative";
  slate.element.appendChild(coordDisplay);

  debugLog("COORD_DEBUG: Coordinate display element created and added to DOM");
  debugLog("COORD_DEBUG: Element style:", coordDisplay.style.cssText);
  debugLog("COORD_DEBUG: Parent element:", slate.element);

  // Set initial text immediately
  coordDisplay.textContent = "x: 0, y: 0, zoom: 1.00";

  // Every pan and zoom from now on (Slate.setupCoordinateCallbacks calls this through updateCoordinateDisplay).
  const update = () => updateCoordinates(slate);
  slate._coordReadout = update;

  // Start immediate coordinate tracking
  update();

  // Start polling for coordinate updates as fallback
  if (slate._destroyed) return;
  debugLog("COORD_DEBUG: Starting coordinate polling");

  // Poll every 200ms to update coordinates (reduced frequency)
  slate._coordinateIntervalId = setInterval(() => {
    if (!slate._destroyed) update();
  }, 200);
}

function updateCoordinates(slate: any): void {
  const coordDisplay = slate.element.querySelector("#slate-coordinates") as HTMLElement;
  if (!coordDisplay) {
    debugLog("COORD_DEBUG: No coordinate display element found in DOM");
    return;
  }

  try {
    // Get current pan and zoom values
    let pan = { x: 0, y: 0 };
    let zoom = 1;

    if (slate.panZoom && slate.panZoom.isInitialized()) {
      pan = slate.getPan();
      zoom = slate.getZoom();
      debugLog("COORD_DEBUG: Got values from panZoom - pan:", pan, "zoom:", zoom);
    } else {
      // Fallback: get directly from viewBox
      const viewBox = slate.canvas.viewbox();
      pan = { x: viewBox.x, y: viewBox.y };
      const px = slate.element.getBoundingClientRect().width || viewBox.width;
      zoom = px / viewBox.width || 1;
      debugLog("COORD_DEBUG: Got fallback values from viewBox - pan:", pan, "zoom:", zoom);
    }

    const newText = `x: ${Math.round(pan.x)}, y: ${Math.round(pan.y)}, zoom: ${zoom.toFixed(2)}`;
    coordDisplay.textContent = newText;

    // Log occasionally to verify it's working
    if (Math.random() < 0.1) {
      // 10% chance to log
      debugLog("COORD_DEBUG: Updated coordinates to:", newText);
    }
  } catch (error) {
    console.error("COORD_DEBUG: Error updating coordinates:", error);
    coordDisplay.textContent = "x: ?, y: ?, zoom: ?";
  }
}
