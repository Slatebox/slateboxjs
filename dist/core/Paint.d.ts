/**
 * Paint.ts (owner: engine builder X): note gradients, elevation and glow filters, background
 * grain and glows, drawn as real SVG <linearGradient>/<radialGradient>/<filter> defs so they
 * survive export. See docs/infographics-engine-contract.md.
 *
 * Every def lives in the canvas's own <defs>, so exportSVG's clone carries them:
 * - sb-g-<scope>-<noteId>: a note's gradient (objectBoundingBox units).
 * - sb-elev-<scope>-<noteId>: a note's elevation, two shadow layers from ELEVATION_LAYERS.
 * - sb-glow-<scope>-<noteId>: a note's glow, with its elevation layers under it when it has both (one filter).
 * - sb-bg-glow-<scope>-<i>: the slate background's glows, radial gradients in a backdrop group behind the notes.
 * <scope> is the slate's own (defsScope.ts), so two slates on one page never share a def; a canvas without one
 * (a bare svg.js canvas) writes the names without it.
 *
 * Shadow and glow filters are written in the note's bounding-box units (primitiveUnits
 * objectBoundingBox): a path shape is a nested <svg> whose viewBox stretches its inside, and
 * browsers disagree on whether its filter runs inside that stretch or outside it. As shares of the
 * box, a shadow measures the same canvas units either way, which is why each note has its own
 * filter (rewritten when the note is resized) rather than one per level.
 *
 * Filters are written with feGaussianBlur, feOffset, feFlood, feComposite and feMerge (each
 * shadow layer is the same picture as an feDropShadow) so the source is drawn once and design
 * tools that do not know feDropShadow still read them.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { type BackgroundGlow, type Elevation, type NoteGradient, type NoteGlow } from "../operations/infographic";
import type { ContainerBackground } from "./containerBackground";
/** A note id as it may sit in an element id and a url(#...) reference. */
export declare function safeId(id: unknown): string;
export declare const gradientIdOf: (noteId: unknown, scope?: string) => string;
export declare const glowIdOf: (noteId: unknown, scope?: string) => string;
export declare const elevationIdOf: (noteId: unknown, scope?: string) => string;
/** Write a note gradient as a <linearGradient> or <radialGradient> with this id into defs. */
export declare function writeGradient(defs: Element, id: string, gradient: NoteGradient): Element;
/**
 * Paint a note's gradient fill. Returns false (and paints nothing) when the note has no
 * gradient or its canvas has no defs; the caller then paints the plain color.
 */
export declare function paintGradientFill(node: any, el?: any): boolean;
type Size = {
    width: number;
    height: number;
};
/** A note's elevation filter: the level's two shadow layers in the shadow color, for a box of this size. */
export declare function writeElevationFilter(defs: Element, id: string, level: Elevation, shadowColor: string | null | undefined, size: Size): string | null;
/** A note's glow filter (with its elevation layers under the glow when it has both). */
export declare function writeGlowFilter(defs: Element, id: string, glow: NoteGlow, level: Elevation | null | undefined, shadowColor: string | null | undefined, size: Size): string;
/** True when a filter attribute value is one of the paint filters (elevation or glow). */
export declare const isPaintFilter: (value: unknown) => boolean;
/** The paint filter a note's shape wears now (written for its size), or null when its paint asks for none. */
export declare function paintFilterOf(node: any): string | null;
/**
 * Put the right filter on a note's shape: its elevation or glow when it has one (paint wins over
 * the note's effect on the shape), else its effect (dropShadow, postItNote, ...), else none.
 */
export declare function paintShapeFilter(node: any): void;
/**
 * An effect's <filter> on the canvas an element is drawn on, written into its <defs> the first time: one per slate,
 * named in its scope (sb-drop-shadow-<scope>, sb-postit-drop-shadow-<scope>, sb-pencil-filter-<scope>). A shadow is
 * the CSS drop-shadow(dx dy blur color) it replaced (the CSS blur radius is twice the SVG standard deviation), and its
 * id keeps "drop-shadow", so `[filter*="drop-shadow"]` (slateboxjs.css's moving rule, PanZoom's shadow count) finds
 * it. The pencil jitters the edges with feTurbulence and feDisplacementMap. null off a canvas, or for another effect.
 */
export declare function effectFilterId(element: any, effect: string): string | null;
/**
 * Keep a note's text readable on its gradient: an automatic text color (black, white or none)
 * that reads poorly on the gradient's mean color flips to black or white, as setColors does on
 * a plain fill.
 */
export declare function keepTextReadable(node: any): void;
/** The color text contrast reads on a note: its gradient's mean color, else its plain fill. */
export declare function contrastColorOf(options: Record<string, any>): string | undefined;
/** Repaint a note's gradient (or plain fill) and its shape filter from its options. */
export declare function refreshNotePaint(node: any): void;
/** A note left the canvas: its own defs go with it. */
export declare function removeNotePaint(node: any): void;
/** A note's shadow and glow are measured in its box: a new size rewrites them. */
export declare function resizeNotePaint(node: any): void;
/** Invoker.onNodePaintChanged: store the paint options on the note and redraw. */
export declare function applyPaintPackage(slate: Slate, pkg: SlatePackage): void;
export declare const BACKDROP_ATTR = "data-sb-backdrop";
/** The radial glows laid on the slate background, drawn in a group behind every note. */
export declare function paintBackdrop(canvas: any, glows: BackgroundGlow[] | undefined | null): void;
/**
 * A slate background's layers with its paper grain laid over them (backgroundGrain.ts). `reapply` is for the canvas
 * entry's stand-in (paintLazy.ts), which paints the background again once this code is here; here it is never needed.
 */
export declare function withBackgroundGrain(base: ContainerBackground, grain: unknown, _reapply?: () => void): ContainerBackground;
export {};
