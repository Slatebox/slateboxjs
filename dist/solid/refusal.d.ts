import type { Issue, SolidRefusal as Refusal } from "./types";
/** No file is made: `issues` holds the reasons (at least one stop) and the warnings beside them. */
export declare class SolidRefusal extends Error implements Refusal {
    readonly issues: Issue[];
    readonly name: "SolidRefusal";
    constructor(issues: Issue[]);
}
/** Also true for one that came through a worker as plain data. */
export declare const isSolidRefusal: (error: any) => error is Refusal;
