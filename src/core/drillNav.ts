/**
 * drillNav.ts - going into and out of a slate that a note opens (nested slates, Living architecture's
 * levels). Loaded the first time a slate asks for it: a page that only draws slates never fetches it.
 *
 * Two parts:
 *  - the stack: a note that opens another slate is drawn as the top card of a small pile (1-3 cards
 *    showing behind it) in place of the round link badge, so a note you can go into looks like one;
 *  - the drill: the camera frames for the zoom between a note and the slate it opens. Going in, the
 *    parent's camera dives until the note covers the view (`dive`); the child then starts with its
 *    contents shrunk into the box the note had on screen and grows to its own view (`enter`). Going out
 *    is the same in reverse: the child's contents shrink back into the note's box (`exit`), and the
 *    parent starts covered by the note and pulls back to where it was (`return`). Reduced motion: no
 *    zoom, the view is set at once.
 */
import { cameraFor, type CameraArc, type CameraBox, type CameraState, type CameraViewport } from "./Camera";

/** Offset of each card in the pile (px, right and down). */
export const STACK_STEP = 4;
/** The cards' opacities, nearest first. */
export const STACK_OPACITY = [0.6, 0.35, 0.2];

/** The cards of a pile `depth` deep (1-3) behind a `w` x `h` note, nearest first, in note pixels. */
export function linkStackRects(w: number, h: number, depth: number): Array<CameraBox & { opacity: number }> {
  const n = Math.max(1, Math.min(3, Math.round(Number(depth) || 1)));
  const out: Array<CameraBox & { opacity: number }> = [];
  for (let k = 1; k <= n; k++) {
    out.push({ x: STACK_STEP * k, y: STACK_STEP * k, width: Math.max(0, w), height: Math.max(0, h), opacity: STACK_OPACITY[k - 1] });
  }
  return out;
}

const ROUND = new Set(["circle", "ellipse"]);

export interface StackLook {
  width?: number;
  height?: number;
  shape?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
}

/**
 * Draw the pile inside `group` (an SVG.js group: the note's link group, which already carries the link's
 * role, name, keyboard and pointer handlers) and send the group behind the note's own drawing.
 */
export function drawLinkStack(group: any, o: StackLook, depth: number): void {
  const w = o.width || 0;
  const h = o.height || 0;
  const round = ROUND.has(String(o.shape || "").toLowerCase());
  const bg = String(o.backgroundColor || "");
  // A gradient ("a-b") or no fill: the cards are white.
  const fill = bg && bg !== "none" && bg !== "transparent" && !bg.includes("-") ? bg : "#ffffff";
  const stroke = o.borderColor && o.borderColor !== "none" ? o.borderColor : "#9aa4b2";
  const width = Math.max(1, Math.min(2, Number(o.borderWidth) || 1));
  const cards = linkStackRects(w, h, depth);
  // The cards' corners follow the note's: rounded for a rounded note, square for a square one.
  const corner = /round|sticky/i.test(String(o.shape || "")) ? Math.min(8, w / 8, h / 8) : 0;
  // Farthest first, so the nearest card is drawn over the others.
  for (const c of cards.slice().reverse()) {
    const card = round ? group.ellipse(c.width, c.height) : group.rect(c.width, c.height).radius(corner);
    card.move(c.x, c.y).fill(fill).stroke({ color: stroke, width }).attr({ opacity: c.opacity, class: "node-link-stack-card" });
  }
  group.node.setAttribute("data-link-stack", String(cards.length));
  group.back();
}

export type DrillKind = "dive" | "enter" | "exit" | "return";

export interface DrillInput {
  /**
   * dive: the parent leaves toward the note that opens the child (`box`: the note, canvas units).
   * enter: the child arrives (`box`: its contents, canvas units; `screen`: where the note was, viewport px).
   * exit: the child leaves (`box`: its contents; `screen`: where to shrink them to, viewport px).
   * return: the parent arrives back (`box`: the note the child was opened from, canvas units).
   */
  kind: DrillKind;
  box: CameraBox;
  screen?: CameraBox | null;
  /** The camera at rest: where the slate is now (dive, exit) or where it ends (enter, return). */
  rest: CameraState;
  view: CameraViewport;
  reduced?: boolean;
  /** Milliseconds; default DRILL_MS. */
  duration?: number;
}

export interface DrillPlan {
  from: CameraState;
  to: CameraState;
  arc: CameraArc;
  duration: number;
}

/** A drill's length: short, it is a step, not a tour. */
export const DRILL_MS = 420;

/** The camera that shows `content` (canvas units) whole inside `screen` (viewport px). */
export function cameraIntoBox(content: CameraBox, screen: CameraBox, view: CameraViewport): CameraState {
  const scale = Math.min(Math.max(1, screen.width) / Math.max(1, content.width), Math.max(1, screen.height) / Math.max(1, content.height));
  const sx = screen.x + screen.width / 2;
  const sy = screen.y + screen.height / 2;
  return {
    cx: content.x + content.width / 2 - (sx - view.w / 2) / scale,
    cy: content.y + content.height / 2 - (sy - view.h / 2) / scale,
    scale,
    roll: 0,
    dy: 0,
  };
}

/** Where `box` (canvas units) shows on screen (viewport px) under `cam` (no roll). */
export function screenBoxOf(box: CameraBox, cam: CameraState, view: CameraViewport): CameraBox {
  return {
    x: (box.x - cam.cx) * cam.scale + view.w / 2,
    y: (box.y - cam.cy) * cam.scale + view.h / 2 + (cam.dy || 0),
    width: box.width * cam.scale,
    height: box.height * cam.scale,
  };
}

/** The middle third of the view: where a child shrinks to when the note's place is not known. */
export function middleOf(view: CameraViewport): CameraBox {
  return { x: view.w / 3, y: view.h / 3, width: view.w / 3, height: view.h / 3 };
}

/** The frames of one drill step (see DrillInput). Reduced motion: a cut, at rest. */
export function drillPlan(input: DrillInput): DrillPlan {
  const { kind, box, view, rest } = input;
  const screen = input.screen && input.screen.width > 0 && input.screen.height > 0 ? input.screen : middleOf(view);
  const duration = Math.max(0, input.duration ?? DRILL_MS);
  const at = { ...rest, roll: 0 };
  // Nothing flies: the slate leaving stays put, the slate arriving shows at its rest at once.
  if (input.reduced) return { from: at, to: at, arc: "cut", duration: 0 };
  switch (kind) {
    case "dive":
      return { from: at, to: cameraFor(box, view, { cover: true }), arc: "direct", duration };
    case "enter":
      return { from: cameraIntoBox(box, screen, view), to: at, arc: "direct", duration };
    case "exit":
      return { from: at, to: cameraIntoBox(box, screen, view), arc: "direct", duration };
    case "return":
      return { from: cameraFor(box, view, { cover: true }), to: at, arc: "direct", duration };
    default:
      return { from: at, to: at, arc: "cut", duration: 0 };
  }
}
