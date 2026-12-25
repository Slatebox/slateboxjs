/**
 * What each key is for, in words: what describeOperations, the REST description, the app's conversation and the JSON
 * Schema say of it. A page that only draws and changes a slate never reads them, so they are not in the key tables
 * (keys/*.ts), which every page loads. slateboxjs/operations as a server or a build tool gets it (index.ts) puts them
 * there; a page that wants them does it itself: describeKeys(await import("slateboxjs/operations")). The words of `page`
 * and `design` come with the design part (src/design). Those inside a value's own spec (a gradient's angle) stay there.
 */
/** Note keys (keys/node.ts, paint.ts, type.ts, artwork.ts, solid.ts), and `order`. */
export declare const NOTE_WORDS: Record<string, string>;
/** Connector keys (keys/connector.ts). */
export declare const CONNECTOR_WORDS: Record<string, string>;
/** Slate keys (keys/slate.ts). */
export declare const SLATE_WORDS: Record<string, string>;
type Table = Record<string, {
    description?: string;
}>;
/** Put the words in the key tables of an operations module. */
export declare function describeKeys({ NODE_KEYS, NODE_INTENT_KEYS, CONNECTOR_KEYS, SLATE_KEYS }: {
    NODE_KEYS: Table;
    NODE_INTENT_KEYS: Table;
    CONNECTOR_KEYS: Table;
    SLATE_KEYS: Table;
}): void;
export {};
