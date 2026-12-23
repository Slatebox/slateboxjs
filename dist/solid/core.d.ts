/** The part of slateboxjs/solid that opening 3D needs: a slate as solids, their layers and their meshes. Fetched on first use (engine.ts). */
export { resolveSolids } from "./resolve";
export { GROUND_LAYER, solidLayers } from "./layers";
export { meshSolid, meshSolids, needsMeshKernel } from "./mesh";
export { solidBuilder } from "./build";
