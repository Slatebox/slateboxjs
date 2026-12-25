/**
 * Note key `design`: what a note is on its page: the page it is on, what the part is called, whether it is meant to be
 * filled, which part of its picture shows, how its words fit, and which of the look's tokens it wears. It takes a change
 * as `page` does (keys/page.ts), and is part of the design chunk with it.
 */
import type { NodeKey } from "./node";
import type { DesignChange } from "../../design/types";
/** The option each plan field is stored under. */
export declare const DESIGN_STORED: {
    readonly page: "pageId";
    readonly part: "partName";
    readonly slot: "slot";
    readonly crop: "imageCrop";
    readonly fit: "textFit";
    readonly wears: "styleRefs";
};
export declare const DESIGN_KEY: NodeKey;
/** The options a `design` change writes. */
export declare const designOptions: (change: DesignChange | null) => string[];
