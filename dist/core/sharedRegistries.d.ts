export interface SharedRegistries {
    /** The business boards' rules, by kind (workshops/kinds.ts). */
    rules: Map<string, unknown>;
    /** The rulebook's hooks (workshops/behaviour.ts), once loaded. */
    rulebook: unknown | null;
    /** The named shapes (core/ShapeRegistry.ts). */
    shapes: Map<string, unknown>;
}
/** The one store: made by the first copy that loads, found by every later one. */
export declare const sharedRegistries: SharedRegistries;
/** The named shapes, on their own (vite.canvas.config.ts gives the canvas entry a map of its own instead). */
export declare const sharedShapes: Map<string, unknown>;
