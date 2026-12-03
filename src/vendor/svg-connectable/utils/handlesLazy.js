// The canvas entry's handles.js (vite.canvas.config.ts swaps it in for svg.connectable.js): a line's end handles (drag
// an end to another note, the hit zones) are for editing a selected line, so they arrive as a chunk of their own the
// first time a line shows its handles. Until then a line has none to draw or remove, and the line that asked draws
// again the moment they are here. A page that only draws slates never fetches them.
let handles = null;
let loading = null;

/** Fetch the handles (once); resolves with the module. */
export function loadHandles() {
  if (!loading) loading = import("./handles.js").then((mod) => (handles = mod));
  return loading;
}

/** The line's end handles: drawn, moved or removed once they are here; fetched the first time a line shows them. */
export function updateHandles(con, pathData) {
  if (handles) return handles.updateHandles(con, pathData);
  // No handle can exist before the module is here, so a line that hides them has nothing to remove.
  if (!con.showHandles) return;
  loadHandles().then(
    () => {
      if (con.showHandles && con.connector?.node?.isConnected) con.update();
    },
    (error) => console.warn("[slatebox] a line's end handles could not load", error)
  );
}
