// The canvas entry's handles.js (vite.canvas.config.ts swaps it in for svg.connectable.js): a line's end handles (drag
// an end to another note, the hit zones) are for editing a selected line, so they arrive as a chunk of their own the
// first time a line shows its handles. Until then a line has none to draw or remove, and the line that asked draws
// again the moment they are here. A page that only draws slates never fetches them.
import { redrawInTurns } from "./redrawInTurns.js";

let handles = null;
let loading = null;
// The lines that asked before the handles were here, each once however often it asked (a line asks on every draw, and a
// slate loaded in pieces draws a line several times).
const waiting = new Set();

/** Fetch the handles (once); resolves with the module. */
export function loadHandles() {
  if (!loading) loading = import("./handles.js").then((mod) => (handles = mod));
  return loading;
}

/** The lines that waited draw again, each once, a few per turn (redrawInTurns.js). */
function drawWaiting() {
  const lines = [...waiting];
  waiting.clear();
  if (!lines.length) return undefined;
  return redrawInTurns(lines.map((con) => () => {
    if (con.showHandles && con.connector?.node?.isConnected) con.update();
  }));
}

/** The line's end handles: drawn, moved or removed once they are here; fetched the first time a line shows them. */
export function updateHandles(con, pathData) {
  if (handles) return handles.updateHandles(con, pathData);
  // No handle can exist before the module is here, so a line that hides them has nothing to remove.
  if (!con.showHandles) return;
  waiting.add(con);
  loadHandles().then(drawWaiting, (error) => console.warn("[slatebox] a line's end handles could not load", error));
}
