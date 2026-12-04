/**
 * zoomSliderLazy.ts: the canvas entry's stand-in for ZoomSlider.ts (vite.canvas.config.ts swaps it in for the slate's
 * "./ZoomSlider" import). A page that only draws slates does not wait on the zoom control: it is fetched as the slate
 * starts and drawn when it lands, with whatever show() or hide() asked for meanwhile. Every other build (the main
 * entry, the unit tests) imports ZoomSlider.ts itself. Keeps the homepage first load within its budget
 * (tests/unit/canvas-first-load.test.ts).
 */
import type { ZoomSlider as Control, ZoomSliderOptions } from "./ZoomSlider";

export class ZoomSlider {
  private control: Control | null = null;
  private gone = false;
  private shown: boolean | null = null;

  constructor(slate: any, options: ZoomSliderOptions = {}) {
    import("./ZoomSlider").then(({ ZoomSlider: Real }) => {
      if (this.gone) return;
      this.control = new Real(slate, options);
      if (this.shown !== null) this.shown ? this.control.show() : this.control.hide();
    }).catch((error) => console.warn("SLATE: the zoom control could not load", error));
  }

  public show(): void {
    if (this.control) this.control.show();
    else this.shown = true;
  }

  public hide(): void {
    if (this.control) this.control.hide();
    else this.shown = false;
  }

  public update(): void {
    this.control?.update();
  }

  public destroy(): void {
    this.gone = true;
    this.control?.destroy();
    this.control = null;
  }
}
