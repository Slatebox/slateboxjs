/**
 * Links.ts - Node link management (URL, currentSlate, externalSlate)
 *
 * Following the isolated class pattern.
 */

import { debugLog } from "./debugLog";
import type { NodeLinkOptions } from "./Node";
import type { Node } from "./Node";

const OPENS = new Set(["http:", "https:", "mailto:", "tel:"]);

/** The address a link opens (one without a scheme is read from this page's, as window.open reads it), or null. */
function webAddress(data: string): string | null {
  try {
    const url = new URL(data.trim(), window.location?.href || undefined);
    return OPENS.has(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export class Links {
  private node: Node;
  private linkData: NodeLinkOptions | null = null;

  constructor(node: Node) {
    this.node = node;

    // Initialize from options if present
    if (node.options.link?.show) {
      this.linkData = { ...node.options.link };
    }
  }

  /**
   * Set a link on this node.
   *
   * @param linkOptions - Link configuration
   * @param sendCollab - If true, broadcast via collaboration
   */
  public set(linkOptions: NodeLinkOptions, sendCollab: boolean = true): void {
    this.linkData = {
      show: true,
      ...linkOptions,
    };

    // Update node options
    this.node.options.link = { ...this.linkData };

    // Refresh the on-node link badge (Miro-style indicator).
    this.node.updateLinkIndicator?.();

    debugLog("LINKS_DEBUG: Set link on", this.node.id, this.linkData);

    // Broadcast via collab if needed
    if (sendCollab && this.node.slate?.collab?.isCollabConnected()) {
      this.node.slate.collab.send({
        type: "onNodeLinkAdded",
        data: {
          id: this.node.id,
          link: this.linkData,
        },
      });
    }
  }

  /**
   * Remove the link from this node.
   *
   * @param sendCollab - If true, broadcast via collaboration
   */
  public unset(sendCollab: boolean = true): void {
    this.linkData = null;
    this.node.options.link = undefined;

    // Remove the on-node link badge.
    this.node.updateLinkIndicator?.();

    debugLog("LINKS_DEBUG: Removed link from", this.node.id);

    // Broadcast via collab if needed
    if (sendCollab && this.node.slate?.collab?.isCollabConnected()) {
      this.node.slate.collab.send({
        type: "onNodeLinkRemoved",
        data: { id: this.node.id },
      });
    }
  }

  /** Get current link data */
  public get(): NodeLinkOptions | null {
    return this.linkData;
  }

  /** Check if a link is set */
  public hasLink(): boolean {
    return this.linkData?.show === true;
  }

  /** Get link type */
  public getType(): string | undefined {
    return this.linkData?.type;
  }

  /**
   * Follow the link. The host goes first (`events.onFollowLink`): when it returns true it has
   * followed the link itself (a slate of the same app opened in place, say) and nothing else
   * happens. Otherwise a web address opens in a new tab.
   *
   * @param event - The click, tap or key press that asked for it, when there is one.
   */
  public navigate(event?: unknown): void {
    if (!this.linkData) return;
    const follow = (this.node.slate as any)?.options?.events?.onFollowLink;
    if (typeof follow === "function") {
      try {
        if (follow({ ...this.linkData }, event, this.node) === true) return;
      } catch (e) {
        console.warn("LINKS: the host could not follow the link", e);
      }
    }

    switch (this.linkData.type) {
      case "url":
        if (this.linkData.data && typeof window !== "undefined") {
          // Only an address that opens a page, a mail or a call (never javascript: or data:), and that page gets no
          // hold on this one.
          const address = webAddress(this.linkData.data);
          if (address) window.open(address, "_blank", "noopener");
        }
        break;
      case "currentSlate":
      case "externalSlate":
        // Delegate to app via events
        debugLog(
          "LINKS_DEBUG: Navigate to slate",
          this.linkData.data
        );
        break;
    }
  }

  /** Destroy the links instance, unsetting any active link */
  public destroy(): void {
    if (this.linkData) {
      this.unset(false);
    }
    this.linkData = null;
    (this as any).node = null;
  }
}
