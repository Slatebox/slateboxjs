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

/** The longer side of a pattern's box. Not 1: Chrome rounds an SVG picture's size there to whole units, and 1 x 0.4 is nothing. */
export const PICTURE_UNITS = 64;

/**
 * A box's w x h in the units a picture's pattern draws in: the same proportions, the longer side 64. → [width, height]
 */
export function patternUnits(w: number, h: number): [number, number] {
  const width = Number.isFinite(w) && w > 0 ? w : 1;
  const height = Number.isFinite(h) && h > 0 ? h : 1;
  const longer = Math.max(width, height);
  return [(width / longer) * PICTURE_UNITS, (height / longer) * PICTURE_UNITS];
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

  /** The note was resized: the picture keeps its own proportions in the note's new ones (a few attributes, every frame). */
  public fit(): void {
    if (!this.patternElement) return;
    const { box: [pw, ph], x, y, width, height } = this.place();
    this.patternElement.attr("viewBox", `0 0 ${pw} ${ph}`);
    this.patternElement.findOne("image")?.attr({ x, y, width, height });
  }

  /** Check if an image is set */
  public hasImage(): boolean {
    return !!this.imageUrl;
  }

  // ─── Private ─────────────────────────────────────────────────────

  /**
   * The pattern's box (the note's proportions as shown, longer side 64) and where the picture lies in it: over all of it
   * (cover) or whole inside it, centered, at its own proportions. Worked out here and not left to the picture's
   * preserveAspectRatio: Chrome fits an SVG picture inside so small a box and does not crop it.
   */
  private place(): { box: [number, number]; x: number; y: number; width: number; height: number } {
    const { shape, vectorPath, width: across = 100, height: down = 60 } = this.node.options;
    // A circle is drawn round inside its note (Node.createBackground), so its picture's box is square.
    const round = String(vectorPath || shape).toLowerCase() === "circle";
    const box = round ? patternUnits(1, 1) : patternUnits(across, down);
    const [w, h] = patternUnits(this.origWidth, this.origHeight);
    const scale = (this.preserveAspectRatio ? Math.min : Math.max)(box[0] / w, box[1] / h);
    const width = w * scale;
    const height = h * scale;
    return { box, x: (box[0] - width) / 2, y: (box[1] - height) / 2, width, height };
  }

  private render(): void {
    const shape = this.node.contentPath ?? this.node.backgroundRect;
    if (!this.imageUrl || !shape) return;

    try {
      // Remove old pattern if exists
      if (this.patternElement) {
        this.patternElement.remove();
      }

      // The pattern's box has the note's proportions as shown, longer side 64 (patternUnits), and the picture covers it or
      // fits in it. A note's outline is drawn in the shape's own units (a rectangle is 100 x 60) and stretched to the
      // note: fitted to the outline instead, a square icon on a square note was cut to 100 x 60 and then stretched
      // (2026-12-21). The box is stretched onto the outline ("none"), which the outline's own stretch undoes.
      // Chrome sizes a picture in a pattern by that box, before the note's or the camera's scale: at its natural size a
      // phone counted a deck's 570 x 570 picture, framed to a thumbnail, as a 324,900 px² paint, larger than the page's
      // words, and took it as the page's LCP (/library/roadmap-bets, 2026-12-14). In units this small, it is never that.
      const { box: [pw, ph], x, y, width, height } = this.place();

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
            .attr({ x, y, width, height })
            .attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        })
        .attr("patternUnits", "objectBoundingBox")
        .attr("viewBox", `0 0 ${pw} ${ph}`)
        .attr("preserveAspectRatio", "none")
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
