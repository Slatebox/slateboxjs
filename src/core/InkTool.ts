/**
 * The ink tool: draw freehand on the canvas with a pen or a highlighter, or
 * rub strokes out with the eraser.
 *
 * Turned on by the host (startInkTool, from the main entry; the canvas-only
 * entry leaves it out), it stays on until the host stops it (the handle's
 * stop), Escape is pressed, or the slate goes away. The host hears every change
 * through the handle it gets back and events.onInkToolChanged (null when off). While it is on, a press
 * on the canvas draws instead of selecting, dragging or panning: each stroke
 * is made when the pointer lifts, as a note whose outline is the stroke
 * (operations/ink.ts), so it is saved, shared live, undone (one step per
 * stroke), grouped and exported like any note. A pen's pressure widens its
 * line. Once a pen has drawn, fingers pan and pinch as usual (pen draws,
 * finger moves the canvas); before that a single finger draws, and a second
 * finger lets the stroke go. The eraser removes every stroke it passes over
 * (a pen's eraser end does too, with any tool).
 */
import { INK_DEFAULTS, INK_LIMITS, inkNote, inkOutline, isInkNote, tidyInkOptions, type InkPoint, type InkTool } from "../operations/ink";

export interface InkToolOptions {
  tool: InkTool | "eraser";
  color?: string;
  size?: number;
}

export interface InkToolHandle {
  options: InkToolOptions;
  update(options: Partial<InkToolOptions>): void;
  stop(): void;
}

const svgPath = (polygon: Array<[number, number]>) =>
  polygon.length ? `M${polygon.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join("L")}Z` : "M0 0";

/** The ink note under a screen point, or null. */
function inkUnder(slate: any, clientX: number, clientY: number): any {
  const elements = (document.elementsFromPoint?.(clientX, clientY) ?? [document.elementFromPoint(clientX, clientY)]) as Element[];
  for (const el of elements) {
    const id = el?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    if (!id) continue;
    const node = slate.nodes?.one?.(id);
    if (node && isInkNote(node.options)) return node;
  }
  return null;
}

export function startInkTool(slate: any, given: InkToolOptions): InkToolHandle | null {
  slate._inkTool?.stop?.();
  slate.cancelLineTool?.();
  const canvas: any = slate.canvas;
  if (!canvas || slate._destroyed || slate.isReadOnly?.() || slate.isCommentOnly?.()) return null;
  const options: InkToolOptions = { ...given };
  const element: HTMLElement | null = slate.element ?? canvas.node?.parentElement ?? null;
  const svg: Element | null = canvas.root?.()?.node ?? canvas.node ?? null;
  const container: any = slate.markersContainer || canvas;
  // The drawing itself: never the controls a slate shows over it (zoom, bird's-eye view, menus).
  // (By nodeType, not instanceof Node: a page may have the engine's own Node class as window.Node.)
  const inCanvas = (e: Event) => {
    const target = e.target as any;
    if (!target || typeof target.nodeType !== "number") return false;
    return !!svg?.contains(target) || (!!element && target === element);
  };

  let penSeen = false;
  let stroke: { id: number; points: InkPoint[]; preview: any; erasing: boolean; frame: number } | null = null;
  const fingers = new Set<number>();
  let done = false;

  const drawPreview = () => {
    if (!stroke || stroke.erasing) return;
    stroke.frame = 0;
    const tool = options.tool === "highlighter" ? "highlighter" : "pen";
    const size = options.size ?? (tool === "highlighter" ? INK_DEFAULTS.highlighterSize : INK_DEFAULTS.penSize);
    try {
      stroke.preview.plot(svgPath(inkOutline(stroke.points, size, tool)));
    } catch (e) {
      /* noop */
    }
  };
  const erase = (e: PointerEvent) => {
    const node = inkUnder(slate, e.clientX, e.clientY);
    if (!node || node.options?.isLocked) return;
    if (slate.capabilitiesOf?.(node)?.canDelete === false) return;
    slate.removeNode(node.id);
  };
  const point = (e: PointerEvent): InkPoint => {
    const w = canvas.point(e.clientX, e.clientY);
    const pressure = e.pointerType === "pen" && e.pressure > 0 ? Math.min(1, e.pressure) : 0.5;
    return [w.x, w.y, pressure];
  };
  const endStroke = (keep: boolean) => {
    const current = stroke;
    stroke = null;
    if (!current) return;
    if (current.frame) cancelAnimationFrame(current.frame);
    try {
      current.preview?.remove();
    } catch (e) {
      /* noop */
    }
    if (!keep || current.erasing || !current.points.length) return;
    const tool = options.tool === "highlighter" ? "highlighter" : "pen";
    const note = inkNote({
      tool,
      color: options.color || INK_DEFAULTS.color,
      size: options.size ?? (tool === "highlighter" ? INK_DEFAULTS.highlighterSize : INK_DEFAULTS.penSize),
      points: current.points,
    });
    try {
      slate.addNode(note.options);
      // Each stroke is a step of its own in this person's undo history.
      slate.undoRedo?.snapAfterGesture?.();
    } catch (error) {
      console.warn("INK_TOOL: could not add the stroke", error);
    }
  };

  const down = (e: PointerEvent) => {
    if (slate._destroyed) return handle.stop();
    if (!inCanvas(e)) return;
    if (e.pointerType === "pen") penSeen = true;
    if (e.pointerType === "touch") {
      if (e.isPrimary) fingers.clear();
      fingers.add(e.pointerId);
      // Fingers move the canvas once a pen has drawn; a second finger lets a finger's stroke go.
      if (penSeen) return;
      if (fingers.size > 1) {
        if (stroke) endStroke(false);
        return;
      }
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (stroke) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    // A pen's eraser end (button 5) rubs out whatever tool is chosen.
    const erasing = options.tool === "eraser" || (e.pointerType === "pen" && (e.button === 5 || (e.buttons & 32) === 32));
    const preview = erasing
      ? null
      : container
          .path("M0 0")
          .fill(options.color || INK_DEFAULTS.color)
          .attr({ "pointer-events": "none", "fill-opacity": options.tool === "highlighter" ? INK_DEFAULTS.highlighterOpacity : 1 })
          .addClass("ink-tool-preview");
    stroke = { id: e.pointerId, points: [point(e)], preview, erasing, frame: 0 };
    try {
      (svg as Element | null)?.setPointerCapture?.(e.pointerId);
    } catch (error) {
      /* noop */
    }
    if (erasing) erase(e);
    else drawPreview();
  };
  const move = (e: PointerEvent) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    if (stroke.erasing) {
      erase(e);
      return;
    }
    const events = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [];
    for (const each of events.length ? events : [e]) {
      if (stroke.points.length >= INK_LIMITS.points) break;
      const next = point(each);
      const last = stroke.points[stroke.points.length - 1];
      // A point within half a canvas unit of the last adds nothing but weight.
      if (Math.hypot(next[0] - last[0], next[1] - last[1]) >= 0.5) stroke.points.push(next);
    }
    if (!stroke.frame) stroke.frame = requestAnimationFrame(drawPreview);
  };
  const up = (e: PointerEvent) => {
    fingers.delete(e.pointerId);
    if (!stroke || e.pointerId !== stroke.id) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    endStroke(e.type === "pointerup");
  };
  // The mouse and touch events a press sends after its pointer events: the canvas must not also
  // select, drag, pan or open a menu with them.
  const swallow = (e: Event) => {
    if (!inCanvas(e)) return;
    if (e.type.startsWith("touch") && penSeen && !stroke) return;
    if (e.type === "contextmenu" || stroke || e.type === "mousedown" || e.type === "touchstart" || e.type === "click" || e.type === "dblclick") {
      e.preventDefault();
      e.stopPropagation();
      (e as any).stopImmediatePropagation?.();
    }
  };
  const swallowed = ["mousedown", "mouseup", "click", "dblclick", "touchstart", "touchmove", "touchend", "contextmenu"];
  const key = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    if (stroke) endStroke(false);
    else handle.stop();
  };
  const handle: InkToolHandle = {
    options,
    update(next) {
      Object.assign(options, next);
      element?.setAttribute?.("data-ink-tool", options.tool);
      slate.options?.events?.onInkToolChanged?.({ ...options });
    },
    stop() {
      if (done) return;
      done = true;
      endStroke(false);
      window.removeEventListener("pointerdown", down, true);
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      window.removeEventListener("keydown", key, true);
      swallowed.forEach((type) => window.removeEventListener(type, swallow, true));
      element?.removeAttribute?.("data-ink-tool");
      if (slate._inkTool === handle) slate._inkTool = null;
      try {
        slate.options?.events?.onInkToolChanged?.(null);
      } catch (error) {
        console.warn("INK_TOOL: after stopping", error);
      }
    },
  };
  slate._inkTool = handle;
  // Nothing stays selected while drawing: a press no longer reaches the selection.
  try {
    slate.clearSelection?.();
  } catch (e) {
    /* noop */
  }
  window.addEventListener("pointerdown", down, true);
  window.addEventListener("pointermove", move, true);
  window.addEventListener("pointerup", up, true);
  window.addEventListener("pointercancel", up, true);
  window.addEventListener("keydown", key, true);
  swallowed.forEach((type) => window.addEventListener(type, swallow, { capture: true, passive: false }));
  element?.setAttribute?.("data-ink-tool", options.tool);
  slate.options?.events?.onInkToolChanged?.({ ...options });
  return handle;
}

/**
 * Tidy the ink on a live slate: each pen stroke that looks like a box, oval,
 * triangle, diamond or straight line becomes that shape, where it was. One
 * undo step. Returns how many strokes were tidied and the new notes' ids.
 */
export function tidyInk(slate: any, nodes?: any[]): { tidied: number; ids: string[] } {
  if (!slate || slate._destroyed || slate.isReadOnly?.() || slate.isCommentOnly?.()) return { tidied: 0, ids: [] };
  const candidates = (nodes && nodes.length ? nodes : slate.nodes?.allNodes || []).filter(
    (node: any) => node && isInkNote(node.options) && !node.options.isLocked && slate.capabilitiesOf?.(node)?.canDelete !== false,
  );
  const ids: string[] = [];
  slate.undoRedo?.flushPending?.();
  for (const node of candidates) {
    // A live note keeps its place in x and y (an xPos it was loaded with may be stale).
    const replacement = tidyInkOptions({ ...node.options, xPos: node.options.x, yPos: node.options.y });
    if (!replacement) continue;
    if (slate.removeNode(node.id) === false) continue;
    const made = slate.addNode(replacement);
    if (made?.id) ids.push(made.id);
  }
  if (ids.length) slate.undoRedo?.snapAfterGesture?.();
  return { tidied: ids.length, ids };
}
