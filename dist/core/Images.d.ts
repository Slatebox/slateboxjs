/**
 * Images.ts - Image fill support for nodes
 *
 * Following the isolated class pattern:
 * - Constructor takes node
 * - Has set(), clear() methods
 * - Manages image fills via SVG patterns
 */
import type { Node } from "./Node";
/** The longer side of a pattern's box. Not 1: Chrome rounds an SVG picture's size there to whole units, and 1 x 0.4 is nothing. */
export declare const PICTURE_UNITS = 64;
/**
 * A box's w x h in the units a picture's pattern draws in: the same proportions, the longer side 64. → [width, height]
 */
export declare function patternUnits(...size: [number, number]): [number, number];
export declare class Images {
    private node;
    private patternElement;
    private imageUrl;
    private origWidth;
    private origHeight;
    private preserveAspectRatio;
    constructor(node: Node);
    /**
     * Set an image fill on the node's background.
     *
     * Uses SVG pattern fills for proper scaling within the shape.
     */
    set(url: string, width?: number, height?: number, preserveAspectRatio?: boolean): void;
    /**
     * Clear the image fill and restore the background color.
     */
    clear(): void;
    /** Destroy the images instance, clearing all image data */
    destroy(): void;
    /**
     * Update the image (e.g., after resize).
     */
    update(): void;
    /**
     * Lays the picture out in its pattern: when it is drawn, and on every frame of a resize (a few attributes). The pattern's
     * box has the note's proportions as shown, longer side 64, and the picture lies over all of it (cover) or whole inside
     * it, centered, at its own proportions. Worked out here and not left to the picture's preserveAspectRatio: Chrome fits an
     * SVG picture inside so small a box and does not crop it.
     */
    fit(): void;
    /** Check if an image is set */
    hasImage(): boolean;
    private render;
}
