/**
 * The crop tool: the hands on a picture in its frame. Fetched the first time a crop is opened (content.ts openCrop).
 *
 * Drag moves the picture (also by its faint part around the frame), a wheel or two fingers zoom it, the knob turns it.
 * Enter or a press outside the frame keeps the crop, Escape puts it back. Nothing is stored or sent until it is kept: then
 * the whole crop is written as one step, so of two people cropping one picture the last to keep has it, and an undo gives
 * the other's back.
 */
import { cropOf, coverView, flip, moveBy, turnTo, viewOf, zoomBy, type Point, type View } from "./crop";
import { frameOf, mayEdit, pictureSize, preview, writeCrop } from "./content";
import { field } from "./fields";
import type { ImageCrop } from "./types";

/** A crop in progress: what a host's own controls call. Distances are in slate units, angles in degrees. */
export interface CropSession {
  readonly id: string;
  /** The crop as it would be kept now, and how much larger the picture is than when it just fills the frame. */
  crop(): ImageCrop;
  zoom(): number;
  zoomTo(times: number): void;
  moveBy(x: number, y: number): void;
  turnTo(degrees: number): void;
  flip(across: boolean): void;
  /** Hear each change of the picture; returns a function that stops it. */
  onChange(listener: () => void): () => void;
  keep(): void;
  cancel(): void;
}

const SVG = "http://www.w3.org/2000/svg";
const make = (name: string, attributes: Record<string, unknown>, parent?: Element) => {
  const el = document.createElementNS(SVG, name) as SVGGraphicsElement;
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, `${value}`);
  parent?.append(el);
  return el;
};
/** Angles a turn stops at when it comes near. */
const snap = (degrees: number) => (Math.abs(degrees - Math.round(degrees / 90) * 90) < 2 ? Math.round(degrees / 90) * 90 : degrees);

export function startCrop(first: any, ended: () => void): CropSession {
  const { slate, id } = first;
  const from = document.activeElement;
  let node = first, over = false;
  const box = () => ({ width: node.options.width, height: node.options.height });
  // A circle's frame is a square of any size to the maths, so it takes the note's own.
  const frame = () => (frameOf(node.options).width === 1 ? { width: Math.min(box().width, box().height), height: Math.min(box().width, box().height) } : box());
  const start = () => {
    const crop = field(node.options, "imageCrop");
    return crop ? viewOf(crop, pictureSize(node), frame()) : coverView(pictureSize(node), frame());
  };
  let view: View = start(), touched = false;
  const listeners = new Set<() => void>();
  const listening = new AbortController(), { signal } = listening;

  // ─── What it draws, over everything, at the note's own place and turn ───
  const layer = make("g", { "data-crop-tool": "", "data-export-never": "", tabindex: "-1", role: "application", "aria-label": "Crop the picture", style: "outline:none;cursor:grab;touch-action:none" });
  const hole = make("clipPath", { id: `sb-crop-${id}`.replace(/[^\w-]/g, "_") }, layer), outside = make("path", { "clip-rule": "evenodd" }, hole);
  const ghost = make("g", { opacity: 0.35, "clip-path": `url(#${hole.id})` }, layer), whole = make("image", { preserveAspectRatio: "none" }, ghost);
  const pad = make("rect", { fill: "#000", "fill-opacity": 0, "pointer-events": "all", style: "touch-action:none" }, layer);
  const thirds = make("path", { fill: "none", stroke: "#fff", "stroke-opacity": 0.7, "stroke-width": 1, "vector-effect": "non-scaling-stroke", "pointer-events": "none" }, layer);
  const edge = make("path", { fill: "none", stroke: "#2563eb", "stroke-width": 2, "vector-effect": "non-scaling-stroke", "pointer-events": "none" }, layer);
  const knob = make("g", { style: "cursor:grab;touch-action:none", "data-crop-turn": "" }, layer);
  make("circle", { r: 22, fill: "#000", "fill-opacity": 0, "pointer-events": "all" }, knob);
  make("circle", { r: 11, fill: "#fff", stroke: "#2563eb", "stroke-width": 2 }, knob);
  make("path", { d: "M4.5 -2.5A5 5 0 1 0 5 1.5M5.2 -5.5V-2.2H1.9", fill: "none", stroke: "#2563eb", "stroke-width": 1.6, "pointer-events": "none" }, knob);

  /** A place on the screen in slate units from the middle of the frame, along the note's own sides. */
  const at = (e: { clientX: number; clientY: number }): Point => {
    const matrix = pad.getScreenCTM();
    if (!matrix) return { x: 0, y: 0 };
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    return { x: x - box().width / 2, y: y - box().height / 2 };
  };

  function draw(): void {
    const { width: w, height: h } = box(), { width: fw, height: fh } = frame(), picture = pictureSize(node), crop = cropOf(view, picture, frame());
    const scale = fw / view.width, left = (w - fw) / 2, top = (h - fh) / 2;
    preview(node, crop);
    whole.setAttribute("href", node.options.image);
    for (const [key, value] of Object.entries({ width: picture.width, height: picture.height, transform: `translate(${w / 2} ${h / 2}) rotate(${view.rotate}) scale(${(view.flipX ? -1 : 1) * scale} ${(view.flipY ? -1 : 1) * scale}) translate(${-view.x} ${-view.y})` })) whole.setAttribute(key, `${value}`);
    const reach = (picture.width + picture.height) * scale + w + h, inner = `M${left} ${top}h${fw}v${fh}h${-fw}z`;
    outside.setAttribute("d", `M${-reach} ${-reach}h${2 * reach}v${2 * reach}h${-2 * reach}z${inner}`);
    edge.setAttribute("d", inner);
    thirds.setAttribute("d", [1, 2].map((i) => `M${left + (fw * i) / 3} ${top}v${fh}M${left} ${top + (fh * i) / 3}h${fw}`).join(""));
    for (const [key, value] of Object.entries({ x: 0, y: 0, width: w, height: h })) pad.setAttribute(key, `${value}`);
    follow();
  }
  /** The layer goes where the note goes, and its knob stays one size on the screen. */
  function follow(): void {
    const place = node.svgGroup.node.getAttribute("transform") ?? "";
    if (layer.getAttribute("transform") !== place) layer.setAttribute("transform", place);
    const matrix = pad.getScreenCTM(), across = matrix ? Math.hypot(matrix.a, matrix.b) || 1 : 1;
    knob.setAttribute("transform", `translate(${box().width / 2} ${box().height + 30 / across}) scale(${1 / across})`);
  }
  function show(next: View): void {
    view = next;
    touched = true;
    draw();
    for (const listener of listeners) listener();
  }
  /** Each frame: the note may have been moved, drawn again (another person's undo replaces every note) or taken away. */
  function watch(): void {
    if (over) return;
    const now = slate._destroyed ? null : slate.nodes?.one?.(id);
    if (!now?.options.image) return end();
    if (now !== node && now.svgGroup) {
      node = now;
      node.svgGroup.node.parentNode.append(layer);
      hideHandles();
      if (!touched) view = start();
      draw();
    } else if (now === node) {
      // The click that opened this may still be selecting the note.
      if (node.resizeRotate?.isEnabled?.()) hideHandles();
      follow();
    }
    requestAnimationFrame(watch);
  }
  const hideHandles = () => slate.disableNodeResizeRotate?.(node);

  function end(kept?: ImageCrop): void {
    if (over) return;
    over = true;
    listening.abort();
    layer.remove();
    preview(node);
    if (kept) writeCrop(node, kept);
    if (!slate._destroyed && slate.getSelectedNodes?.().includes(node)) {
      node.resizeRotate?.enable?.();
      node.enableConnectionHandles?.();
    }
    if (from?.isConnected && slate.element?.contains(from)) (from as HTMLElement).focus?.({ preventScroll: true });
    slate.announce?.(kept ? "Crop kept" : "Crop closed");
    ended();
  }
  function keep(): void {
    const crop = cropOf(view, pictureSize(node), frame());
    end(touched && mayEdit(node) && JSON.stringify(crop) !== JSON.stringify(node.options.imageCrop) ? crop : undefined);
  }

  // ─── Hands ───
  const picture = () => pictureSize(node);
  const zoom = (times: number, about?: Point) => show(zoomBy(view, picture(), frame(), times, about));
  const fingers = new Map<number, Point>();
  // A press on the faint picture around the frame that moves nothing is a press outside.
  let tap: Point | null = null;
  let turning: { from: number; view: View } | null = null;
  const angle = ({ x, y }: Point) => (Math.atan2(y, x) * 180) / Math.PI;
  const on = <K extends keyof GlobalEventHandlersEventMap>(target: EventTarget, type: K | string, run: (e: any) => void, options: AddEventListenerOptions = {}) => target.addEventListener(type, run, { signal, passive: false, ...options });

  on(layer, "pointerdown", (e: PointerEvent) => {
    if (e.button) return;
    e.preventDefault();
    layer.focus({ preventScroll: true });
    try {
      layer.setPointerCapture(e.pointerId);
    } catch {
      /* a pointer that is already gone */
    }
    fingers.set(e.pointerId, at(e));
    turning = fingers.size === 1 && knob.contains(e.target as Node) ? { from: angle(at(e)), view } : null;
    tap = fingers.size === 1 && ghost.contains(e.target as Node) ? { x: e.clientX, y: e.clientY } : null;
    layer.style.cursor = "grabbing";
  });
  on(layer, "pointermove", (e: PointerEvent) => {
    const was = fingers.get(e.pointerId);
    if (!was) return;
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 4) return;
    tap = null;
    const is = at(e);
    if (turning) return show(turnTo(turning.view, picture(), frame(), e.shiftKey ? Math.round((turning.view.rotate + angle(is) - turning.from) / 15) * 15 : snap(turning.view.rotate + angle(is) - turning.from)));
    fingers.set(e.pointerId, is);
    const other = [...fingers].find(([pointer]) => pointer !== e.pointerId)?.[1];
    if (!other) return show(moveBy(view, picture(), frame(), { x: is.x - was.x, y: is.y - was.y }));
    // Two fingers: the picture follows the place between them, and grows as they part.
    const middle = (p: Point) => ({ x: (p.x + other.x) / 2, y: (p.y + other.y) / 2 }), apart = (p: Point) => Math.hypot(p.x - other.x, p.y - other.y);
    const [from, to] = [middle(was), middle(is)];
    view = moveBy(view, picture(), frame(), { x: to.x - from.x, y: to.y - from.y });
    if (apart(was) > 1) zoom(apart(is) / apart(was), to);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    on(layer, type, (e: PointerEvent) => {
      fingers.delete(e.pointerId);
      turning = null;
      if (!fingers.size) layer.style.cursor = "grab";
      if (type === "pointerup" && tap) keep();
    });
  }
  on(layer, "wheel", (e: WheelEvent) => {
    e.preventDefault();
    // A wheel that counts lines or pages, as pixels.
    zoom(Math.exp((-e.deltaY * (e.deltaMode ? 20 : 1)) * (e.ctrlKey ? 0.01 : 0.0025)), at(e));
  });
  // Safari tells a trackpad's pinch its own way.
  let pinched = 1;
  on(layer, "gesturestart", (e: any) => { e.preventDefault(); pinched = 1; });
  on(layer, "gesturechange", (e: any) => {
    e.preventDefault();
    if (fingers.size) return;
    zoom(e.scale / pinched, at(e));
    pinched = e.scale;
  });
  // None of it reaches the note, the canvas or the camera under it.
  for (const type of ["pointerdown", "pointerup", "pointermove", "mousedown", "mouseup", "mousemove", "touchstart", "touchmove", "touchend", "click", "dblclick", "contextmenu", "wheel"]) {
    on(layer, type, (e: Event) => {
      e.stopPropagation();
      if (type === "touchstart" || type === "contextmenu") e.preventDefault();
    });
  }
  // A press elsewhere on the canvas keeps the crop; one on the host's own controls does not.
  on(window, "pointerdown", (e: PointerEvent) => {
    if (slate.element?.contains(e.target as Node) && !layer.contains(e.target as Node)) keep();
  }, { capture: true });

  const step = (e: KeyboardEvent) => (e.shiftKey ? 10 : 1);
  const keys: Record<string, ((e: KeyboardEvent) => void) | undefined> = {
    // (the press that opened it may still be held down)
    enter: (e) => { if (!e.repeat) keep(); },
    escape: () => end(),
    arrowleft: (e) => show(moveBy(view, picture(), frame(), { x: -step(e), y: 0 })),
    arrowright: (e) => show(moveBy(view, picture(), frame(), { x: step(e), y: 0 })),
    arrowup: (e) => show(moveBy(view, picture(), frame(), { x: 0, y: -step(e) })),
    arrowdown: (e) => show(moveBy(view, picture(), frame(), { x: 0, y: step(e) })),
    "+": () => zoom(1.1), "=": () => zoom(1.1), "-": () => zoom(1 / 1.1), _: () => zoom(1 / 1.1),
    "[": () => show(turnTo(view, picture(), frame(), view.rotate - 1)), "]": () => show(turnTo(view, picture(), frame(), view.rotate + 1)),
    "{": () => show(turnTo(view, picture(), frame(), view.rotate - 15)), "}": () => show(turnTo(view, picture(), frame(), view.rotate + 15)),
    h: () => show(flip(view, true)), v: () => show(flip(view, false)),
  };
  on(window, "keydown", (e: KeyboardEvent) => {
    const from = e.target as HTMLElement | null;
    // A key pressed in one of the host's own fields or buttons is theirs.
    if (from && from !== document.body && !slate.element?.contains(from) && from.closest?.("input, textarea, select, button, [contenteditable]")) return;
    if (e.isComposing || e.key === "Tab") return;
    const command = e.metaKey || e.ctrlKey, key = e.key.toLowerCase();
    if (command && key !== "z") return;
    // The rest belongs to the picture while it is cropped: Delete must not take the note away. An undo leaves the crop.
    e.preventDefault();
    e.stopImmediatePropagation();
    if (command) end();
    else keys[key]?.(e);
  }, { capture: true });

  node.svgGroup.node.parentNode.append(layer);
  hideHandles();
  draw();
  layer.focus?.({ preventScroll: true });
  slate.announce?.("Cropping the picture. Drag or use the arrow keys to move it, plus and minus to zoom, the brackets to turn. Enter keeps it, Escape puts it back.");
  requestAnimationFrame(watch);

  return {
    id,
    crop: () => cropOf(view, picture(), frame()),
    zoom: () => coverView(picture(), frame()).width / view.width,
    zoomTo: (times) => zoom(times / (coverView(picture(), frame()).width / view.width)),
    moveBy: (x, y) => show(moveBy(view, picture(), frame(), { x, y })),
    turnTo: (degrees) => show(turnTo(view, picture(), frame(), degrees)),
    flip: (across) => show(flip(view, across)),
    onChange: (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    keep,
    cancel: () => end(),
  };
}
