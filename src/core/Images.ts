/**
 * Images.ts - Image fill support for nodes
 *
 * Following the isolated class pattern:
 * - Constructor takes node
 * - Has set(), clear() methods
 * - Manages image fills via SVG patterns
 */

import type { Node } from "./Node";
import { refreshNotePaint } from "./Paint";

/** The longer side of a pattern's box. Not 1: Chrome rounds an SVG picture's size there to whole units, and 1 x 0.4 is nothing. */
export const PICTURE_UNITS = 64;

/**
 * A box's w x h in the units a picture's pattern draws in: the same proportions, the longer side 64. → [width, height]
 */
export function patternUnits(...size: [number, number]): [number, number] {
  const [w, h] = size.map((n) => (n > 0 && n < Infinity ? n : 1));
  const longer = Math.max(w, h);
  return [(w / longer) * PICTURE_UNITS, (h / longer) * PICTURE_UNITS];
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
    const o = this.node.options;
    this.imageUrl = o.image = url;
    this.origWidth = o.imageOrigWidth = width || o.width || 100;
    this.origHeight = o.imageOrigHeight = height || o.height || 60;
    // A note whose picture covers its shape (options.imageFit 'cover') crops it, never letterboxes.
    this.preserveAspectRatio = o.imageFit !== "cover" && preserveAspectRatio;

    this.render();
  }

  /**
   * Clear the image fill and restore the background color.
   */
  public clear(): void {
    this.patternElement?.remove();
    this.patternElement = null;

    this.imageUrl = "";
    this.node.options.image = undefined;

    // Restore the note's own fill (a gradient too) on the visible shape, not the nested SVG wrapper.
    const shape = this.node.contentPath ?? this.node.backgroundRect;
    if (!shape) return;
    (this.node as any).applyShapeFill(shape, this.node.options.backgroundColor || "#f0f0f0");
    // Words that stood on the picture stand on the gradient now, and stay readable there.
    refreshNotePaint(this.node);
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
    this.render();
  }

  /**
   * Lays the picture out in its pattern: when it is drawn, and on every frame of a resize (a few attributes). The pattern's
   * box has the note's proportions as shown, longer side 64, and the picture lies over all of it (cover) or whole inside
   * it, centered, at its own proportions. Worked out here and not left to the picture's preserveAspectRatio: Chrome fits an
   * SVG picture inside so small a box and does not crop it.
   */
  public fit(): void {
    if (!this.patternElement) return;
    const o = this.node.options;
    // A circle is drawn round inside its note (Node.createBackground), so its picture's box is square.
    const round = String(o.vectorPath || o.shape).toLowerCase() === "circle";
    const box = round ? patternUnits(1, 1) : patternUnits(o.width || 100, o.height || 60);
    const [w, h] = patternUnits(this.origWidth, this.origHeight);
    const scale = (this.preserveAspectRatio ? Math.min : Math.max)(box[0] / w, box[1] / h);
    const width = w * scale;
    const height = h * scale;
    this.patternElement
      .attr("viewBox", [0, 0, ...box].join(" "))
      .findOne("image")
      ?.attr({ x: (box[0] - width) / 2, y: (box[1] - height) / 2, width, height });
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
      const defs = this.node.svgGroup.root()?.defs();
      if (!defs) return;
      this.patternElement?.remove();

      // The pattern's box has the note's proportions as shown, longer side 64 (fit), and the picture covers it or fits in
      // it. A note's outline is drawn in the shape's own units (a rectangle is 100 x 60) and stretched to the note: fitted
      // to the outline instead, a square icon on a square note was cut to 100 x 60 and then stretched (2026-12-21). The box
      // is stretched onto the outline ("none"), which the outline's own stretch undoes.
      // Chrome sizes a picture in a pattern by that box, before the note's or the camera's scale: at its natural size a
      // phone counted a deck's 570 x 570 picture, framed to a thumbnail, as a 324,900 px² paint, larger than the page's
      // words, and took it as the page's LCP (/library/roadmap-bets, 2026-12-14). In units this small, it is never that.
      this.patternElement = defs
        .pattern(1, 1, (add: any) => {
          add.image(this.imageUrl).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        })
        .attr({ patternUnits: "objectBoundingBox", preserveAspectRatio: "none", width: "100%", height: "100%" });
      this.fit();
      shape.fill(this.patternElement);
    } catch (error) {
      console.warn("NODE_DEBUG: not drawn:", error);
    }
  }
}
