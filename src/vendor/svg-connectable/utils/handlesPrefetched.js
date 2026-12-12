// The main entry's handles.js (vite.config.ts): a line's end handles are their own chunk, fetched once the page is
// idle (linePartsPrefetch.js), before anyone selects a line; a line selected sooner draws them on arrival.
import { loadHandles } from "./handlesLazy.js";
import { schedulePrefetch } from "./linePartsPrefetch.js";

export { updateHandles, loadHandles } from "./handlesLazy.js";

schedulePrefetch(globalThis, () => {
  loadHandles().catch(() => {});
});
