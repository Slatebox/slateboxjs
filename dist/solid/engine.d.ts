/**
 * The engine behind the view (types.ts SolidEngine), run where it is called. A page runs it in a worker, a server in a
 * thread, and a test as it is; none of them meshes, checks or writes a slate in its own way.
 *
 * The work is in two parts, each fetched by the first call that needs it: core.ts (a slate as solids, and their meshes)
 * and files.ts (the check, the files and the picture). Opening 3D fetches the first only.
 */
import type { Kernel, SolidEngine } from "./types";
/** Everything that works on a slate or a model at once, without a promise, for a worker or a server that does more than solidEngine does. */
export declare const loadSolids: () => Promise<{
    resolveSolids: typeof import("./resolve").resolveSolids;
    GROUND_LAYER: "#ground";
    solidLayers: typeof import("./layers").solidLayers;
    meshSolid: typeof import("./mesh").meshSolid;
    needsMeshKernel: typeof import("./mesh").needsMeshKernel;
    solidBuilder: typeof import("./build").solidBuilder;
    meshSolids: typeof import("./meshes").meshSolids;
    checkSolids: typeof import("./check").checkSolids;
    writeSolids: typeof import("./write").writeSolids;
    drawSolids: typeof import("./picture").drawSolids;
    needsKernel: typeof import("./files").needsKernel;
    layerShifts: typeof import("./files").layerShifts;
    outlineSolids: typeof import("./files").outlineSolids;
    rescaleOperations: typeof import("./files").rescaleOperations;
}>;
/** kernel: how to get the mesh kernel (loadKernel). It is asked for once, by the first slate that needs it. */
export declare function solidEngine({ kernel }?: {
    kernel?: () => Promise<Kernel>;
}): SolidEngine;
