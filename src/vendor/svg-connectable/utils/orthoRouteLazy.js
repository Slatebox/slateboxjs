// The canvas entry's orthoRoute.js (vite.canvas.config.ts swaps it in for connectorPath.js): the usual elbows at
// once, and the routing around notes (orthoRoute.js, about 3 KB gzip) as a chunk fetched the first time an
// orthogonal line has notes to go around. Until it is here such a line takes the usual elbows, and every line
// registered with onOrthoRouteReady (svg.connectable.js) draws again the moment it arrives, so a page that only
// draws slates keeps its first load small and its lines end where the canvas's always end.
import { ORTHO, defaultOrthogonal } from "./orthoElbows.js";
import { loadHandles } from "./handlesLazy.js";
import { schedulePrefetch } from "./linePartsPrefetch.js";
import { redrawInTurns } from "./redrawInTurns.js";
export { ORTHO, defaultOrthogonal };

let routing = null;
let loading = null;
const waiting = new Set();

/**
 * Fetch the routing (once); resolves with it ({ orthogonalPoints }) once every line that waited has drawn again, a few
 * per turn. The chunk is orthoRoutePoints.js, which exports orthogonalPoints alone.
 */
export function loadOrthoRoute() {
  if (!loading) {
    loading = import("./orthoRoutePoints.js").then(async ({ orthogonalPoints }) => {
      routing = { orthogonalPoints };
      const ready = [...waiting];
      waiting.clear();
      await redrawInTurns(ready);
      return routing;
    });
  }
  return loading;
}

/** Call fn once the routing is here (at once when it already is). */
export function onOrthoRouteReady(fn) {
  if (routing) return;
  waiting.add(fn);
}

/** The routed points when the routing is here; the usual elbows (and a fetch) until then. */
export function orthogonalPoints(args) {
  if (routing) return routing.orthogonalPoints(args);
  loadOrthoRoute();
  return { points: defaultOrthogonal(args.start, args.end, args.c1, args.c2, args.curveRadius), routed: null };
}

// Both parts start loading once the page has painted and gone idle (linePartsPrefetch.js).
schedulePrefetch(globalThis, () => {
  loadOrthoRoute().catch(() => {});
  loadHandles().catch(() => {});
});
