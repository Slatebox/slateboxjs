/**
 * Filters.ts - SVG filter effects for nodes
 *
 * SVG.js filter equivalents for v1 Raphael effects:
 * - dropShadow, blur, outline
 * - Apply to vect (shape) and text separately
 */

export interface FilterDef {
  name: string;
  /** Which element types this effect can target (v1 parity: ['text','vect']). */
  types?: string[];
  apply: (element: any) => void;
  remove: (element: any) => void;
}

import { debugLog } from "./debugLog";
import type { Node } from "./Node";
import { whiteOrBlack } from "../utils";
import { applyAnimation, removeAnimations } from "./Animations";
import { effectFilterId, paintShapeFilter } from "./Paint";

/** A note whose paint (an elevation or a glow) draws its shape's filter: that wins over its effect. */
const paintOwnsShape = (node: any) => Boolean(node?.options?.glow || (node?.options?.elevation && node.options.elevation !== "e0"));

// ─── Built-in filter definitions ─────────────────────────────────────

const filterDefs: Map<string, FilterDef> = new Map();

/** Take a filter off an element. */
const clearFilter = (element: any) => {
  try {
    element.attr("filter", null);
  } catch {}
};
/** An effect that is one CSS filter function on the element's filter attribute. */
const cssFilter = (name: string, value: string): FilterDef => ({
  name,
  types: ["text", "vect", "image", "line"],
  apply: (element: any) => {
    try {
      element.attr("filter", value);
    } catch {
      // SVG filter fallback if CSS filter not supported
    }
  },
  remove: clearFilter,
});

/**
 * An effect drawn by a real SVG <filter> in the canvas <defs> (so it survives export and design tools read it):
 * Paint.ts effectFilterId writes it, one per slate, named in the slate's scope (sb-drop-shadow-<scope>, defsScope.ts).
 * The CSS filter it replaced is the fallback when the element has no canvas, and in slateboxjs/canvas until the paint
 * part is here (paintLazy.ts swaps the filter in then; the look is the same).
 */
const filterEffect = (name: string, types: string[], fallback: string | null): FilterDef => ({
  name,
  types,
  apply: (element: any) => {
    try {
      element.attr("filter", fallback);
      const id = effectFilterId(element, name);
      if (id) element.attr("filter", `url(#${id})`);
    } catch {}
  },
  remove: clearFilter,
});

const ALL_TYPES = ["text", "vect", "image", "line"];
filterDefs.set("dropShadow", filterEffect("dropShadow", ALL_TYPES, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
filterDefs.set("blur", cssFilter("blur", "blur(2px)"));

filterDefs.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (element: any) => {
    try {
      // Save original stroke before changing
      const origStroke = element.attr("stroke");
      const origStrokeWidth = element.attr("stroke-width");
      element.data("original-stroke", origStroke || "#333");
      element.data("original-stroke-width", origStrokeWidth || 2);
      // Outline color contrasts the element's fill so it reads as a clean halo
      // (dark text → white outline, light text → black). Was a hardcoded #ff0000
      // red placeholder that looked wrong on virtually any text/shape.
      const fill = element.attr("fill");
      const outlineColor =
        typeof fill === "string" && /^#[0-9a-fA-F]{3,6}$/.test(fill)
          ? whiteOrBlack(fill)
          : "#ffffff";
      element.stroke({ color: outlineColor, width: 3 });
      // On TEXT the stroke is painted OVER the fill by default, so a 3px stroke
      // bleeds across the thin glyph strokes and turns the letters into an
      // illegible blob. Paint the stroke BEHIND the fill (paint-order: stroke) so
      // the outline reads as a clean halo. Shapes (rect/path) keep the default so
      // their border stays a full 3px.
      if (element.type === "text") {
        element.attr("paint-order", "stroke");
      }
    } catch {}
  },
  remove: (element: any) => {
    try {
      // Restore original stroke
      element.stroke({
        color: element.data("original-stroke") || "#333",
        width: element.data("original-stroke-width") || 2,
      });
      element.attr("paint-order", null);
    } catch {}
  },
});

// v1 parity: "post-it note" is a soft drop shadow (v1 built it from
// feGaussianBlur + feOffset + feMerge); a real <filter> draws it the same way.
filterDefs.set("postItNote", filterEffect("postItNote", ALL_TYPES, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));

// v1 parity: "pencil" is a hand-drawn/sketch look — feTurbulence +
// feDisplacementMap jitter the edges. CSS can't express this, so it is a reusable SVG <filter> in the canvas <defs>
// (Paint.ts effectFilterId), referenced by url. Notes and lines share it: Connector's pencil line effect applies it
// through a note's Filters (applyTo).
filterDefs.set("pencil", filterEffect("pencil", ["text", "vect", "image"], null));

// ─── Filters class (isolated class pattern) ─────────────────────────

export class Filters {
  private node: Node;
  private activeFilters: Set<string> = new Set();
  private hidden: boolean = false;

  constructor(node: Node) {
    this.node = node;
  }

  /**
   * Apply a named filter to the node.
   *
   * @param filterName - Name of the filter (e.g., "dropShadow", "blur")
   * @param target - "vect" for shape, "text" for text, or both
   */
  public apply(
    filterName: string,
    target: "vect" | "text" | "both" = "both"
  ): void {
    const def = filterDefs.get(filterName);
    if (!def) {
      console.warn("FILTERS_DEBUG: Unknown filter:", filterName);
      return;
    }

    if (target === "vect" || target === "both") {
      if (this.node.backgroundRect) {
        def.apply(this.node.backgroundRect);
        // The note's elevation or glow keeps the shape: the effect is stored and comes back when it goes.
        if (paintOwnsShape(this.node)) paintShapeFilter(this.node);
      }
    }

    if (target === "text" || target === "both") {
      if (this.node.textElement) {
        def.apply(this.node.textElement);
      }
    }

    this.activeFilters.add(filterName);

    // Store in node options
    if (!this.node.options.filters) {
      this.node.options.filters = {};
    }
    if (target === "vect" || target === "both") {
      this.node.options.filters.vect = filterName;
    }
    if (target === "text" || target === "both") {
      this.node.options.filters.text = filterName;
    }

    debugLog(
      "FILTERS_DEBUG: Applied",
      filterName,
      "to",
      this.node.id,
      "target:",
      target
    );
  }

  /**
   * Remove a specific filter from the node.
   */
  public remove(filterName: string): void {
    const def = filterDefs.get(filterName);
    if (!def) return;

    if (this.node.backgroundRect) {
      def.remove(this.node.backgroundRect);
      // Taking the effect off never takes the note's elevation or glow with it.
      if (paintOwnsShape(this.node)) paintShapeFilter(this.node);
    }
    if (this.node.textElement) {
      def.remove(this.node.textElement);
    }

    this.activeFilters.delete(filterName);
  }

  /**
   * Remove all filters from the node.
   */
  public removeAll(): void {
    for (const name of this.activeFilters) {
      this.remove(name);
    }
    this.activeFilters.clear();
  }

  /** Apply one exclusive animation to a node element. */
  public applyAnimation(
    animationName: string,
    target: "vect" | "text"
  ): boolean {
    const element = target === "text" ? this.node.textElement : this.node.backgroundRect;
    if (!applyAnimation(element, animationName)) return false;
    if (!this.node.options.animations) this.node.options.animations = {};
    this.node.options.animations[target] = animationName;
    return true;
  }

  /** Clear the animation from a node element without affecting filter effects. */
  public removeAnimation(target: "vect" | "text"): void {
    const element = target === "text" ? this.node.textElement : this.node.backgroundRect;
    removeAnimations(element);
    if (this.node.options.animations) this.node.options.animations[target] = undefined;
  }

  /**
   * Toggle filter visibility (hide/show without removing).
   */
  public toggleVisibility(hide: boolean): void {
    this.hidden = hide;
    if (hide) {
      // Temporarily remove all filter effects
      for (const name of this.activeFilters) {
        const def = filterDefs.get(name);
        if (def) {
          if (this.node.backgroundRect) def.remove(this.node.backgroundRect);
          if (this.node.textElement) def.remove(this.node.textElement);
        }
      }
    } else {
      // Re-apply all active filters
      for (const name of this.activeFilters) {
        const def = filterDefs.get(name);
        if (def) {
          if (this.node.backgroundRect) def.apply(this.node.backgroundRect);
          if (this.node.textElement) def.apply(this.node.textElement);
        }
      }
    }
    // The note's elevation or glow keeps the shape either way.
    if (this.node.backgroundRect && paintOwnsShape(this.node)) paintShapeFilter(this.node);
  }

  /** Get list of active filter names */
  public getActive(): string[] {
    return Array.from(this.activeFilters);
  }

  /** Check if a specific filter is active */
  public isActive(filterName: string): boolean {
    return this.activeFilters.has(filterName);
  }

  /** Put a registered effect on any element of this note's canvas (Connector's pencil line effect). */
  public applyTo(filterName: string, element: any): void {
    filterDefs.get(filterName)?.apply(element);
  }

  /** Destroy the filters instance, removing all active filters */
  public destroy(): void {
    this.removeAll();
    this.activeFilters.clear();
    this.hidden = false;
    (this as any).node = null;
  }
}

// ─── Registry API ────────────────────────────────────────────────────

/** Register a custom filter definition */
export function registerFilter(def: FilterDef): void {
  filterDefs.set(def.name, def);
}

/** Get all available filter names */
export function getFilterNames(): string[] {
  return Array.from(filterDefs.keys());
}

/**
 * v1-parity shape for `slate.filters.availableFilters`: an object keyed by
 * filter name, each carrying its `types` array (which element kinds it targets).
 * The app iterates Object.keys(...) and reads `[name].types`.
 */
export function getAvailableFilters(): Record<string, { types: string[] }> {
  const out: Record<string, { types: string[] }> = {};
  for (const [name, def] of filterDefs) {
    out[name] = { types: def.types || ["text", "vect"] };
  }
  return out;
}
