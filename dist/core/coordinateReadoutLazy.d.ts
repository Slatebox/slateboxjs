/**
 * coordinateReadoutLazy.ts: the built entries' stand-in for coordinateReadout.ts (vite.config.ts and
 * vite.canvas.config.ts swap it in for the slate's "./coordinateReadout" import). The dev-only pan and zoom readout is
 * a chunk of its own, fetched only by a slate whose host opts in (`showCoordinates`), and drawn as it lands unless the
 * slate was destroyed meanwhile. The unit tests import coordinateReadout.ts itself.
 */
export declare function showCoordinates(slate: any): void;
