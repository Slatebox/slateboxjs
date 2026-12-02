/**
 * Links.ts - Node link management (URL, currentSlate, externalSlate)
 *
 * Following the isolated class pattern.
 */
import type { NodeLinkOptions } from "./Node";
import type { Node } from "./Node";
export declare class Links {
    private node;
    private linkData;
    constructor(node: Node);
    /**
     * Set a link on this node.
     *
     * @param linkOptions - Link configuration
     * @param sendCollab - If true, broadcast via collaboration
     */
    set(linkOptions: NodeLinkOptions, sendCollab?: boolean): void;
    /**
     * Remove the link from this node.
     *
     * @param sendCollab - If true, broadcast via collaboration
     */
    unset(sendCollab?: boolean): void;
    /** Get current link data */
    get(): NodeLinkOptions | null;
    /** Check if a link is set */
    hasLink(): boolean;
    /** Get link type */
    getType(): string | undefined;
    /**
     * Follow the link. The host goes first (`events.onFollowLink`): when it returns true it has
     * followed the link itself (a slate of the same app opened in place, say) and nothing else
     * happens. Otherwise a web address opens in a new tab.
     *
     * @param event - The click, tap or key press that asked for it, when there is one.
     */
    navigate(event?: unknown): void;
    /** Destroy the links instance, unsetting any active link */
    destroy(): void;
}
