/**
 * resizeRotateLazy.ts: the canvas entry's stand-in for ResizeRotate.ts (vite.canvas.config.ts swaps it in for the
 * note's "./ResizeRotate" import). A selected note's resize and rotate handles, with the select and resize plugins
 * they draw with, are for changing a note, so they arrive as a chunk of their own: fetched once the page has painted
 * and gone idle (linePartsPrefetch.js), or the first time a note is selected sooner, and that note shows its handles
 * the moment they land. Every other build (the main entry, the unit tests) imports ResizeRotate.ts itself, so nothing
 * changes there. Keeps the homepage first load within its budget (tests/unit/canvas-first-load.test.ts).
 */
import type { Node } from "./Node";
import type { ResizeRotate as Handles, ResizeRotateOptions } from "./ResizeRotate";
// @ts-ignore: plain JS vendor module
import { schedulePrefetch } from "../vendor/svg-connectable/utils/linePartsPrefetch.js";

export type { ResizeRotateOptions };

type HandlesModule = typeof import("./ResizeRotate");
let handles: HandlesModule | null = null;
let loading: Promise<HandlesModule> | null = null;
let prefetching = false;

/** Fetch the handles (once; again after a failed try). Resolves with the module. */
export function loadResizeRotate(): Promise<HandlesModule> {
  loading ??= import("./ResizeRotate").then(
    (m) => (handles = m),
    (error) => {
      loading = null;
      console.warn("[slatebox] a note's resize and rotate handles could not load", error);
      throw error;
    },
  );
  return loading;
}

export class ResizeRotate {
  private node: Node | null;
  private options: ResizeRotateOptions;
  private real: Handles | null = null;
  /** What enable() and disable() last asked for while the handles were on their way. */
  private wanted = false;

  constructor(node: Node, options: ResizeRotateOptions = {}) {
    this.node = node;
    this.options = { ...options };
    if (handles) this.real = new handles.ResizeRotate(node, options);
    else if (!prefetching) {
      prefetching = true;
      schedulePrefetch(globalThis, () => void loadResizeRotate().catch(() => {}));
    }
  }

  /** The real handles, made on first use once their code is here (null before, and once destroyed). */
  private here(): Handles | null {
    if (!this.real && handles && this.node) this.real = new handles.ResizeRotate(this.node, this.options);
    return this.real;
  }

  /** Run fn on the handles now, or once they land (unless the note is gone by then). */
  private whenHere(fn: (real: Handles) => void): void {
    const real = this.here();
    if (real) return fn(real);
    loadResizeRotate().then(() => {
      const landed = this.here();
      if (landed) fn(landed);
    }, () => {});
  }

  public enable(): void {
    if (this.here()) return this.real!.enable();
    this.wanted = true;
    this.whenHere((real) => {
      if (this.wanted) real.enable();
    });
  }

  public disable(): void {
    if (this.here()) return this.real!.disable();
    this.wanted = false;
  }

  /** Until the handles land: whether they were asked for (a later disable() then takes the ask back). */
  public isEnabled(): boolean {
    return this.here()?.isEnabled() ?? this.wanted;
  }

  /** No knob is drawn before the handles land: the caller does what it does without one. */
  public focusKnob(): boolean {
    return this.here()?.focusKnob() ?? false;
  }

  public rotateTo(angle: number): void {
    this.whenHere((real) => real.rotateTo(angle));
  }

  public syncOverlay(): void {
    this.here()?.syncOverlay();
  }

  public updateOptions(options: Partial<ResizeRotateOptions>): void {
    this.options = { ...this.options, ...options };
    this.here()?.updateOptions(options);
  }

  public refresh(): void {
    this.here()?.refresh();
  }

  public destroy(): void {
    this.wanted = false;
    this.real?.destroy();
    this.real = null;
    this.node = null;
  }
}
