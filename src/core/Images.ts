/**
 * Images.ts - Image fill support for nodes
 *
 * Following the isolated class pattern:
 * - Constructor takes node
 * - Has set(), clear() methods
 * - Manages image fills via SVG patterns
 */

import { debugLog } from "./debugLog";
import type { Node } from "./Node";

/**
 * A picture's w x h in the units its pattern draws it in: the same proportions, the longer side 1. → [width, height]
 */
export function patternUnits(w: number, h: number): [number, number] {
  const width = Number.isFinite(w) && w > 0 ? w : 1;
  const height = Number.isFinite(h) && h > 0 ? h : 1;
  const longer = Math.max(width, height);
  return [width / longer, height / longer];
}

export class Images {
  private node: Node;
  private patternElement: any = null;
  private imageUrl: string = "";
  private origWidth: number = 0;
  private origHeight: number = 0;
  private preserveAspectRatio: boolean = true;

  constructor(node: Node) {
    this.node = node;
  }

  /**
   * Set an image fill on the node's background.
   *
   * Uses SVG pattern fills for proper scaling within the shape.
   */
  public set(
    url: string,
    width?: number,
    height?: number,
    preserveAspectRatio: boolean = true
  ): void {
    if (typeof url !== "string") return;
    this.imageUrl = url;
    this.origWidth = width || this.node.options.width || 100;
    this.origHeight = height || this.node.options.height || 60;
    // A note whose picture covers its shape (options.imageFit 'cover') crops it, never letterboxes.
    this.preserveAspectRatio = this.node.options.imageFit === "cover" ? false : preserveAspectRatio;

    // Store on node options
    this.node.options.image = url;
    this.node.options.imageOrigWidth = this.origWidth;
    this.node.options.imageOrigHeight = this.origHeight;

    this.render();
  }

  /**
   * Clear the image fill and restore the background color.
   */
  public clear(): void {
    if (this.patternElement) {
      this.patternElement.remove();
      this.patternElement = null;
    }

    this.imageUrl = "";
    this.node.options.image = undefined;

    // Restore solid fill on the visible shape, not the nested SVG wrapper.
    const shape = this.node.contentPath ?? this.node.backgroundRect;
    if (shape) {
      shape.fill(this.node.options.backgroundColor || "#f0f0f0");
    }
  }

  /** Destroy the images instance, clearing all image data */
  public destroy(): void {
    this.clear();
    (this as any).node = null;
  }

  /**
   * Update the image (e.g., after resize).
   */
  public update(): void {
    if (this.imageUrl) {
      this.render();
    }
  }

  /** Check if an image is set */
  public hasImage(): boolean {
    return !!this.imageUrl;
  }

  // ─── Private ─────────────────────────────────────────────────────

  private render(): void {
    const shape = this.node.contentPath ?? this.node.backgroundRect;
    if (!this.imageUrl || !shape) return;

    try {
      // Remove old pattern if exists
      if (this.patternElement) {
        this.patternElement.remove();
      }

      const w = this.origWidth || this.node.options.width || 100;
      const h = this.origHeight || this.node.options.height || 60;
      // The picture's box inside the pattern, in units where its longer side is 1 (patternUnits). The pattern's viewBox
      // scales it to the note, so it draws exactly as at w x h. Chrome sizes a picture in a pattern by that box,
      // before the note's or the camera's scale: at w x h a phone counted a deck's 570 x 570 picture, framed to a
      // thumbnail, as a 324,900 px² paint, larger than the page's words, and took it as the page's LCP
      // (/library/roadmap-bets, 2026-12-14). At most 1 x 1, a picture is never the largest paint.
      const [pw, ph] = patternUnits(w, h);

      // Create SVG pattern with image
      const root = this.node.svgGroup.root();
      if (!root) return;

      // Get or create defs element
      let defs = root.defs();

      // Create pattern
      this.patternElement = defs
        .pattern(pw, ph, (add: any) => {
          add
            .image(this.imageUrl)
            .size(pw, ph)
            .attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        })
        .attr("patternUnits", "objectBoundingBox")
        .attr("viewBox", `0 0 ${pw} ${ph}`)
        .attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice")
        .attr("width", "100%")
        .attr("height", "100%");

      // Apply pattern as fill
      shape.fill(this.patternElement);

      debugLog(
        "IMAGES_DEBUG: Set image fill for",
        this.node.id,
        "url:",
        this.imageUrl
      );
    } catch (error) {
      console.error("IMAGES_DEBUG: Failed to set image:", error);
    }
  }
}
