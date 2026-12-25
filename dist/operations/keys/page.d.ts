/**
 * Note key `page`: what makes a note a page of a design, or the set note that holds pages together. It takes a change: a
 * field left out stays as it is, null takes it off, and null in place of the whole makes it an ordinary note again. A
 * read gives the fields that are set, or null, so it can be sent back as it is. Part of the design chunk (src/design):
 * keys/node.ts holds the name and asks for the rest.
 */
import type { NodeKey } from "./node";
import type { PageChange, PageSize } from "../../design/types";
/** The option each plan field is stored under. A set is an id on a page (pageSet) and a record on a set note (set). */
export declare const PAGE_STORED: Record<string, string[]>;
/** Whether a change says anything of the page's size. */
export declare const namesSize: (change: unknown) => boolean;
export declare const PAGE_KEY: NodeKey;
/** The page after its note was sized another way (a width, a new outline): it follows, without an edge it has no room for. */
export declare function pageFromBox(page: PageSize, options: Record<string, any>): PageSize;
/** The options a `page` change writes. */
export declare const pageOptions: (change: PageChange | null) => string[];
