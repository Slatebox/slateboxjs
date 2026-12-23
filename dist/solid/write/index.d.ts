import type { SolidFile, SolidModel, WriteOptions } from "../types";
/** A model as a file. Throws SolidRefusal, with every issue, when the check finds a stop. */
export declare function writeSolids(model: SolidModel, options: WriteOptions): Promise<SolidFile>;
