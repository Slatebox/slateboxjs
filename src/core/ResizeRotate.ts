import "@svgdotjs/svg.select.js";
import "@svgdotjs/svg.resize.js";
import type { Node } from "./Node";
import { isSecondaryPress } from "./secondaryPress";
import {
  ROTATE_CURSOR,
  SHIFT_STEP,
  clientPoint,
  createRotateKnob,
  mayTurn,
  normalizeAngle,
  plugsAway,
  plugsBack,
  pointerAngle,
  sayAngle,
  snapAngle,
  updateRotateKnob,
  withTurning,
} from "./RotateKnob";
import type { Turn } from "./turning";

const isTouch = (e: any): boolean => typeof e?.type === "string" && e.type.startsWith("touch");

/**
 * Compute the L-bracket polyline points for one svg.select.js resize handle.
 * Mirrors svg.select.js' default updateHandle, but guards the divide-by-distance
 * (adjacent handle points can transiently coincide → r/c = 0 → NaN) and returns
 * `null` when any input/result is non-finite so the caller skips the plot. This
 * is what kept multi-select (Cmd+A/Cmd+D) from flooding the console with
 * "<polyline> points: Expected number, NaN" errors.
 */
export function computeSelectHandlePlot(
  point: [number, number],
  prev: [number, number],
  next: [number, number]
): Array<[number, number]> | null {
  const a = point;
  const l = [a[0] - prev[0], a[1] - prev[1]];
  const h = [a[0] - next[0], a[1] - next[1]];
  const r = Math.sqrt(l[0] * l[0] + l[1] * l[1]) || 1;
  const c = Math.sqrt(h[0] * h[0] + h[1] * h[1]) || 1;
  const d = [l[0] / r, l[1] / r];
  const u = [h[0] / c, h[1] / c];
  const p: [number, number] = [a[0] - 10 * d[0], a[1] - 10 * d[1]];
  const H: [number, number] = [a[0] - 10 * u[0], a[1] - 10 * u[1]];
  const plot: Array<[number, number]> = [p, a, H];
  const finite = plot.every(
    (pt) => Number.isFinite(pt[0]) && Number.isFinite(pt[1])
  );
  return finite ? plot : null;
}

export interface ResizeRotateOptions {
  resizeEnabled?: boolean;
  rotateEnabled?: boolean;
  preserveAspectRatio?: boolean;
  aroundCenter?: boolean;
  grid?: number;
  degree?: number;
  onResize?: (event: any) => void;
  onRotate?: (event: any) => void;
}

export class ResizeRotate {
  private node: Node;
  private target: any;
  private options: ResizeRotateOptions;
  private isActive: boolean = false;
  private _interacting = false;
  private _didRotate = false;
  private _didResize = false;
  private _endTimer?: ReturnType<typeof setTimeout>;
  private _start?: {
    x: number;
    y: number;
    width: number;
    height: number;
    angle: number;
    localX: number;
    localY: number;
  };
  // Absolute rotate gesture: the note's world centre and where the pointer grabbed.
  private _rot?: {
    angle: number;
    centre: { x: number; y: number };
    grab: { x: number; y: number };
    /** The same grab on the screen, and when. */
    at: { x: number; y: number };
    t: number;
  };
  // What the turn shows (turning.ts): from the press on, or once its code lands.
  private _turn?: Turn;
  private _lastFrame?: any;
  // The press is on the knob; let go without a turn, it is a click there.
  private _onKnob = false;
  // What the release waits to do.
  private _end?: () => void;
  // Escape cancelled the rotate: the plugin's remaining frames until release are ignored.
  private _cancelled = false;
  // Keyboard turns wait for the key's release (or a pause) to save, so a held arrow
  // makes one broadcast, one undo step and one announcement.
  private _keyCommitTimer?: ReturnType<typeof setTimeout>;
  private _keyPending = false;

  /**
   * Creates resize/rotate handle management for a node.
   *
   * @param node    - The parent Node instance
   * @param options - Resize/rotate configuration
   */
  constructor(node: Node, options: ResizeRotateOptions = {}) {
    this.node = node;
    // Custom vector shapes use a transparent proxy <rect> as the resize/select
    // target (the nested <svg> backgroundRect can't be resized by svg.resize.js).
    this.target = (node as any).resizeTarget ?? node.backgroundRect;
    this.options = {
      resizeEnabled: true,
      rotateEnabled: true,
      preserveAspectRatio: false,
      aroundCenter: false,
      grid: 0,
      degree: 0,
      ...options,
    };
  }

  /** Enable resize and rotate handles on the node. */
  public enable() {
    if (this.isActive) return;
    // Re-resolve in case the proxy was created after construction (custom shapes
    // build the proxy during async shape rendering).
    this.target = (this.node as any).resizeTarget ?? this.node.backgroundRect;
    // Guard: backgroundRect may not be initialized if node creation failed
    if (!this.target) {
      console.warn("[slatebox] no shape to resize on note", this.node?.id);
      return;
    }

    // A note governed by a host policy may be selectable without being
    // resizable or rotatable: it keeps the selection outline and loses the handles.
    // Ordinary notes take the unchanged path below.
    const slate: any = (this.node as any).slate;
    // A locked note keeps its outline too, and loses its handles (Node.lock).
    const caps = this.node.options?.isLocked ? { canResize: false, canRotate: false } :
      slate?.governanceOf?.(this.node) || slate?.isHostNarrowed?.(this.node) ? slate.capabilitiesOf(this.node) : null;
    const canResize = !!this.options.resizeEnabled && caps?.canResize !== false;
    const canRotate = !!this.options.rotateEnabled && caps?.canRotate !== false;

    try {
      // Use the correct svg.select.js API for generic shapes (rect, circle, ellipse)
      const element: any = this.target;

      // Make the whole group selectable / rotatable
      if (typeof element.select === "function") {
        element.select({
          rotationPoint: caps ? canRotate : this.options.rotateEnabled,
          // svg.select.js' default updateHandle divides by the distance between
          // adjacent handle points; when a transient/degenerate bbox makes points
          // coincide (or the screenCTM collapses), that divide-by-zero plots
          // "NaN" polyline points and floods the console (notably on multi-select
          // via the keyboard). This replicates the default L-bracket exactly but
          // guards the division and never plots non-finite points.
          updateHandle: (
            handle: any,
            point: any,
            index: number,
            points: any[],
          ) => {
            const prev = points[(index - 1 + points.length) % points.length];
            const next = points[(index + 1) % points.length];
            const plot = computeSelectHandlePlot(point, prev, next);
            if (plot) handle.plot(plot);
          },
          // A screen-sized knob with a rotate icon outside the top-right corner,
          // in place of the plugin's 5-unit dot above top-centre.
          createRot: createRotateKnob,
          updateRot: updateRotateKnob,
        });
        if (caps ? canRotate : this.options.rotateEnabled) this.wireKnobKeyboard();
      }

      // Listen first: drawn again in mid-turn (somebody else moved or turned the note), the plugin repeats its last move
      // at once, and unheard it would write that turn onto the shape itself, for good.
      this.addEventListeners();
      // Attach resize capability (applies a transform on the group)
      if ((caps ? canResize || canRotate : this.options.resizeEnabled) && typeof element.resize === "function") {
        element.resize({
          preserveAspectRatio: this.options.preserveAspectRatio,
          aroundCenter: this.options.aroundCenter,
          grid: this.options.grid ?? 1,
          degree: this.options.degree ?? 0.1,
        });
      }

      // Normalize plugin-generated selection UI after svg.select.js appends it.
      this.styleSelectionUi();
      if (caps) this.hideHandles(!canResize, !canRotate);
      // A note drawn smaller than the box that takes its pointer (a board's axis marker, with its see-through
      // data-sb-hit rect) keeps its shape when selected: a dashed box around its empty corners would read as a card.
      if ((this.node as any).svgGroup?.node?.querySelector?.(":scope > [data-sb-hit]")) {
        const shape = element.remember?.("_selectHandler")?.selection?.node?.querySelector?.(".svg_select_shape");
        if (shape) shape.setAttribute("visibility", "hidden");
      }

      this.isActive = true;
      // (the repeated move turned the note after its frame was drawn)
      if (this._interacting) this.syncOverlay();
    } catch (error) {
      console.warn("Failed to enable resize/rotate:", error);
    }
  }

  /**
   * Keep svg.select.js' generated control layer non-obscuring and make the
   * L-shaped polyline handles easier to grab. These inline attributes are
   * intentional because consumers can use the built JS without loading CSS.
   */
  private styleSelectionUi() {
    // The plugin creates its polygon synchronously. Ignore hits immediately so a
    // fast second click or tap still reaches the note in hosts without our stylesheet.
    try {
      const svgNode = this.target.node;
      const root = svgNode.ownerSVGElement || svgNode;

      const selectionShapes = root.querySelectorAll(
        ".svg_select_shape, .svg_select_shape_pointSelect",
      );
      selectionShapes.forEach((shape: SVGElement) => {
        // The Meteor host may load the JS without the optional stylesheet.
        // Give the selection polygon an actual painted stroke in that case.
        if (shape.classList.contains("svg_select_shape")) {
          shape.setAttribute("stroke", "#4A90E2");
          shape.setAttribute("stroke-width", "1.5");
          shape.setAttribute("stroke-dasharray", "5 5");
          shape.setAttribute("stroke-opacity", "0.55");
        }
        shape.setAttribute("fill", "none");
        shape.setAttribute("fill-opacity", "0");
        shape.setAttribute("pointer-events", "none");
        (shape.style as any).fill = "none";
        (shape.style as any).fillOpacity = "0";
        shape.style.pointerEvents = "none";
      });

      const handles = root.querySelectorAll(".svg_select_handle");
      handles.forEach((h: SVGElement) => {
        // Miro-style: light-blue corner/edge handles (was chunky black #333).
        // stroke-width 6 keeps them easy to grab while looking far lighter than
        // the old 8px black brackets.
        h.setAttribute("stroke-width", "6");
        h.setAttribute("stroke", "#4A90E2");
        h.style.pointerEvents = "all";
      });
    } catch (e) {
      console.warn("Failed to widen handle areas:", e);
    }
  }

  /** The rotate knob's group in the overlay, if drawn. */
  private knobElement(): SVGGElement | null {
    try {
      const handler = this.target?.remember?.("_selectHandler");
      return (handler?.selection?.node?.querySelector?.("g.svg_select_handle_rot") as SVGGElement) ?? null;
    } catch {
      return null;
    }
  }

  /**
   * The knob is a keyboard control too: Tab reaches it, arrows turn the note by 1°
   * (Shift: to the next 15°), Home or 0 puts it back to 0°. It handles its own keys so
   * the canvas's arrow-key nudge never sees them.
   */
  private wireKnobKeyboard() {
    const el = this.knobElement();
    if (!el) return;
    // Out of the page's tab order; Tab reaches it from the note's last plug.
    el.setAttribute("tabindex", "-1");
    el.setAttribute("role", "slider");
    el.setAttribute("aria-label", "Rotate note");
    const sync = () => sayAngle(el, this.node?.options.rotate?.rotationAngle ?? 0);
    sync();
    el.addEventListener("focus", () => {
      el.style.outline = "none";
      el.querySelector("circle")?.setAttribute("stroke", "#1f56b8");
      el.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / this.overlayScale()));
    });
    el.addEventListener("blur", () => {
      this.commitKeyRotation();
      (el as any).__paintKnob?.();
      el.querySelector("circle")?.setAttribute("stroke-width", String(1 / this.overlayScale()));
    });
    el.addEventListener("keydown", (e: KeyboardEvent) => {
      const svg = this.node?.svgGroup?.node as SVGGElement | undefined;
      if (e.key === "Tab" && !e.shiftKey) {
        // Native Tab continues from the note to its next sibling or the page.
        svg?.focus();
        return;
      }
      if (e.key === "Escape") {
        svg?.focus();
        return; // as from a plug: the canvas then deselects the focused note
      }
      if (e.key === "Tab") {
        // Shift+Tab goes back to the last plug, or to the note.
        e.preventDefault();
        e.stopPropagation();
        const left = (this.node as any)?.connectionHandles?.left?.node as SVGElement | undefined;
        if (left?.isConnected && left.getBoundingClientRect().width > 0) {
          left.setAttribute("tabindex", "0");
          left.focus();
        } else svg?.focus();
        return;
      }
      const current = this.node?.options.rotate?.rotationAngle ?? 0;
      let next: number | null = null;
      const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
      if (dir) {
        next = e.shiftKey
          ? (dir > 0 ? Math.floor(current / SHIFT_STEP) + 1 : Math.ceil(current / SHIFT_STEP) - 1) * SHIFT_STEP
          : Math.round(current) + dir;
      } else if (e.key === "Home" || (e.key === "0" && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        next = 0;
      }
      if (next === null) return;
      e.preventDefault();
      e.stopPropagation();
      if (!mayTurn(this.node?.slate, this.node)) return;
      if (next !== current) {
        // One press takes the plug dots along; a held key turns the note on and on: they are away until it is let go.
        if (e.repeat) plugsAway(this.node);
        this.previewKeyRotation(next);
      }
      sync();
    });
    el.addEventListener("keyup", (e: KeyboardEvent) => {
      if (/^Arrow|^Home$|^0$/.test(e.key)) this.commitKeyRotation();
    });
  }

  /** Move keyboard focus to the rotate knob, if it is drawn and usable. */
  public focusKnob(): boolean {
    const el = this.isActive ? this.knobElement() : null;
    if (!el || el.style.display === "none" || !(el.getBoundingClientRect().width > 0)) return false;
    el.focus();
    return document.activeElement === el;
  }

  /** Turn the note from the keyboard now; save it when the key is released or after a pause. */
  private previewKeyRotation(angle: number) {
    const node = this.node;
    if (!node) return;
    node.applyInteractionRotation(normalizeAngle(angle));
    node.finalizeInteraction();
    node.slate?.notifyNodeChanged(node);
    this._keyPending = true;
    clearTimeout(this._keyCommitTimer);
    this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700);
  }

  /** Save the keyboard's pending turn as one step (broadcast + announce), if there is one. */
  private commitKeyRotation() {
    clearTimeout(this._keyCommitTimer);
    if (!this._keyPending) return;
    this._keyPending = false;
    const node = this.node;
    if (!node) return;
    plugsBack(node);
    this.rotateTo(node.options.rotate?.rotationAngle ?? 0);
    this.showPlugs();
  }

  /** Turn the note to an absolute angle as one finished step (keyboard; the focused knob's own value says the angle). */
  public rotateTo(angle: number) {
    const node = this.node;
    if (!node) return;
    const a = normalizeAngle(angle);
    node.applyInteractionRotation(a);
    node.finalizeInteraction();
    const { slate } = node;
    this.broadcastBox("onNodeRotated");
    slate?.notifyNodeChanged(node);
  }

  /** Tell the host the note's finished turn or size (a resize also carries its vector path). */
  private broadcastBox(type: "onNodeRotated" | "onNodeResized") {
    const { id, options, slate } = this.node;
    slate?.broadcast?.(type, {
      id,
      rotate: options.rotate,
      width: options.width,
      height: options.height,
      x: options.x,
      y: options.y,
      ...(type === "onNodeResized" && { vectorPath: options.vectorPath }),
    });
  }

  private overlayScale(): number {
    try {
      const m = this.target.root().screenCTM();
      const s = Math.hypot(m.a, m.b);
      return s > 0 && Number.isFinite(s) ? s : 1;
    } catch {
      return 1;
    }
  }

  /** A client point in the canvas's world coordinates (the note's options space). */
  private toWorld(pt: { x: number; y: number }): { x: number; y: number } | null {
    try {
      const m = (this.node.slate as any)?.canvas?.node?.getScreenCTM?.();
      if (!m) return null;
      const w = new DOMPoint(pt.x, pt.y).matrixTransform(m.inverse());
      return Number.isFinite(w.x) && Number.isFinite(w.y) ? { x: w.x, y: w.y } : null;
    } catch {
      return null;
    }
  }

  /** Keep the selection outline but remove the handles a governed note may not use. */
  private hideHandles(resize: boolean, rotate: boolean) {
    const selectors = [
      resize ? ".svg_select_handle:not(.svg_select_handle_rot)" : "",
      rotate ? ".svg_select_handle_rot" : "",
    ].filter(Boolean);
    if (!selectors.length) return;
    try {
      const svgNode = this.target.node;
      const root = svgNode.ownerSVGElement || svgNode;
      root.querySelectorAll(selectors.join(", ")).forEach((h: SVGElement) => {
        h.style.display = "none";
        h.style.pointerEvents = "none";
      });
    } catch (e) {
      /* the outline alone is still a correct selection */
    }
  }

  /** Disable resize and rotate handles on the node. */
  public disable() {
    if (!this.isActive) return;
    // A keyboard turn still waiting for its key's release is saved first.
    this.commitKeyRotation();
    // The keyboard is on the knob and the handles are drawn again at once: it goes on to the new knob.
    const knob = this.knobElement();
    if (knob && document.activeElement === knob)
      queueMicrotask(() => document.activeElement === document.body && this.focusKnob());

    try {
      const element: any = this.target;

      // Disable selection and resize if APIs are available
      if (typeof element.select === "function") {
        element.select(false);
      }
      if (typeof element.resize === "function") {
        element.resize(false);
      }

      this.removeEventListeners();
      this.isActive = false;
    } catch (error) {
      console.warn("Failed to disable resize/rotate:", error);
    }
  }

  private addEventListeners() {
    this.target.on("beforeresize.resizerotate", (event: any) => {
      // A secondary press on a handle (a Mac's Control-press reaches here as button 1 to the plugin) never resizes
      // or rotates: it is the context menu's. Nor does one on a note locked since its handles were drawn.
      const gesture = event.detail?.event;
      if (isSecondaryPress(gesture?.detail?.event) || this.node.options.isLocked || (gesture?.type === "rot" && !mayTurn(this.node.slate, this.node))) {
        event.preventDefault();
        return;
      }
      // (a second click may come before the first one's release is dealt with)
      if (this._end) this._end();
      this.finish();
      this._cancelled = false;
      // A note still turning (a teammate's turn, a double click) is where it is going, once the hand is on it.
      const { _turn: turning } = this.node as any;
      if (turning) this.node.setRotation(turning.angle);
      const handler = event.detail.handler;
      const pointer = event.detail.event.detail.event;
      handler.preserveAspectRatio = Boolean(
        this.options.preserveAspectRatio || pointer.shiftKey,
      );
      const o = this.node.options;
      const box = this.target.bbox();
      this._start = {
        x: o.x ?? 0,
        y: o.y ?? 0,
        width: o.width ?? 0,
        height: o.height ?? 0,
        angle: o.rotate?.rotationAngle ?? 0,
        localX: box.x,
        localY: box.y,
      };
      this._rot = this._lastFrame = undefined;
      if ((this._onKnob = event.detail.event?.type === "rot")) {
        const at = clientPoint(pointer);
        const grab = at && this.toWorld(at);
        if (at && grab) {
          const rot = (this._rot = {
            angle: this._start.angle,
            centre: { x: (o.x ?? 0) + (o.width ?? 0) / 2, y: (o.y ?? 0) + (o.height ?? 0) / 2 },
            grab,
            at,
            t: pointer.timeStamp,
          });
          withTurning((m) => {
            if (this._rot !== rot) return;
            this._turn = new m.Turn(this.node.slate, [this.node], rot.centre, at, rot.t);
            // (it landed after the first moves: the guides show without another one)
            if (!this._lastFrame) return;
            this.turnWith(this._lastFrame);
            this.syncOverlay();
          });
        }
        // Hold the rotate cursor on the whole page until release, so it does not
        // flicker when the pointer leaves the knob.
        document.documentElement.style.cursor = ROTATE_CURSOR;
        window.addEventListener("keydown", this.onGestureKey, true);
        const knob = this.knobElement() as any;
        knob?.setAttribute("data-state", "active");
        if (knob) knob.__twice = false;
        knob?.__paintKnob?.();
      }
      this._interacting = true;
      this._didRotate = this._didResize = false;
      // svg.select gives resize its screen-overlay points. The plugin scales a
      // local box around the opposite handle, so that anchor must be local too.
      const points = this.target
        .remember("_selectHandler")
        ?.getHandlePoints(box);
      if (points)
        queueMicrotask(() => {
          handler.points = points;
        });
    });
    this.target.on("resize.resizerotate", (event: any) => {
      const { box, angle, eventType } = event.detail ?? {};
      if (!box) return;
      event.preventDefault(); // Slatebox owns the write; the plugin computes the gesture.
      const start = this._start;
      // Ended by Escape, or by the note put away: nothing more until the release.
      if (this._cancelled || !start) return;
      // A press on the knob is no turn until the pointer leaves the spot: clicks never turn a note by a degree.
      const raw = event.detail?.event;
      if (eventType === "rot" && !this._didRotate && this._rot) {
        const p = clientPoint(raw), { at } = this._rot;
        if (p && Math.hypot(p.x - at.x, p.y - at.y) < (isTouch(raw) ? 8 : 3)) return;
      }
      // A host's bar over the selection steps aside until the gesture ends.
      (this.node.slate as any)?.frameGestureStart?.("resize");
      // So do the plug dots and the engine's own buttons, which do not move with the note: now and not on the press, so
      // that a click never makes them blink. finish() brings them back round the note as it then lies.
      plugsAway(this.node);
      if (eventType === "rot") {
        if (!this.turnWith(raw, angle)) return;
        this.options.onRotate?.(event);
      } else {
        this._didResize = true;
        // Keep the parent matrix fixed while the plugin maps screen coordinates
        // to its start box. Move every drawing and the hit target together.
        this.node.backgroundRect.move(box.x, box.y);
        this.node.resizeTarget?.move(box.x, box.y);
        this.node.setSize(box.width, box.height);
        const w = this.node.options.width ?? box.width;
        const h = this.node.options.height ?? box.height;
        const dx = box.x - start.localX + (w - start.width) / 2;
        const dy = box.y - start.localY + (h - start.height) / 2;
        const radians = (start.angle * Math.PI) / 180;
        this.node.options.x =
          start.x +
          (start.width - w) / 2 +
          Math.cos(radians) * dx -
          Math.sin(radians) * dy;
        this.node.options.y =
          start.y +
          (start.height - h) / 2 +
          Math.sin(radians) * dx +
          Math.cos(radians) * dy;
        this.node.svgGroup.fire("transform");
      }
      // The selector observes the target's attributes, not the parent matrix.
      // Update its existing polygon in place; rebuilding it interrupts a live drag.
      this.syncOverlay();
      this.options.onResize?.(event);
      this.node.slate?.notifyNodeChanged(this.node);
    });
    window.addEventListener("mouseup", this.scheduleFinish);
    window.addEventListener("touchend", this.scheduleFinish);
    window.addEventListener("touchcancel", this.scheduleFinish);
  }

  /**
   * One frame of a turn: the absolute angle from the pointer and the note's centre (exact, any start position; held at
   * the guides, see turning.ts; Shift = 15° steps, touch sticks to right angles). The plugin's incremental `angle` is
   * the fallback only. Returns whether there was an angle to turn to.
   */
  private turnWith(raw: any, angle?: number): boolean {
    const client = clientPoint(raw), p = client && this.toWorld(client), rot = this._rot;
    const now = this.node.options.rotate?.rotationAngle ?? 0;
    const coarse = isTouch(raw);
    let next: number;
    if (rot && client && p) {
      const to = pointerAngle(rot.angle, rot.centre, rot.grab, p);
      next = this._turn ? this._turn.angle(to, raw, client, coarse) : snapAngle(to, { shift: !!raw.shiftKey, coarse });
      this._lastFrame = raw;
    } else if (Number.isFinite(angle) && angle) next = snapAngle(now + angle);
    else return false;
    this._didRotate = true;
    if (next !== now) this.node.applyInteractionRotation(next);
    if (client) this._turn?.show(next, client, coarse);
    return true;
  }

  /**
   * Escape while rotating: put the note back at its start angle and end the gesture
   * without saving (the canvas does not also deselect).
   */
  private onGestureKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !this._interacting || !this._rot) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const node = this.node;
    const startAngle = this._rot.angle;
    this._cancelled = true;
    this._didRotate = this._didResize = false;
    if (node) {
      node.applyInteractionRotation(startAngle);
      plugsBack(node);
      node.finalizeInteraction();
      node.slate?.notifyNodeChanged(node);
    }
    this.finish();
    (node?.slate as any)?.announce?.("Rotate cancelled");
  };

  private scheduleFinish = (e?: Event) => {
    // The release after an Escape: once the plugin's last frame has gone by, the
    // next gesture is live again.
    if (this._cancelled) setTimeout(() => (this._cancelled = false), 0);
    if (!this._interacting) return;
    clearTimeout(this._endTimer);
    // svg.resize emits a final size update from its own mouseup listener.
    const end = (this._end = () => {
      const { node, _rot: rot } = this, knob = this.knobElement();
      const click = rot && this._onKnob && !this._didRotate && e && e.type !== "touchcancel";
      this.finish();
      // Let go where it was pressed: a click, the second of which straightens the note.
      if (click) withTurning((m) => m.tapped(node.slate, [node], knob, rot.at, rot.t, isTouch(e)));
    });
    this._endTimer = setTimeout(end, 0);
  };

  private finish() {
    clearTimeout(this._endTimer);
    this._end = undefined;
    if (!this._interacting) return;
    this._interacting = false;
    window.removeEventListener("keydown", this.onGestureKey, true);
    this._start = undefined;
    this._rot = undefined;
    this._turn?.end();
    this._turn = undefined;
    if (typeof document !== "undefined") document.documentElement.style.cursor = "";
    const knob = this.knobElement();
    if (knob?.getAttribute("data-state") === "active") {
      knob.removeAttribute("data-state");
      (knob as any).__paintKnob?.();
    }
    const { options, slate } = this.node;
    plugsBack(this.node);
    if (this._didRotate || this._didResize) {
      this.node.finalizeInteraction();
      if (this._didRotate)
        (slate as any)?.announce?.(`Rotated to ${Math.round(normalizeAngle(options.rotate?.rotationAngle ?? 0))} degrees`);
      this.broadcastBox(this._didRotate ? "onNodeRotated" : "onNodeResized");
      // A frame grown round notes goes behind them (core/frameLayer.ts).
      (slate as any)?.keepFramesBehind?.({ persist: true });
    }
    this.showPlugs();
    this._didRotate = this._didResize = false;
    (slate as any)?.frameGestureEnd?.("resize");
  }

  /** The plug dots of the one selected note, round it as it lies now. */
  private showPlugs() {
    const selected = this.node.slate?.getSelectedNodes();
    if (selected?.length === 1 && selected[0] === this.node) this.node.enableConnectionHandles();
  }

  private removeEventListeners() {
    this.target.off(".resizerotate");
    // The plugin goes on with a press until its release, also when the note is put away meanwhile (deselected, Escape
    // twice): unheard, it would turn or size the shape itself, for good.
    this.target.on("resize.resizerotate", (event: any) => event.preventDefault());
    window.removeEventListener("mouseup", this.scheduleFinish);
    window.removeEventListener("touchend", this.scheduleFinish);
    window.removeEventListener("touchcancel", this.scheduleFinish);
    // A press on a handle outlives its handles being drawn again (the selection redraws them: disable, then enable
    // at once, as a click's settle timer does when it runs late). Only a disable that stays ends it, after this task
    // (finish() does nothing when no press is live).
    queueMicrotask(() => this.isActive || this.finish());
  }

  public syncOverlay() {
    if (this.isActive)
      this.target.remember("_selectHandler")?.mutationHandler();
  }

  public isEnabled(): boolean {
    return this.isActive;
  }

  /** Destroy the resize/rotate instance, disabling all plugins and clearing references */
  public destroy(): void {
    this.finish();
    this.disable();
    (this as any).node = null;
    this.target = null;
  }

  public updateOptions(options: Partial<ResizeRotateOptions>) {
    this.options = { ...this.options, ...options };
    // Reapply with new options
    this.refresh();
  }

  public refresh() {
    // Force a refresh of resize/rotate handles by disabling and re-enabling
    // This is necessary after operations like drag that change position
    if (this.isActive) {
      this.disable();
      this.enable();
    }
  }
}
