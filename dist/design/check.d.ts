import type { CheckOptions, DesignCheck } from "./types";
type Options = Record<string, any>;
/** Check one page of a slate. Throws when `pageId` is not a page. */
export declare function checkPage(slate: {
    nodes: ReadonlyArray<{
        options: Options;
    }>;
}, pageId: string, { measure, smallestWords }?: CheckOptions): DesignCheck;
export {};
