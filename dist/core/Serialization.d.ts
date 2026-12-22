/**
 * Serialization.ts - Full serialize/deserialize for SlateboxJS v3
 *
 * Produces and consumes JSON matching the v1 format:
 * {
 *   "options": { SlateOptions },
 *   "nodes": [
 *     {
 *       "options": { NodeOptions with xPos/yPos },
 *       "relationships": {
 *         "associations": [ Association ]
 *       }
 *     }
 *   ],
 *   "shareId": "string"
 * }
 */
import type { NodeOptions } from "./Node";
export interface SlateJSON {
    options: Record<string, any>;
    nodes: NodeJSON[];
    shareId: string;
}
export interface NodeJSON {
    options: Record<string, any>;
    relationships: {
        associations: Record<string, any>[];
    };
}
/**
 * Serialize an entire Slate instance to the v1-compatible JSON format.
 *
 * @param slate - The Slate instance to serialize
 * @param nodes - Optional subset of nodes to include (defaults to all)
 * @param asPresentation - If true, includes presentation ordering metadata
 */
export declare function serialize(slate: any, nodes?: any[], asPresentation?: boolean): SlateJSON;
/**
 * Deserialize JSON into an existing Slate instance.
 * Clears existing nodes and replaces with deserialized content.
 *
 * @param json - The v1-compatible JSON to load
 * @param slate - The Slate instance to load into
 * @param preserve - If true, don't clear existing nodes (merge mode)
 * @param skipZoom - If true, don't adjust zoom/pan after load
 * @param load - How this piece of a load is taken (DeserializeLoad): a piece of a larger load leaves the paint order to
 *   the caller, and a piece that only draws lines leaves the notes already on the canvas as they are.
 */
export declare function deserialize(json: SlateJSON | string, slate: any, preserve?: boolean, skipZoom?: boolean, load?: DeserializeLoad): Promise<void>;
/**
 * A piece of a load taken in slices (a still drawn a slice at a time, boards/still.ts). Each whole-slate pass a load
 * ends with is put off to the caller, so loading a slate in k slices costs what one load does, not k passes over the
 * notes made so far.
 */
export interface DeserializeLoad {
    /**
     * False: the paint order (frames behind, lines under the notes) is not put right at the end of this piece; the
     * caller does it once, after the last piece (Slate.settleLoad). Default true.
     */
    settle?: boolean;
    /** Only the lines: a note already on the canvas is left where it is, as it is (not re-placed). */
    linesOnly?: boolean;
}
/**
 * This engine reads a slate with the load guard below: a note or line it can't draw is never left out of what a page
 * saves. The app sends it with each save; an engine without the guard has none. A later guard is 2.
 */
export declare const loadGuard = 1;
/** The notes this slate couldn't make (kept as they were read), but for the one named. */
export declare const unread: (slate: any, id: unknown) => any[];
/** Serialize a single Node to the v1-compatible JSON format */
export declare function serializeNode(node: any): NodeJSON;
/** Convert JSON node options to v2 NodeOptions */
export declare function deserializeNodeOptions(jsonOpts: Record<string, any>): Partial<NodeOptions>;
/**
 * Take a snapshot of the current slate state.
 * Used by undo/redo system.
 */
export declare function snapshot(slate: any): SlateJSON;
