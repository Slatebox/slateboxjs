// The canvas entry's shapes (vite.canvas.config.ts takes this file for sharedRegistries.ts): slateboxjs/canvas is the
// only engine a page that just draws slates loads, so it keeps its shapes to itself and its first load pays nothing
// for sharing them with other copies.
export const sharedShapes = new Map<string, unknown>()
