// What the canvas entry's routing chunk hands back (orthoRouteLazy.js imports this, not orthoRoute.js itself): only
// the routed points, so the chunk exports one name and leaves out what only the router's own code reads.
export { orthogonalPoints } from "./orthoRoute.js";
