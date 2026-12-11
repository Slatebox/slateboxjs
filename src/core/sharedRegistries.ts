/**
 * The registries a page or a process keeps once, however many copies of slateboxjs it loads.
 *
 * A bundler that takes one entry as ES modules and another as CommonJS (or two installs of the package side by side)
 * gives each copy its own module state. A board's rules registered by one copy (slateboxjs/workshops/rules) would then
 * be missing from the other ("the rules have not loaded"), and a shape registered on one would not draw on the other.
 * So the workshop rules, the rulebook and the named shapes live on globalThis, under one key per major version.
 */
const KEY = Symbol.for('slateboxjs.workshops.registry@4')

export interface SharedRegistries {
  /** The business boards' rules, by kind (workshops/kinds.ts). */
  rules: Map<string, unknown>
  /** The rulebook's hooks (workshops/behaviour.ts), once loaded. */
  rulebook: unknown | null
  /** The named shapes (core/ShapeRegistry.ts). */
  shapes: Map<string, unknown>
}

/** The one store: made by the first copy that loads, found by every later one. */
export const sharedRegistries: SharedRegistries =
  ((globalThis as any)[KEY] ??= { rules: new Map(), rulebook: null, shapes: new Map() })
/** The named shapes, on their own (vite.canvas.config.ts gives the canvas entry a map of its own instead). */
export const sharedShapes = sharedRegistries.shapes
