/**
 * ShapeRegistry.ts - Named shape definitions with SVG path data
 *
 * Provides a registry of named shapes that can be used as node backgrounds.
 * Each shape provides an SVG path string, default dimensions, and metadata.
 */
export interface ShapeDefinition {
    /** SVG path data string (d attribute) */
    path: string;
    /** Default width for the shape */
    defaultWidth: number;
    /** Default height for the shape */
    defaultHeight: number;
    /** Whether this shape uses rx/ry for rounded corners */
    hasRounding?: boolean;
    /** ViewBox for the path (minX minY width height) */
    viewBox: string;
    /**
     * Draw the outline at a node's own size, in its pixel space (viewBox
     * `0 0 width height`). A shape with this is redrawn at every size instead of
     * stretching `path`, so parts that must keep their size (a rounded
     * rectangle's corners) stay exact however wide or tall the node is.
     */
    pathAt?: (width: number, height: number) => string;
}
/** The corner radius of a "roundedrectangle", in pixels, at every size. */
export declare const ROUNDED_RECT_RADIUS = 10;
/**
 * A rectangle `width` x `height` with circular corners of radius `radius`
 * (clamped to half the shorter side), drawn as elliptical-arc commands whose
 * two radii are equal, so each corner is a precise quarter circle.
 */
export declare function roundedRectPath(width: number, height: number, radius?: number): string;
/**
 * The outline of `def` for a node `width` x `height`, with the viewBox to draw
 * it in. A size-aware shape (`pathAt`) is drawn in the node's pixel space;
 * any other shape returns null and is stretched from its own path as before.
 */
export declare function shapePathAt(def: ShapeDefinition | undefined, width: number, height: number): {
    path: string;
    viewBox: string;
} | null;
/** Whether `path` is the app pickers' rounded rectangle outline (see PICKER_CORNER). */
export declare function isPickerRoundedRect(path: string): boolean;
/** Get a shape definition by name */
export declare function getShape(name: string): ShapeDefinition | undefined;
/** Check if a named shape exists */
export declare function hasShape(name: string): boolean;
/** Register a custom shape */
export declare function registerShape(name: string, definition: ShapeDefinition): void;
/** Get all registered shape names */
export declare function getShapeNames(): string[];
/** Check if a shape name is a "native" shape (rect/circle/ellipse) handled by SVG.js directly */
export declare function isNativeShape(name: string): boolean;
/**
 * Resolve a shape name or vectorPath to its path data.
 *
 * Logic:
 * 1. If vectorPath is a named shape key → look up in registry
 * 2. If vectorPath starts with "M" (SVG path) → use directly
 * 3. If shape is a named shape → look up in registry
 * 4. Otherwise → return undefined (use native rect/circle/ellipse)
 */
export declare function resolveShapePath(shape?: string, vectorPath?: string): ShapeDefinition | undefined;
