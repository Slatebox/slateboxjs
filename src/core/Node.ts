import { wearFilterInside } from "./shapeFilter";
import {
  G,
  Rect,
  Text,
  Circle,
  Ellipse,
  Matrix as SvgMatrix,
  off as svgOff,
} from "@svgdotjs/svg.js";

import { CULLED, unculled } from "./viewCullHandle";
import { markHole } from "./solidMark";
import { SOLID_OPTIONS } from "../operations/keys/solidRules";
import { contentNow, designNow, meetNote } from "../design/link";
import { isSecondaryPress } from "./secondaryPress";
import { debugLog } from "./debugLog";
import "@svgdotjs/svg.draggable.js";
// Outline-aware edge point (attaches to the real shape outline incl. svgContent
// artwork) — used to make the connect-drag PREVIEW match the committed connector.
// @ts-ignore — vendored JS module has no type declarations.
import { getClosestPointOnEdge } from "../vendor/svg-connectable/utils/geometry.js";
import { ResizeRotate, ResizeRotateOptions } from "./ResizeRotate";
import type { Slate } from "./Slate";
import { Connector, ConnectorOptions } from "./Connector";
import { Relationships } from "./Relationships";
import { Images } from "./Images";
import type { MediaNote } from "./MediaNote";
import { loadMediaNote, mediaNoteNow, partsBuiltIn } from "./slateParts";
import { Editor } from "./Editor";
import { PILL_NEUTRAL, PILL_RADIUS, toolPill, type PillTool } from "./toolPill";
import { Links } from "./Links";
import { Filters } from "./Filters";
import { refreshNotePaint, removeNotePaint, resizeNotePaint, paintGradientFill, contrastColorOf } from "./Paint";
import { Menu } from "./Menu";
import { resolveShapePath, shapePathAt } from "./ShapeRegistry";
import { normalizeShapeOptions } from "./vectorPath";
import { getAvailableAnimations, removeWithAnimationHost } from "./Animations";
import { restingScreenCTM } from "./restingScreen";
import { shapeTextBox, type ShapeTextBox } from "../shapes";

/** Text boxes measured for raw-path notes that carry none, per path string (memory only). */
const measuredTextBoxes = new Map<string, ShapeTextBox | null>();
import { normalizeLegacyTextOffset, v2NodeToV1 } from "./compat";
import { whiteOrBlack, contrastRatio, newNoteId } from "../utils";
import { prefersReducedMotion, threw } from "./DragPolicy";
import { DEFAULT_NOTE_STYLE } from "./NoteDefaults";
import { wrapWords } from "./wrapText";
import { drawnFamily, fontWait } from "./FontLoader";
import { applyTypeAttributes, canvasFont, displayText, letterSpacingOf, lineHeightOf, svgFontWeight } from "./Typography";
import { drawArtwork, applyRoleAttributes } from "./noteExtras";
import { legacySvg } from "./legacySvg";
import { loadsNothing } from "../operations/svg-value";
import type { DesignFields } from "../design/types";
import { anchorForDrop, boxOf, normalizedOn } from "./LineEnds";
import type {
  DragCancelReason,
  DragGesture,
  DragPolicy,
  DragVerdict,
  WorldPoint,
} from "./DragPolicy";

/** One drag of a governed note, from press to release or cancel. */
interface GovernedDrag {
  policy: DragPolicy;
  /**
   * Where a refused or cancelled drag returns the note: where it was when the press
   * began, or where it was gliding to if it was caught on the way.
   */
  origin: WorldPoint;
  /** Where the note was when it started to follow the pointer. */
  grabbed: WorldPoint;
  startClient: { x: number; y: number };
  startWorld: WorldPoint;
  pointerType: "mouse" | "touch";
  /** The pointer travelled far enough and the policy allowed the drag. */
  started: boolean;
  /** The policy refused the drag; the note stays put until release. */
  refused: boolean;
  frame: number;
  /** The animation frame of the edge pan in progress, if the note is held near an edge. */
  pan: number;
  last: { point: WorldPoint; gesture: DragGesture } | null;
  stopListening: () => void;
}

/** CSS pixels the pointer must travel before a press on a governed note becomes a drag. */
const GOVERNED_DRAG_THRESHOLD = 4;
/** A held governed note this close (CSS pixels) to an edge of the visible canvas pans the canvas that way. */
const EDGE_PAN_ZONE = 56;
/** How fast the canvas pans, in CSS pixels a second, with the pointer at the very edge. */
const EDGE_PAN_SPEED = 900;

// The plug dots' ghost (plugPreview.ts) arrives when a note first draws its dots, not with the first load.
let plugPreview: typeof import("./plugPreview") | null = null;
let plugPreviewLoading: Promise<typeof import("./plugPreview")> | null = null;
const loadPlugPreview = () => (plugPreviewLoading ??= import("./plugPreview").then((m) => (plugPreview = m)));
const plugDirections = ["top", "right", "bottom", "left"] as const;
type PlugDirection = typeof plugDirections[number];
const plugLabels: Record<PlugDirection, string> = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left",
};

/** The alignment guides (core/alignGuides.ts): fetched on a note's first drag, so a slate's first load carries none. */
let guides: any;

export interface NodeLinkOptions {
  show?: boolean;
  type?: "url" | "currentSlate" | "externalSlate";
  data?: string;
  thumbnail?: string;
}

export interface NodeFilterOptions {
  vect?: string;
  text?: string;
}

export interface NodeAnimationOptions {
  vect?: string;
  text?: string;
}

export interface NodeAIOptions {
  textToChildNodes?: any;
  textToImage?: any;
}

/** With what makes a note a page of a design, or a part of one (design/types.ts). */
export interface NodeOptions extends DesignFields {
  id: string;

  // Position (v1 compat: xPos/yPos mapped via compat layer)
  x?: number;
  y?: number;

  // Dimensions
  width?: number;
  height?: number;

  // Identity
  name?: string;
  groupId?: string;

  // Text content
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontColor?: string; // v1 compat: foregroundColor mapped via compat layer
  fontStyle?: string;
  /** "normal" (the default) or "bold"; infographic notes store 100 to 900 (keys/type.ts). */
  fontWeight?: string | number;
  textOpacity?: number;
  textXAlign?: "left" | "center" | "right";
  textYAlign?: "top" | "middle" | "bottom";
  textOffset?: {
    x?: number;
    y?: number;
  };
  /**
   * A style per paragraph of the words (the text split at newlines), in order: null
   * keeps the note's own. A title above smaller lines in one note.
   */
  textLines?: Array<{ fontSize?: number; color?: string; weight?: "normal" | "bold" } | null>;
  /**
   * The share of each side kept clear of text, as fractions of the note's box
   * (0 to 0.45): a custom shape (a chevron's notch, a speech bubble's tail) tells
   * the text where its inner safe area is. Wrapping, the fit and the centre use
   * the inner box.
   */
  textInset?: {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
  };

  // Appearance
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderStyle?:
    | "solid"
    | "dashed"
    | "dotted"
    | "-"
    | "."
    | "--."
    | "combo";
  borderOpacity?: number;
  borderDisplayOnly?: boolean;
  opacity?: number;

  // Shape (v1 compat: shapeHint mapped via compat layer)
  shape?: string; // "rectangle" | "circle" | "ellipse" | named shapes from ShapeRegistry
  vectorPath?: string; // SVG path string or named shape key
  shapeHint?: string; // v1 compat: maps to shape via adapter
  /** Custom (path) shapes: how compound sub-paths fill (holes need evenodd). */
  fillRule?: "nonzero" | "evenodd";
  /** Custom shapes: where text sits, in 0..1 of the box (slateboxjs/shapes shapeTextBox). */
  textBox?: { x: number; y: number; w: number; h: number } | null;
  /** Custom shapes: the library entry the outline came from. */
  shapeRef?: { id?: string; name?: string };

  // SVG content
  svgContent?: string;
  svgString?: string; // v1 compat alias for svgContent

  // Image
  image?: string;
  imageOrigWidth?: number;
  imageOrigHeight?: number;
  /** How the picture fills the shape: 'contain' (default, letterboxed) or 'cover' (cropped to fill). */
  imageFit?: "cover" | "contain";
  /** A video note: the video (operations/media.ts MediaValue); its poster is `image`. */
  media?: import("../operations/media").MediaValue;

  // Line properties (for connections originating from this node)
  lineColor?: string;
  lineOpacity?: number;
  lineEffect?: string;
  lineType?: "bezier" | "linear" | "straight";
  lineCurveType?: "cubic" | "quadratic";
  lineCurviness?: number;
  lineWidth?: number;

  // Behavior flags
  allowDrag?: boolean;
  isLocked?: boolean;
  allowMenu?: boolean;
  allowContext?: boolean;
  allowResize?: boolean;

  // Style-bar controls a note leaves off when false (operations key hiddenControls)
  showMenu?: boolean;
  showColorTab?: boolean;
  showTextTab?: boolean;
  showAITab?: boolean;
  showShapeTab?: boolean;
  showImageTab?: boolean;
  showEffectTab?: boolean;

  // Special node types
  isComment?: boolean;
  /** A template's category (operations key category): its name is categoryName. */
  isCategory?: boolean;
  categoryName?: string;
  humanTouch?: boolean;

  // Display helpers
  iconFor?: string;
  defaultShaped?: boolean;
  pinUnderneath?: boolean;

  // Rotation
  rotate?: {
    rotationAngle?: number;
  };

  // Sub-systems
  resizeRotate?: ResizeRotateOptions;
  connector?: ConnectorOptions;

  // Link
  link?: NodeLinkOptions;

  // Filters & Effects
  filters?: NodeFilterOptions;

  // Animations
  animations?: NodeAnimationOptions;

  // AI
  ai?: NodeAIOptions;

  // Infographic options (docs/infographics-engine-contract.md; stored by keys/paint.ts,
  // keys/type.ts and keys/artwork.ts). Paint is builder X's, the rest builder Y's.
  fillGradient?: import("../operations/infographic").NoteGradient | null;
  elevation?: import("../operations/infographic").Elevation | null;
  shadowColor?: string | null;
  glow?: import("../operations/infographic").NoteGlow | null;
  letterSpacing?: number;
  lineHeight?: number;
  textTransform?: import("../operations/infographic").TextTransform;
  numeric?: import("../operations/infographic").NumericStyle;
  artwork?: import("../operations/infographic").StoredArtwork | null;
  sbRole?: import("../operations/infographic").NoteRole | null;
  sbPart?: import("../operations/infographic").NotePart | null;
  /** The facts the note shows and their sources (operations key cite; the app reads it, the engine keeps it). */
  cite?: import("../operations/keys/cite").NoteCite | null;
  /** What the note is in 3D (operations key solid; limits in keys/solidRules.ts). Lengths in slate units; absent is automatic. */
  solidKind?: "add" | "cut" | "flat";
  /** How thick it is when it is solid. */
  solidThickness?: number;
  /** How deep it goes when it is a hole; absent, all the way through. */
  solidDepth?: number;
  /** The height of its underside over the floor; absent, it rests on what holds it. */
  solidBase?: number;
  /** How it stands up when presented: at most one word each of body, material and pose ("ball glass"). For showing only. */
  solidForm?: string;
  /** Provenance of a note drawn by an outside model, written as data-sb-accent ("raster", "svg"). */
  sbAccent?: string | null;

  // Custom render hook
  customRender?: (group: G, options: NodeOptions) => void;
}

/**
 * The SVG font-weight for a note's `fontWeight` option (null leaves the default): legacy "bold",
 * or 100 to 900 (keys/type.ts).
 */
function textWeight(weight: string | number | undefined): string | null {
  return svgFontWeight(weight);
}

/**
 * The distance between two lines of a note's text, in pixels: the note's line height (SVG.js's
 * leading, 1.3 by default) times the font size, which may be stored as a number, "18px" or "14pt".
 */
function textLineHeight(fontSize: number | string | undefined, lineHeight = 1.3): number {
  const raw = String(fontSize ?? "").trim().toLowerCase();
  let size = typeof fontSize === "number" ? fontSize : parseFloat(raw);
  if (typeof fontSize !== "number" && raw.endsWith("pt")) size = (size * 4) / 3;
  return (Number.isFinite(size) && size > 0 ? size : 14) * lineHeight;
}

/** Shapes whose top-right corner is part of the note: the link badge sits inside that corner. */
const CORNER_SHAPES = new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
/**
 * Whether a note's outline takes its link badge in the top-right corner: a named box, or an outline drawn as a box
 * (a rounded rectangle's path, "M r 0 H …", as a board's notes and a course's are drawn).
 */
export function cornerBadged(name: string): boolean {
  return CORNER_SHAPES.has(name) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(name.trim());
}

/**
 * Where a note's link badge (radius `r`) is centred, in note pixels: inside the
 * top-right corner of a rectangle, a rounded rectangle or a sticky note (every
 * named shape is drawn through the path pipeline, so the shape's name decides,
 * never whether a path was drawn); inside the top-right corner of a custom
 * outline's text area (`area`, where the outline is surely filled); on the round
 * edge at about 45 degrees for a circle or an ellipse; pulled in along the
 * diagonal for any other shape or SVG artwork, whose bounding-box corner is empty.
 */
export function linkBadgeCenter(
  shape: string,
  w: number,
  h: number,
  artwork = false,
  r = 12,
  area: { x: number; y: number; w: number; h: number } | null = null
): { cx: number; cy: number } {
  const name = String(shape || "rectangle").toLowerCase();
  if (!artwork && area && area.w >= 2 * r && area.h >= 2 * r) return { cx: area.x + area.w - r - 2, cy: area.y + r + 2 };
  if (!artwork && (cornerBadged(name) || !name)) return { cx: w - r - 4, cy: r + 4 };
  if (!artwork && (name === "circle" || name === "ellipse")) return { cx: w * 0.85, cy: h * 0.15 };
  return { cx: w * 0.72, cy: h * 0.28 };
}

export class Node {
  public id: string;
  public options: NodeOptions;
  public svgGroup!: G;
  public backgroundRect!: Rect | Circle | Ellipse | G;
  /**
   * For path shapes, backgroundRect is the nested <svg> wrapper used for
   * sizing/handles; the actual fill/stroke live on this inner <path>. Undefined
   * only for the unknown-shape compatibility rectangle and SVG-content setup.
   */
  public contentPath?: any;
  // Transparent same-size <rect> used as the svg.select/svg.resize target for
  // path shapes (the nested <svg> backgroundRect can't be resized by the
  // plugin). Undefined for the unknown-shape compatibility fallback.
  public resizeTarget?: any;
  public textElement!: Text;
  public nestedSvg?: any; // Store reference to nested SVG for SVG content
  public resizeRotate!: ResizeRotate;
  public connector!: Connector;
  public relationships!: Relationships;
  public images!: Images;
  /** A video note (options.media): poster, play button, and the player when someone presses play. */
  public media?: MediaNote;
  public editor!: Editor;
  public links!: Links;
  public filters!: Filters;
  public menu!: Menu;

  // Connection handles for adding new nodes with automatic connections
  private connectionHandles: {
    top?: Circle;
    right?: Circle;
    bottom?: Circle;
    left?: Circle;
    container?: G;
  } = {};
  private connectionHandlesVisible: boolean = false;
  private draggedPlug?: Circle;
  // Hover-reveal (Miro-style) bookkeeping: a debounce timer so moving from the
  // node to an offset plug-circle doesn't hide it, and a flag marking that the
  // handles are pinned by SELECTION (so hover-leave must not hide them).
  private _connHandleHideTimer: ReturnType<typeof setTimeout> | null = null;
  private _connHandlesPinned: boolean = false;
  /** The plug dot whose ghost is wanted while plugPreview.ts is still on its way. */
  private _previewWanted?: PlugDirection;
  private connectionPreview?: {
    node?: Rect | Circle | Ellipse | any;
    connector?: any;
    container?: G;
  };

  public slate: Slate; // type-only import — accessed by sub-modules (Connector, Editor, etc.)
  private isDragging: boolean = false;
  private preDragTransform: { translateX: number; translateY: number } | null = null;
  private preDragPosition: { x: number; y: number; moved?: boolean } | null = null;
  /** Pointer travel (world units, each axis) at or under which a press on a note is a click, not a drag. */
  private static readonly CLICK_SLOP = 0.5;
  // Pointer position (client coords) at drag start — drag is positioned from the
  // pointer delta in world units so rotation never distorts the movement.
  private _dragStartPointer: { x: number; y: number } | null = null;
  // Other selected nodes to move together when this node is dragged as part of a
  // multi-selection (each with its own pre-drag position).
  private _groupDragSiblings: Array<{ node: Node; x: number; y: number; moved?: boolean }> = [];
  /** The alignment guides, with what a slate's pages add (design/guides.ts). */
  private get guide(): any {
    return this.slate.pages?.guides(guides) ?? guides;
  }
  /** The governed drag in progress on this note (see DragPolicy.ts). */
  private _governed: GovernedDrag | null = null;
  private _governanceApplied = false;
  /** The animated position() in flight, if any: where it ends, and what to tell when it gets there. */
  private _glide: { x: number; y: number; done?: () => void } | null = null;
  /** The angle it is turning to, while it does (setRotation): what is kept of it meanwhile, as with a glide. */
  private _turn: { angle: number } | null = null;

  /** Resolves when the node is fully created (SVG elements, connector, relationships, etc.) */
  public ready: Promise<void>;
  private _lastClickTime = -1e4;
  // A dragged note is raised on this screen once it really moves (liftForDrag) and put back at its own place in the
  // drawing however the drag ends (putBack); _lifted is its element while raised. _doubleAt: the pointerup path's last
  // double click (its event's time), so the browser's own for the same two clicks is not taken a second time.
  private _lifted: any;
  /** Drawn at the very back whatever its place in the slate's list (a board's column): no note is put back under it. */
  public atBack?: boolean;
  private _doubleAt = -1e4;
  private _unlost?: () => void;
  private _resolveReady!: () => void;
  private _rejectReady!: (reason?: unknown) => void;
  /** createAsync failed: the note keeps its options and lines, undrawn (Serialization's load guard). */
  private _initFailed = false;
  private _destroyed: boolean = false;
  /** Set by remove(): a note removed before it was drawn is never drawn. */
  private _removed: boolean = false;

  /** True once the note has been taken off its slate (deleted, or replaced by undo, redo or a load). */
  public get isRemoved(): boolean {
    return this._removed;
  }
  /**
   * Set by the connector gestures on the note they create: that gesture makes the one
   * live-region announcement, so Slate.addNode's own "Node added" stays quiet.
   */
  public announcedByCreator = false;
  private _svgViewboxTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private _dragEndTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private _previewViewboxTimeoutId: ReturnType<typeof setTimeout> | null = null;

  /**
   * Creates a new diagram node.
   *
   * Nodes support two mutually exclusive content types: text content (default)
   * and SVG content (when `options.svgContent` is set). The node is created
   * asynchronously — await `node.ready` before using sub-modules.
   *
   * @param options - Node configuration (position, size, shape, text, colors, etc.)
   * @param slate  - The parent Slate instance
   *
   * @example
   * ```ts
   * const node = slate.addNode({
   *   x: 100, y: 100, width: 120, height: 80,
   *   text: 'Hello', shape: 'rectangle', backgroundColor: '#4ecdc4'
   * });
   * await node.ready;
   * node.setRotation(45);
   * ```
   */
  constructor(options: NodeOptions, slate: Slate) {
    this.id = options.id || newNoteId();
    this.slate = slate;


    // Default options
    this.options = {
      x: 50,
      y: 50,
      width: 100,
      height: 60,
      text: "Node",
      fontSize: DEFAULT_NOTE_STYLE.fontSize,
      fontFamily: DEFAULT_NOTE_STYLE.fontFamily,
      fontColor: DEFAULT_NOTE_STYLE.fontColor,
      textOpacity: 1,
      textXAlign: "center",
      textYAlign: "middle",
      backgroundColor: DEFAULT_NOTE_STYLE.backgroundColor,
      borderColor: DEFAULT_NOTE_STYLE.borderColor,
      borderWidth: DEFAULT_NOTE_STYLE.borderWidth,
      allowDrag: true,
      isLocked: false,
      shape: "rectangle",
      isCategory: false,
      // The style bar leaves a control off a note whose flag is false.
      showMenu: true,
      showColorTab: true,
      showTextTab: true,
      showAITab: true,
      showShapeTab: true,
      showImageTab: true,
      showEffectTab: true,
      allowMenu: true,
      allowContext: true,
      rotate: {
        rotationAngle: 0,
      },
      textOffset: {
        x: 0,
        y: 0,
      },
      resizeRotate: {
        resizeEnabled: true,
        rotateEnabled: true,
        preserveAspectRatio: false,
        aroundCenter: false,
        grid: 0,
        degree: 0,
      },
      ...options,
    };
    // A path stored in canvas coordinates (v1 quick-add shapes) is drawn from its
    // own origin, so its bounds are the note's box for every reader (src/core/vectorPath.ts).
    normalizeShapeOptions(this.options);

    this.ready = new Promise<void>((resolve, reject) => {
      this._resolveReady = resolve;
      this._rejectReady = reject;
    });

    this.createAsync();
  }

  private async createAsync() {

    try {
      // Wait for viewport to be ready, then create the node
      const viewport = await this.slate.getViewportAsync();

      // Removed while waiting: drawing it now would leave a note on the canvas
      // that the slate no longer holds.
      if (this._removed) {
        this._resolveReady();
        return;
      }

      this.svgGroup = viewport.group();
      // The box a line meets (vendor utils/geometry.js boxOf): the note's shape where it is drawn in the group, at the
      // note's size, never the group's drawn box, which also holds words or a badge drawn past the shape. Every picture
      // without a canvas draws a line to the note's own box (core/slateLines.ts), so the canvas does too.
      (this.svgGroup as any).noteBox = () => {
        const { width, height } = this.options;
        const shape: any = this.resizeTarget ?? this.backgroundRect;
        // where its shape is drawn: the custom-shape resize proxy or the background (at the origin, or where a resize
        // gesture has moved it); none before the note has a size, so a line keeps the drawn box
        return width! > 0 && height! > 0 ? { x: shape?.x() || 0, y: shape?.y() || 0, width, height } : null;
      };
      // Add data-node-id attribute for test selectors
      this.svgGroup.attr('data-node-id', this.id);
      // Accessibility: make nodes focusable and readable by screen readers
      this.svgGroup.node.setAttribute("tabindex", "0");
      this.svgGroup.node.setAttribute("role", "button");
      // Miro-style: a move cursor on hover signals the node is draggable (was the
      // default arrow, which gave no affordance).
      if (this.svgGroup.node.style) this.svgGroup.node.style.cursor = "move";
      // Miro-style: reveal the connection plug-circles on hover (not just select).
      this.wireConnectionHandleHover();

      // Continue with the rest of the creation process
      this.finishCreate();
    } catch (error) {
      console.error("NODE_DEBUG: createAsync:", this.id, error);
      this._initFailed = true;
      // It still holds its lines, so a save or an undo made from here keeps them.
      this.relationships ??= new Relationships(this);
      this._rejectReady(error);
    }
  }

  private finishCreate() {
    // What the note is in an infographic: data-sb-role, -section, -slot (keys/artwork.ts).
    applyRoleAttributes(this);
    markHole(this);
    meetNote(this);

    // If svgContent is provided, use transparent background and skip default text
    const hasSvg = !!this.options.svgContent;

    if (hasSvg) {
      // Force transparent background and no stroke so resize handles still work
      this.options.backgroundColor = "none";
      this.options.borderWidth = 0;
    }

    // Create the background shape (always needed for handles)
    this.createBackground();

    // Create the text element only when no custom SVG
    if (!hasSvg) this.createText();

    // Position the node
    this.position(this.options.x!, this.options.y!);

    // A first-class artwork note (keys/artwork.ts): sanitized markup drawn at its fit, with no
    // measuring. An artwork record this renderer cannot read draws nothing, never the raw markup.
    if (this.options.svgContent && this.options.artwork) {
      drawArtwork(this);
    } else if (this.options.svgContent) {
      // Legacy svgContent (icons and shapes from before artwork notes): fitted to its measured bounds.
      const w = this.options.width!;
      const h = this.options.height!;

      // Get background rect position and match it
      const bgX = (this.backgroundRect as any).x?.() ?? 0;
      const bgY = (this.backgroundRect as any).y?.() ?? 0;

      // Store reference to nested SVG for later resizing
      this.nestedSvg = this.svgGroup.nested().size(w, h).move(bgX, bgY);
      // made again from what a shape is drawn with, never put in as markup (one that holds anything else is not drawn)
      const draw = () => {
        if (this._destroyed || !this.nestedSvg) return;
        const shape = legacySvg(this.options.svgContent, true, draw);
        if (shape) this.nestedSvg.node.append(...shape.childNodes);

        // Use SVG.js native viewbox method for proper scaling
        this._svgViewboxTimeoutId = setTimeout(() => {
          if (this._destroyed || !this.nestedSvg) return;
          const content = this.nestedSvg.children()[0] as any;
          if (content) {
            // Try to get bbox first (laid out for it if the view cull set the note aside: it measures as nothing then)
            let bb = unculled(this.svgGroup?.node, () => content.bbox());

            // If bbox is invalid, try getting path bounds from the SVG content string
            if (bb.width <= 0 || bb.height <= 0) {
              bb = this.calculatePathBounds(this.options.svgContent!, w, h);
            }

            if (bb.width > 0 && bb.height > 0) {
              // Use SVG.js native viewbox method to scale content to fit
              this.nestedSvg.viewbox(bb.x, bb.y, bb.width, bb.height);

              // Custom artwork follows the node's dimensions, so an ordinary
              // resize can stretch it. ResizeRotate uses Shift to preserve the
              // node's ratio when that is what the user wants.
              this.nestedSvg.node.setAttribute("preserveAspectRatio", "none");

            } else {
              // Fallback: set a reasonable viewbox for typical icon content
              this.nestedSvg.viewbox(0, 0, 24, 24);
              this.nestedSvg.node.setAttribute("preserveAspectRatio", "none");
            }
          }
        }, 10);
      };
      draw();
    }

    // Initialize resize/rotate functionality
    // Circles must preserve aspect ratio to stay circular
    const resizeRotateOpts = { ...this.options.resizeRotate };
    if (this.options.shape === "circle") {
      resizeRotateOpts.preserveAspectRatio = true;
    }
    this.resizeRotate = new ResizeRotate(this, resizeRotateOpts);

    // Initialize connector functionality
    this.connector = new Connector(this, this.options.connector);

    // Initialize relationships (parent-child association management)
    this.relationships = new Relationships(this);

    // Initialize images (image fill support)
    this.images = new Images(this);

    // Initialize media (a video note: poster, play button, player). The canvas entry fetches it
    // the first time a note with a video is drawn (src/core/slateParts.ts); until then a note
    // without one has no media part, and every reader asks for it with ?.
    const mediaPart = mediaNoteNow();
    if (partsBuiltIn || mediaPart) this.media = new mediaPart!.MediaNote(this);

    // Initialize editor (text editing integration)
    this.editor = new Editor(this);

    // Initialize links (URL, slate links)
    this.links = new Links(this);

    // Initialize filters (visual effects)
    this.filters = new Filters(this);

    // Initialize menu (context menu system)
    this.menu = new Menu(this);

    // Apply image if specified in options
    if (this.options.image) {
      this.images.set(
        this.options.image,
        this.options.imageOrigWidth,
        this.options.imageOrigHeight
      );
    }

    // Apply filters if specified in options
    if (this.options.filters?.vect) {
      this.filters.apply(this.options.filters.vect, "vect");
    }
    if (this.options.filters?.text) {
      this.filters.apply(this.options.filters.text, "text");
    }
    if (this.options.animations?.vect) {
      this.filters.applyAnimation(this.options.animations.vect, "vect");
    }
    if (this.options.animations?.text) {
      this.filters.applyAnimation(this.options.animations.text, "text");
    }

    // Make draggable if allowed
    if (this.options.allowDrag && !this.options.isLocked) {
      this.makeDraggable();
    }

    // Set up automatic selection behavior
    this.setupSelectionBehavior();

    // Custom render hook (executes after svgContent so it can modify nested)
    if (typeof this.options.customRender === "function") {
      this.options.customRender(this.svgGroup, this.options);
    }

    if (!hasSvg) {
      this.centerText();
    }

    // Apply initial rotation if specified in options
    if (this.options.rotate?.rotationAngle) {
      this.applyPositionAndRotation();
    }


    // Set initial accessibility label
    this.label();

    // Keep connector arrowheads above nodes (M4): a node added after existing
    // connections must not cover their arrowheads.
    try {
      (this.slate as any).markersContainer?.front?.();
    } catch (e) {
      /* noop */
    }

    // Show a link badge if this node carries a link (Miro-style indicator).
    this.updateLinkIndicator();

    // A video note draws its play button and caption over its poster.
    if (this.options.media) {
      if (this.media) this.media.render();
      else loadMediaNote().then(module => {
        if (this._destroyed || this.media) return;
        this.media = new module.MediaNote(this);
        if (this.options.media) this.media.render();
      }).catch(error => console.warn("SLATE: the video could not load", error));
    }

    // A host policy may already claim this note (cursor, focus, pointer input).
    this.applyGovernance();

    // The lines stay under the notes; a new note may make one under it a frame (core/lineLayer.ts). A document load
    // puts them right once, as it ends (Serialization.ts), not once a note.
    if (!(this.slate as any).isLoading?.()) (this.slate as any).keepLinesUnderNotes?.();

    // Signal that the node is fully created
    this._resolveReady();
  }

  /** Small "↗" badge shown on a node that has a link; clicking it follows the
   * link (Links.navigate). Rebuilt whenever the link changes (Links.set/unset).
   * Lives inside svgGroup so it tracks the node's position/size automatically.
   * A host may draw a note that opens another slate as a pile of cards instead
   * (events.linkStack, drillNav.ts), or a web link's badge outlined
   * (events.linkBadgeLook). */
  private _linkBadge?: any;
  /** The link badge's room the words were last wrapped around (linkBadgeRoom). */
  private _wrappedLinkRoom = 0;
  public updateLinkIndicator(): void {
    try {
      if (this._linkBadge) {
        this._linkBadge.remove();
        this._linkBadge = undefined;
      }
      const link: any = this.options.link;
      if (!link?.show || !link.data) return;
      const w = this.options.width || 0;
      const h = this.options.height || 0;
      const R = 12;
      const { cx, cy } = linkBadgeCenter(
        String(
          this.options.shape && this.options.shape !== "custom"
            ? this.options.shape
            : this.options.vectorPath || "rectangle"
        ),
        w,
        h,
        Boolean(this.nestedSvg),
        R,
        typeof this.isCustomShape === "function" && this.isCustomShape() ? this.textArea() : null
      );
      const events: any = (this.slate as any)?.options?.events ?? {};
      const ask = (fn: any): string => {
        try {
          const v = typeof fn === "function" ? fn({ ...link }) : null;
          return typeof v === "string" ? v.trim() : "";
        } catch (e) {
          return "";
        }
      };
      // A note that opens another slate may be drawn as the top card of a pile (events.linkStack), in place of
      // the dot; the pile is the link then (same name, keys and clicks). Its drawing waits for its first use.
      let stack = 0;
      try {
        const s: any = events.linkStack?.({ ...link }, this);
        stack = Math.max(0, Math.min(3, Math.round(Number(typeof s === "number" ? s : s?.depth) || 0)));
      } catch (e) {
        stack = 0;
      }
      let outline = false;
      try {
        outline = !stack && events.linkBadgeLook?.({ ...link }) === "outline";
      } catch (e) {
        outline = false;
      }
      const badge = this.svgGroup.group();
      badge.node.setAttribute("class", "node-link-badge");
      badge.node.setAttribute("style", "cursor:pointer");
      // A link a keyboard reaches and a screen reader names; Enter follows it.
      badge.node.setAttribute("role", "link");
      badge.node.setAttribute("tabindex", "0");
      badge.node.setAttribute("aria-label", ask(events.linkLabel) || "Open link");
      if (stack) {
        import("./drillNav")
          .then((m) => {
            if (this._linkBadge === badge) m.drawLinkStack(badge, this.options as any, stack);
          })
          .catch(() => {});
      } else {
        // An outlined badge (a web link, when the host asks) is smaller and quieter than the solid one.
        const D = outline ? 9 : R;
        // The target is bigger than the dot when the host asks (a finger on a phone), and never under 24 px.
        let hit = R;
        try {
          hit = Math.max(R, Number(events.linkHitRadius?.()) || R);
        } catch (e) {
          hit = R;
        }
        if (hit > D) {
          badge.circle(hit * 2).move(cx - hit, cy - hit).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" });
        }
        badge
          .circle(D * 2)
          .move(cx - D, cy - D)
          .fill(outline ? "#fff" : "#2d6cdf")
          .stroke({ color: outline ? "#2d6cdf" : "#fff", width: 1.5 });
        // Raw <text> so x/y/anchor apply directly (SVG.js text() wraps a tspan
        // that ignores them, mispositioning the glyph).
        const NS = "http://www.w3.org/2000/svg";
        const glyph = document.createElementNS(NS, "text");
        glyph.setAttribute("x", String(cx));
        glyph.setAttribute("y", String(cy));
        glyph.setAttribute("text-anchor", "middle");
        glyph.setAttribute("dominant-baseline", "central");
        glyph.setAttribute("font-family", "sans-serif");
        glyph.setAttribute("font-size", outline ? "11" : "15");
        glyph.setAttribute("font-weight", "bold");
        glyph.setAttribute("fill", outline ? "#2d6cdf" : "#fff");
        glyph.setAttribute("pointer-events", "none");
        glyph.textContent = ask(events.linkGlyph).slice(0, 2) || "↗";
        badge.node.appendChild(glyph);
        if (outline) badge.node.setAttribute("data-link-look", "outline");
      }
      // Activate the badge on real user clicks. We CANNOT rely on the native
      // `click` event: the node's drag machinery captures the pointer on
      // pointerdown, so the browser never synthesizes a `click` on the badge — a
      // real click would silently do nothing. Instead, stop the pointerdown from
      // starting a node drag/select, and navigate on pointerup. A `click` handler
      // is kept for programmatic/synthetic dispatch and accessibility, deduped by
      // timestamp so a browser that DOES synthesize click won't double-navigate.
      let lastNav = 0;
      const activate = (e: any) => {
        e.stopPropagation();
        e.preventDefault?.();
        const now =
          typeof performance !== "undefined" ? performance.now() : Date.now();
        if (now - lastNav < 350) return;
        lastNav = now;
        this.links?.navigate(e);
      };
      badge.on("pointerdown", (e: any) => {
        e.stopPropagation();
      });
      badge.on("pointerup", activate);
      badge.on("click", activate);
      badge.on("keydown", (e: any) => {
        if (e.key === "Enter" || e.key === " ") activate(e);
      });
      this._linkBadge = badge;
    } catch (e) {
      /* noop — badge is non-critical decoration */
    }
    // The words wrap again when the badge's room changed (a link set or taken away, a pile drawn in its place).
    try {
      const room = this.linkBadgeRoom();
      if (room !== this._wrappedLinkRoom && this.textElement && this.options.text) {
        this._wrappedLinkRoom = room;
        this.renderWrappedText(this.options.text);
        this.centerText();
      }
      this._wrappedLinkRoom = room;
    } catch (e) {
      /* the words stay as drawn */
    }
  }

  private createBackground() {

    const {
      width,
      height,
      backgroundColor,
      borderColor,
      borderWidth,
      borderStyle,
      borderOpacity,
      shape,
      vectorPath,
      opacity,
    } = this.options;

    // Build stroke options. borderStyle → dasharray uses the shared mapping so
    // the app's symbol styles ('-', '.', '--.') survive a reload (deserialize).
    const strokeOpts: { color: string; width: number; dasharray?: string; opacity?: number } = { color: borderColor!, width: borderWidth! };
    void borderStyle; // consumed via borderDashArray()
    const dash = this.borderDashArray();
    if (dash !== "none") {
      strokeOpts.dasharray = dash;
    }
    if (borderOpacity !== undefined) {
      strokeOpts.opacity = borderOpacity;
    }

    // Try to resolve a named shape or vector path
    const shapeDef = resolveShapePath(shape, vectorPath);

    if (shapeDef) {
      // Render as SVG path — use a nested SVG with viewBox for proper scaling
      const nested = this.svgGroup
        .nested()
        .size(width!, height!);

      // Shapes occupy the complete node bounds and therefore stretch during a
      // normal resize. A circle is the exception: its resize contract keeps it
      // square, and `meet` also protects malformed legacy dimensions.
      const shapeName = String(vectorPath || shape || "").toLowerCase();
      if (shapeName !== "circle") {
        nested.node.setAttribute("preserveAspectRatio", "none");
      }

      // A size-aware shape (a rounded rectangle) is drawn at the node's own
      // size in its pixel space, so its corners keep their radius at any size.
      const sized = shapePathAt(shapeDef, width!, height!);
      const pathEl = nested
        .path(sized ? sized.path : shapeDef.path)
        .fill(backgroundColor!)
        .stroke(strokeOpts);
      if (sized) {
        try {
          // Its border is drawn whole (not half clipped at the box's edge), as
          // a native rect's is.
          nested.node.setAttribute("overflow", "visible");
        } catch (e) {
          /* noop */
        }
      }

      // A custom outline: its holes follow the fill rule, its border is the
      // width the person set (not scaled by the stretch), and the half of the
      // border outside the path bounds is not clipped by the viewBox.
      if (this.isCustomShape()) {
        try {
          pathEl.node.setAttribute("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero");
          pathEl.node.setAttribute("vector-effect", "non-scaling-stroke");
          nested.node.setAttribute("overflow", "visible");
        } catch (e) {
          /* noop */
        }
      }

      // Compute viewBox from the actual path bounds (handles absolute-coordinate paths from v1)
      nested.viewbox((sized || shapeDef).viewBox);
      if (!sized) {
        try {
          // A note the view cull set aside measures as nothing: laid out for the measure.
          const bb = unculled(this.svgGroup?.node, () => pathEl.bbox());
          if (bb.width > 0 && bb.height > 0) nested.viewbox(bb.x, bb.y, bb.width, bb.height);
        } catch {
          /* the shape's own viewBox stays */
        }
      }

      if (opacity !== undefined) {
        pathEl.opacity(opacity);
      }

      // Store the nested SVG as backgroundRect for compatibility
      // The nested element is used for bbox calculations and selection handles
      this.backgroundRect = nested as any;
      wearFilterInside(nested, pathEl);
      // The inner path carries fill/stroke — style it (not the nested wrapper).
      this.contentPath = pathEl;
      // Tag it so the connector geometry can attach to the ACTUAL outline (not
      // the bounding box) for vector shapes.
      try {
        pathEl.node.setAttribute("data-node-background-path", "1");
        // SVG-content nodes draw their actual artwork in a second nested SVG.
        // Do not advertise this invisible background path as their connector
        // outline; geometry will select the artwork path instead.
        if (!this.options.svgContent) {
          pathEl.node.setAttribute("data-shape-path", "1");
        }
      } catch (e) {
        /* noop */
      }
      // svg.resize.js can't resize a nested <svg> target — its point()/bbox()
      // map to the child viewBox space, so corner-drags produce ~0 delta and the
      // shape won't resize. Give path shapes a transparent same-size <rect> as
      // the select/resize target; setSize() syncs the nested svg on each resize
      // frame. pointer-events:none so it never intercepts clicks/drags (the shape
      // path + svgGroup handle those); the select/resize handles are their own
      // layer and don't need the target to be interactive.
      try {
        this.resizeTarget = (this.svgGroup as any)
          .rect(width!, height!)
          .fill({ color: "#000", opacity: 0 })
          .stroke({ width: 0 })
          .move(0, 0);
        this.resizeTarget.node.setAttribute("data-resize-proxy", "1");
        this.resizeTarget.node.style.pointerEvents = "none";
      } catch (e) {
        /* noop */
      }
    } else {
      // Unknown shapes retain the compatibility rectangle fallback. All
      // registered primitives and custom shapes use the path pipeline above.
      this.contentPath = undefined;
      switch (shape) {
        case "circle": {
          const radius = Math.min(width!, height!) / 2;
          this.backgroundRect = this.svgGroup
            .circle(radius * 2)
            .fill(backgroundColor!)
            .stroke(strokeOpts);
          break;
        }
        case "ellipse":
          this.backgroundRect = this.svgGroup
            .ellipse(width!, height!)
            .fill(backgroundColor!)
            .stroke(strokeOpts);
          break;
        default: // rectangle
          this.backgroundRect = this.svgGroup
            .rect(width!, height!)
            .fill(backgroundColor!)
            .stroke(strokeOpts)
            .radius(4);
          break;
      }

      if (opacity !== undefined) {
        this.backgroundRect.opacity(opacity);
      }
    }

    // Re-apply the fill gradient-aware — the chained .fill() above set the raw
    // string, so a v1 "colorA-colorB" gradient would have rendered black.
    if (backgroundColor && String(backgroundColor).includes("-")) {
      this.applyShapeFill(this.contentPath ?? this.backgroundRect, backgroundColor);
    }
    // A note gradient, elevation or glow (keys/paint.ts) is drawn on the new shape.
    refreshNotePaint(this);

  }

  /**
   * Change the node's shape at runtime (U5). `shape` may be a named shape or a
   * raw SVG path string. Removes the old shape element, re-renders the new one
   * behind the text/content, and re-binds selection so resize/rotate follow the
   * new shape. No-op for SVG-content nodes.
   */
  public setShape(shape: string, vectorPath?: string): void {
    if (!this.svgGroup || this.nestedSvg) return; // SVG-content nodes have no shape
    const wasSelected =
      !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      if (wasSelected) this.resizeRotate.disable();
    } catch (e) {
      /* noop */
    }
    try {
      // An animated shape sits in an animation host <g> (core/Animations.ts): drop both.
      removeWithAnimationHost(this.backgroundRect);
    } catch (e) {
      /* noop */
    }
    this.backgroundRect = undefined as any;
    this.contentPath = undefined;
    try {
      this.resizeTarget?.remove?.();
    } catch (e) {
      /* noop */
    }
    this.resizeTarget = undefined;

    this.options.shape = shape;
    // Sync vectorPath to THIS shape change (default it to `shape` when no explicit
    // vectorPath is given). Two things matter here:
    //  1. It must never be a STALE value — a leftover vectorPath (e.g. the default
    //     node's "rectangle") would override the new shape via resolveShapePath()
    //     and render the OLD one ("I changed the shape but it stayed a rectangle").
    //  2. It must REFLECT the current shape — the app's Shape tab reads
    //     options.vectorPath to highlight the active swatch, so clearing it left the
    //     tab unable to show which shape is selected after a change.
    // Defaulting to `shape` satisfies both: vectorPath always equals the current
    // shape (never stale), and the pane can read it. (resolveShapePath prioritizes
    // vectorPath, but it now holds the same value as `shape`, so the render is
    // identical.)
    this.options.vectorPath = vectorPath ?? shape;
    normalizeShapeOptions(this.options);
    if (shape !== "custom") {
      delete this.options.fillRule;
      delete this.options.textBox;
      delete this.options.shapeRef;
    }

    this.createBackground();
    // The picture was on the shape just removed: drawn again on the new one, in its proportions.
    this.images?.update();
    // The new shape keeps the note's shape effect (a card's drop shadow, a sticky's post-it shadow): it was on the
    // element just removed.
    try {
      if (this.options.filters?.vect) this.filters?.apply(this.options.filters.vect, "vect");
    } catch (e) {
      /* noop */
    }
    // Keep the shape behind the text and any other content.
    try {
      (this.backgroundRect as any)?.back?.();
    } catch (e) {
      /* noop */
    }
    // A note that keeps moving (pulse, breathe, rotate) moves in its new shape; an entrance is not played again.
    const moves = this.options.animations?.vect;
    if (moves && getAvailableAnimations()[moves]?.isInfinite) this.filters?.applyAnimation(moves, "vect");
    try {
      this.centerText();
    } catch (e) {
      /* noop */
    }
    this.applyPositionAndRotation();
    // Re-bind resize/rotate + handles to the new shape via the orchestrator.
    try {
      if (wasSelected) this.slate?.updateSelectionResizeRotate?.();
    } catch (e) {
      /* noop */
    }
  }

  private createText() {

    const { text, fontSize, fontFamily, fontColor, fontStyle, textOpacity } =
      this.options;

    this.textElement = this.svgGroup.text(this.wrapTextToWidth(text!)).font({
      family: drawnFamily(fontFamily!),
      size: fontSize!,
      fill: fontColor!,
      opacity: textOpacity!,
    });

    // Use SVG native text anchoring for reliable centering
    this.textElement.attr({
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      'font-style': fontStyle || null,
      'font-weight': textWeight(this.options.fontWeight),
    });
    // Letter spacing, tabular figures and line height (keys/type.ts).
    applyTypeAttributes(this.textElement, this.options as any);
    // SVG.js lays its lines out again (rebuild: each line 1.3 x its own size below the last)
    // whenever the text's x or font size is set, as centerText does: the paragraph styles'
    // spacing goes back on after it.
    this.textElement.on("rebuild", () => this.applyLineStyles());
    this.applyLineStyles();

    this.centerText();
    const height = this.options.height;
    this.fitHeightToText();
    this.wordsDrawn(height, this.options.height);
  }

  /**
   * After its words are drawn: grown to fit them (from `height`), the host is told (events.onNotesSettled); drawn before
   * their font was here, they are fitted again once it is. That code (core/noteSettle.ts) is its own chunk, fetched when
   * a note is first drawn. `drawn`: the height a note had once first drawn.
   */
  private wordsDrawn(height = this.options.height, drawn?: number): void {
    import("./noteSettle").then((m) => m.noteDrawn(this, height, fontWait, drawn), () => {});
  }

  /**
   * Apply the node's fill opacity (options.opacity) to the shape element. Mirrors
   * what createBackground does on load, for the edit path (color pane opacity
   * slider), which otherwise only updated options.
   */
  public applyOpacity(): void {
    const el: any = this.contentPath ?? this.backgroundRect;
    if (!el?.opacity) return;
    // Taken away (undefined), the fill is drawn solid again: the old value is never left on the shape.
    if (this.options.opacity !== undefined) el.opacity(this.options.opacity);
    else el.node?.removeAttribute?.("opacity");
    // (a filter cuts a see-through shape's border, shapeFilter.ts)
    const rect: any = this.backgroundRect;
    rect?.attr?.("filter", rect.attr("filter"));
  }

  /** What setNoteOpacity has drawn the whole note at (1 when it has never been called). */
  private _noteOpacity = 1;

  /**
   * Draw the whole note (its fill, border, words, picture and link badge) at an opacity, for this screen only: never
   * saved, sent or undone. 0 hides it from the pointer and from a screen reader as well; 1 is the note as drawn. A host
   * shows a note to one person (a predict-then-reveal answer, workshops/learnRules.ts). `duration` fades to it.
   */
  public setNoteOpacity(value: number, options: { duration?: number } = {}): void {
    const to = Math.min(1, Math.max(0, Number.isFinite(value) ? value : 1));
    const from = this._noteOpacity;
    this._noteOpacity = to;
    const group: any = this.svgGroup?.node;
    if (!group) return;
    const hidden = to === 0;
    group.toggleAttribute?.("aria-hidden", hidden);
    if (hidden) group.setAttribute("pointer-events", "none");
    else group.removeAttribute("pointer-events");
    // Hidden, it leaves the tab order; shown again, it takes back the place it had (a note is focusable: tabindex 0).
    if (hidden && !group.hasAttribute("data-hidden-tabindex")) {
      group.setAttribute("data-hidden-tabindex", group.getAttribute("tabindex") ?? "");
      group.setAttribute("tabindex", "-1");
    } else if (!hidden && group.hasAttribute("data-hidden-tabindex")) {
      const had = group.getAttribute("data-hidden-tabindex");
      group.removeAttribute("data-hidden-tabindex");
      if (had) group.setAttribute("tabindex", had);
      else group.removeAttribute("tabindex");
    }
    const set = () => { if (to === 1) group.removeAttribute("opacity"); else group.setAttribute("opacity", String(to)); };
    const duration = Math.max(0, Number(options.duration) || 0);
    if (duration && from !== to && typeof group.animate === "function") {
      group.animate([{ opacity: from }, { opacity: to }], { duration, easing: "ease-out" });
    }
    set();
  }

  /** The opacity setNoteOpacity drew the note at. */
  public get noteOpacity(): number {
    return this._noteOpacity;
  }

  /**
   * Re-apply font (size / family / color / opacity) from options to the text
   * element and re-center for alignment. The text pane sends font changes via
   * onNodeTextChanged; without this they only updated options, never the render.
   */
  public applyTextStyle(): void {
    if (!this.textElement) return;
    const { fontSize, fontFamily, fontColor, fontStyle, textOpacity } =
      this.options;
    this.textElement.font({
      family: drawnFamily(fontFamily!),
      size: fontSize!,
      fill: fontColor!,
      opacity: textOpacity!,
    });
    this.textElement.attr("font-style", fontStyle || null);
    this.textElement.attr("font-weight", textWeight(this.options.fontWeight));
    applyTypeAttributes(this.textElement, this.options as any);
    // Re-wrap with the new font metrics — a larger font fits fewer words per line,
    // so without this the text would overflow the node after a size change.
    if (this.options.text) {
      this.renderWrappedText(this.options.text);
    }
    this.centerText();
    this.wordsDrawn();
  }

  /**
   * Where a dragged note goes for a pointer that has moved (dx, dy) world units
   * since the press: from its pre-drag position, snapped to the grid and to its
   * neighbors when those are on. Sets options.x/y and returns the effective delta,
   * which group siblings follow. A pointer that has hardly moved (within
   * CLICK_SLOP on both axes) is a click, not a drag: the note keeps its pre-drag
   * position, unsnapped, and the delta is zero. Snapping a click moved a note that
   * was not on the grid (a library copy's title jumped 6 units), and that jump
   * counted as a move: an undo step and a save for a click.
   */
  private placeFromDragDelta(dx: number, dy: number, event?: any): { dx: number; dy: number } {
    const from = this.preDragPosition ?? { x: this.options.x ?? 0, y: this.options.y ?? 0 };
    const still = Math.abs(dx) <= Node.CLICK_SLOP && Math.abs(dy) <= Node.CLICK_SLOP;
    Node.dragFrom(this, from, !still);
    for (const sib of this._groupDragSiblings) Node.dragFrom(sib.node, sib, !still);
    if (still) {
      this.options.x = from.x;
      this.options.y = from.y;
      this.guide?.hide?.(this);
      return { dx: 0, dy: 0 };
    }
    const x = from.x + dx;
    const y = from.y + dy;
    // The guides snap to the notes it lines up with (snap to objects) and to the grid (snap to grid), and show where it
    // lines up; until their chunk arrives, only the grid snaps (a no-op unless slate.grid.snapToGrid is on).
    const at = this.guide?.place?.(this, x, y, event) ?? this.slate.grid?.snapPoint?.(x, y) ?? { x, y };
    this.options.x = at.x;
    this.options.y = at.y;
    return { dx: at.x - from.x, dy: at.y - from.y };
  }

  /**
   * Word-wrap `text` to the node's inner width, returning it with newlines
   * inserted at break points (SVG.js renders one tspan per line). Explicit
   * newlines are preserved; a single word longer than the width stays on its own
   * line rather than being split mid-word. Falls back to a character estimate
   * when canvas measurement isn't available.
   */
  /**
   * Fraction of the bounding box usable for text, by shape. Tapering shapes
   * (diamond, triangle, star) have a much smaller INSCRIBED area than their
   * bounding box, so text laid out to the full width spills past the angled
   * edges (e.g. a diamond's usable width is roughly half its bbox). Rectangles
   * use the full box. Applied to BOTH wrap width and fit scale so text wraps +
   * shrinks to stay inside the actual shape, not just its bounding rect.
   */
  /**
   * A custom outline (a shape from slateboxjs/shapes): `shape: "custom"` with
   * a raw path and at least one of the options every writer stores with it
   * (fillRule, textBox, shapeRef). Older raw-path notes (quick-add shapes,
   * theme outlines, icons, comments, v1 "custom" icon notes) carry none of
   * them and keep their old behaviour: grow to fit text, the inset text box,
   * the scaled border.
   */
  public isCustomShape(): boolean {
    const o = this.options;
    if (o.shape !== "custom") return false;
    if (!/^[Mm]/.test(String(o.vectorPath || "").trim())) return false;
    return o.fillRule === "evenodd" || o.fillRule === "nonzero" || o.textBox !== undefined || !!o.shapeRef;
  }

  /**
   * Where text sits, in node pixels. A custom outline uses its stored text box
   * (or one measured once from its path); a named shape keeps its centred
   * inset; anything else gets the full box.
   */
  public textArea(): { x: number; y: number; w: number; h: number; custom: boolean } {
    const width = this.options.width || 100;
    const height = this.options.height || 60;
    if (this.isCustomShape()) {
      let box = this.options.textBox;
      if (box === undefined) {
        const path = String(this.options.vectorPath || this.options.shape || "");
        if (!measuredTextBoxes.has(path)) measuredTextBoxes.set(path, shapeTextBox(path, this.options.fillRule || "nonzero"));
        box = measuredTextBoxes.get(path);
      }
      // No calm area found: keep text to the middle half.
      const b = box && [box.x, box.y, box.w, box.h].every((v) => typeof v === "number" && Number.isFinite(v)) ? box : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
      return this.insetArea({ x: b.x * width, y: b.y * height, w: b.w * width, h: b.h * height, custom: true });
    }
    const inset = this.shapeTextInset();
    // A link's badge sits in the top-right corner: the words keep clear of it, on both sides so centred words stay centred.
    const room = this.linkBadgeRoom();
    return this.insetArea({ x: (width * (1 - inset)) / 2 + room, y: (height * (1 - inset)) / 2, w: width * inset - 2 * room, h: height * inset, custom: false });
  }

  /**
   * The room (node pixels, each side) a link's badge takes from a corner-badged note's words: none without a shown
   * link, for artwork, for a pile drawn in place of the badge (a drill link), or on a note too narrow to give any.
   */
  private linkBadgeRoom(): number {
    const link: any = this.options.link;
    if (!link?.show || !link.data || this.nestedSvg) return 0;
    if ((this._linkBadge as any)?.node?.hasAttribute?.("data-link-stack")) return 0;
    const shape = String(this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle").toLowerCase();
    if (!cornerBadged(shape)) return 0;
    return (this.options.width || 0) >= 140 ? 28 : 0;
  }

  /**
   * The box text is placed in: a custom outline's text area, otherwise the
   * whole box; either one narrowed by options.textInset.
   */
  private placeArea(): { x: number; y: number; w: number; h: number } {
    const area = this.textArea();
    if (area.custom) return area;
    return this.insetArea({ x: 0, y: 0, w: this.options.width || 100, h: this.options.height || 60, custom: false });
  }

  /** An area narrowed by the note's text inset (each side a share of the area). */
  private insetArea<T extends { x: number; y: number; w: number; h: number }>(a: T): T {
    const t = this.textInsetSides();
    // Each side is at most 0.45, so at least a tenth of the area is left.
    const sx = 1 - t.left - t.right;
    const sy = 1 - t.top - t.bottom;
    return { ...a, x: a.x + a.w * t.left, y: a.y + a.h * t.top, w: a.w * sx, h: a.h * sy };
  }

  /** The note's text inset (options.textInset), each side clamped to 0-0.45. */
  private textInsetSides(): { left: number; right: number; top: number; bottom: number } {
    const t: any = this.options.textInset || {};
    const side = (v: unknown) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.min(0.45, Math.max(0, n)) : 0;
    };
    return { left: side(t.left), right: side(t.right), top: side(t.top), bottom: side(t.bottom) };
  }

  private shapeTextInset(): number {
    const shape = String(this.options.shape || "rectangle").toLowerCase();
    if (shape.includes("diamond")) return 0.6;
    if (shape.includes("triangle")) return 0.55;
    if (shape.includes("star")) return 0.5;
    if (shape.includes("ellipse") || shape.includes("circle")) return 0.82;
    return 1;
  }

  /** Which paragraph each drawn line belongs to, when the note styles its paragraphs (textLines). */
  private _lineParas: number[] | null = null;
  /** How far the drawn lines after the first reach below it (the sum of their dy). */
  private _textExtraHeight: number | null = null;

  /** The note's paragraph styles (options.textLines), or null when it has none that style anything. */
  private lineStylesOf(): Array<{ fontSize?: number; color?: string; weight?: string } | null> | null {
    const list: any = (this.options as any).textLines;
    if (!Array.isArray(list)) return null;
    return list.some((item) => item && typeof item === "object") ? list : null;
  }

  /** Draw the words wrapped to the note, then style each paragraph's lines (textLines). */
  private renderWrappedText(text: string): void {
    if (!this.textElement) return;
    this.textElement.text(this.wrapTextToWidth(text));
    this.applyLineStyles();
  }

  /**
   * Give each drawn line its paragraph's size, colour and weight (textLines), and space
   * the lines by their own sizes (1.3 x the size when both are the same, SVG.js's
   * leading). Each line is placed by the baseline the text uses for its alignment, so the
   * step from one line to the next is measured where that baseline sits: top-aligned
   * text hangs each line from its top (the step is the line above's height and a gap),
   * bottom-aligned text sits on the alphabetic baseline (the line above's descent and
   * this line's ascent), centred text is placed by each line's middle (half of each).
   */
  private applyLineStyles(): void {
    this.baselineLines();
    this._textExtraHeight = null;
    const styles = this.lineStylesOf();
    const paras = this._lineParas;
    if (!this.textElement || !styles || !paras) return;
    const spans = Array.from(this.textElement.node.querySelectorAll?.("tspan") ?? []) as SVGTSpanElement[];
    if (spans.length !== paras.length) return;
    const base = Number(this.options.fontSize) || 14;
    const sizes = paras.map((p) => Number(styles[p]?.fontSize) || base);
    const align = this.options.textYAlign;
    const step = (above: number, line: number) =>
      align === "top" ? 1.2 * above + 0.1 * line : align === "bottom" ? 0.35 * above + 0.95 * line : 0.65 * above + 0.65 * line;
    let extra = 0;
    spans.forEach((span, j) => {
      const style = styles[paras[j]];
      if (style?.fontSize) span.setAttribute("font-size", String(style.fontSize));
      if (style?.color && loadsNothing(style.color)) span.setAttribute("fill", style.color);
      if (style?.weight) span.setAttribute("font-weight", style.weight);
      if (j > 0) {
        const dy = step(sizes[j - 1], sizes[j]);
        span.setAttribute("dy", String(Math.round(dy * 100) / 100));
        extra += dy;
      }
    });
    this._textExtraHeight = extra;
  }

  /**
   * Each drawn line carries the text's baseline itself. Chromium and Firefox pass dominant-baseline from the text to its
   * lines; WebKit (Safari on every iPhone, iPad and Mac) does not, so there each line sat on its alphabetic baseline: a
   * centred label about a third of its size too high, a top-aligned one about 0.8 of it, through its note's top. The
   * lines' own value is what Chromium already drew from the text, so nothing moves there; it goes into exports with them.
   */
  private baselineLines(): void {
    const text = this.textElement?.node, baseline = text?.getAttribute?.("dominant-baseline");
    if (!baseline) return;
    for (const line of Array.from(text.querySelectorAll("tspan")) as Element[]) line.setAttribute("dominant-baseline", baseline);
  }

  private wrapTextToWidth(text: string): string {
    (this as any)._textFitScale = 1;
    if (!text) return text;
    const maxWidth = Math.max(24, this.textArea().w - 14);
    const fontSize = this.options.fontSize || 14;
    const fontFamily = drawnFamily(this.options.fontFamily || "sans-serif");
    let ctx: any = null;
    try {
      const canvas =
        (this as any)._measureCanvas ||
        ((this as any)._measureCanvas = document.createElement("canvas"));
      ctx = canvas.getContext("2d");
      if (ctx) ctx.font = canvasFont(this.options, fontSize, fontFamily);
    } catch (e) {
      ctx = null;
    }
    // Letter spacing adds its width after every character (keys/type.ts).
    const tracking = letterSpacingOf(this.options) * fontSize;
    const styles = this.lineStylesOf();
    if (styles) {
      // Each paragraph wraps at its own size and weight; remember which paragraph each drawn line is.
      const out: string[] = [];
      const paras: number[] = [];
      let scale = 1;
      String(displayText(text, this.options.textTransform)).split("\n").forEach((para, i) => {
        const style = styles[i];
        const size = Number(style?.fontSize) || Number(fontSize) || 14;
        const bold = (style?.weight ?? this.options.fontWeight) === "bold";
        if (ctx) ctx.font = `${bold ? "bold " : ""}${size}px ${fontFamily}`;
        const paraTracking = letterSpacingOf(this.options) * size;
        const measureAt = (s: string) => (ctx ? ctx.measureText(s).width : s.length * size * 0.55) + paraTracking * Array.from(s).length;
        const wrapped = para.trim() ? wrapWords(para, maxWidth, measureAt) : { lines: [""], scale: 1 };
        scale = Math.min(scale, wrapped.scale);
        for (const line of wrapped.lines) {
          out.push(line);
          paras.push(i);
        }
      });
      (this as any)._textFitScale = scale;
      this._lineParas = paras;
      return out.join("\n");
    }
    this._lineParas = null;
    const measure = (s: string) =>
      (ctx ? ctx.measureText(s).width : s.length * fontSize * 0.55) + tracking * Array.from(s).length;
    // A text transform changes the characters drawn, never the stored text.
    text = displayText(text, this.options.textTransform);
    // Words wrap between words; a word too wide for the line stays whole and the text shrinks to
    // fit it (fitTextToNode), so "Categories" is never drawn as "Categor / ies". Only a URL breaks
    // after its slashes and dots, and only an absurdly long code is cut into letters (wrapText.ts).
    const wrapped = wrapWords(text, maxWidth, measure);
    (this as any)._textFitScale = wrapped.scale;
    return wrapped.text;
  }

  /**
   * Its width and height are meant, so its words do not change them: on a slate with a real size always, and for a note
   * given solid values unless its words are being typed (`typed`).
   */
  public sizeMeant(typed = false): boolean {
    const o: any = this.options;
    return !!this.slate?.options?.space3d?.mmPerUnit || (!typed && ["solidKind", "solidThickness", "solidDepth", "solidBase"].some((key) => o[key] != null));
  }

  /**
   * Grow the node's height so wrapped text fits inside it (Miro-style: nodes
   * grow to fit typed content). Only ever grows — never shrinks — to avoid
   * jumpiness when text is removed. Derived from the text, so it's re-applied on
   * load without needing to be persisted separately. No-op in headless tests
   * where getBBox is unavailable.
   */
  private fitHeightToText(typed = false): void {
    if (!this.textElement || this.nestedSvg || this.sizeMeant(typed)) return;
    // Growing a custom outline would distort it: its text shrinks to fit instead. A page is the size it says. Words on a
    // page are fitted, and the note grown, by the edit that changes them (design/content.ts), never by being drawn.
    if (this.isCustomShape() || this.options.page || this.options.pageId || this.options.textFit) return;
    const g = this.svgGroup?.node;
    if (g?.hasAttribute?.(CULLED)) return unculled(g, () => this.fitHeightToText(typed));
    let textHeight = 0;
    try {
      textHeight = (this.textElement.node as any).getBBox?.()?.height || 0;
    } catch (e) {
      return;
    }
    if (!textHeight) return;
    // Text that will shrink to fit a long word (wrapTextToWidth) needs only its shrunk height.
    const fitScale = Math.min(1, Math.max(0.3, Number((this as any)._textFitScale) || 1));
    const needed = Math.ceil(textHeight * fitScale) + 14; // vertical padding
    if (needed > (this.options.height || 0) + 1) {
      this.setSize(this.options.width || 100, needed);
    }
  }

  /** Position the text element within the background shape based on alignment settings. */
  public centerText() {
    // Skip if no text element (e.g., when using SVG content)
    if (!this.textElement) return;

    // Options can arrive from paths that skip v1NodeToV2 (direct addNode,
    // collab packages, option patches); never read a v1 measurement as a nudge.
    normalizeLegacyTextOffset(this.options);

    const { textXAlign, textYAlign, textOffset } = this.options;

    // Get the background shape's position within the group
    const shapeX = (this.backgroundRect as any).x?.() ?? 0;
    const shapeY = (this.backgroundRect as any).y?.() ?? 0;

    // Since text-anchor="middle" and dominant-baseline="central",
    // we position the text at the CENTER of the shape and SVG handles the rest
    // A custom outline places text in its text area; other shapes use the box.
    // Either is narrowed by the note's text inset.
    const area = this.placeArea();
    const left = shapeX + area.x;
    const top = shapeY + area.y;
    const areaW = area.w;
    const areaH = area.h;
    let x = left + areaW / 2 + (textOffset?.x || 0);
    let y = top + areaH / 2 + (textOffset?.y || 0);

    // Horizontal alignment adjustments
    switch (textXAlign) {
      case "left":
        x = left + 5 + (textOffset?.x || 0);
        this.textElement.attr('text-anchor', 'start');
        break;
      case "right":
        x = left + areaW - 5 + (textOffset?.x || 0);
        this.textElement.attr('text-anchor', 'end');
        break;
      default: // center
        this.textElement.attr('text-anchor', 'middle');
        break;
    }

    // Vertical alignment adjustments
    switch (textYAlign) {
      case "top":
        y = top + 5 + (textOffset?.y || 0);
        this.textElement.attr('dominant-baseline', 'hanging');
        break;
      case "bottom":
        y = top + areaH - 5 + (textOffset?.y || 0);
        this.textElement.attr('dominant-baseline', 'auto');
        break;
      default: // middle
        this.textElement.attr('dominant-baseline', 'central');
        break;
    }

    // Multi-line text: SVG.js stacks tspans downward from the first line, so the
    // block's extra lines hang below y. Bottom moves the block up by all of them,
    // so the last line ends at the bottom edge; middle by half, to stay centred.
    const lineCount =
      this.textElement.node.querySelectorAll?.("tspan")?.length || 1;
    if (lineCount > 1 && textYAlign !== "top") {
      const extra = this._textExtraHeight ?? (lineCount - 1) * textLineHeight(this.options.fontSize, lineHeightOf(this.options));
      y -= textYAlign === "bottom" ? extra : extra / 2;
    }

    // Use x/y attributes directly for proper text-anchor behavior
    this.textElement.attr({ x, y });
    this.baselineLines();

    // Miro-style auto-fit: if the text (at its set fontSize) doesn't fit the node,
    // scale it down so it stays INSIDE the shape instead of spilling out. The
    // stored fontSize is untouched — only the rendered size shrinks — so the user's
    // choice is preserved and restored when the node is made large enough.
    this.fitTextToNode();
    contentNow()?.drawWords(this);
  }

  /**
   * Shrink the rendered text to fit within the node bounds (Miro shape behavior).
   * Applies a uniform scale transform about the text's aligned edge; never grows
   * beyond 1 (the set size) and never shrinks below a readable floor.
   */
  private fitTextToNode(): void {
    if (!this.textElement || this.nestedSvg) return;
    // A note the view cull set aside (core/viewCull.ts) measures as nothing: it is laid out for the measure.
    const g = this.svgGroup?.node;
    if (g?.hasAttribute?.(CULLED)) return unculled(g, () => this.fitTextToNode());
    const t = this.textElement as any;
    // Clear any prior fit-scale so we measure the NATURAL text size.
    try {
      t.attr("transform", null);
    } catch (e) {
      return;
    }
    let bb: any;
    try {
      bb = (t.node as any).getBBox();
    } catch (e) {
      return;
    }
    if (!bb || bb.width <= 0 || bb.height <= 0) return;
    // Inset for tapering shapes (diamond/triangle/star/ellipse) so the text is
    // scaled to the inscribed area, not the bounding box — otherwise it spills
    // past the angled edges.
    const area = this.textArea();
    const availW = area.w - 12; // horizontal padding
    const availH = area.h - 10; // vertical padding
    if (availW <= 0 || availH <= 0) return;
    let scale = Math.min(availW / bb.width, availH / bb.height);
    if (scale >= 0.999) return; // already fits — leave at full size
    scale = Math.max(scale, 0.3); // don't shrink to unreadable
    // Scale about the edge the text is aligned to (its centre when centred), so
    // Left, Right, Top and Bottom text stays flush with its edge as it shrinks.
    const { textXAlign, textYAlign } = this.options;
    const gcx = textXAlign === "left" ? bb.x : textXAlign === "right" ? bb.x + bb.width : bb.x + bb.width / 2;
    const gcy = textYAlign === "top" ? bb.y : textYAlign === "bottom" ? bb.y + bb.height : bb.y + bb.height / 2;
    try {
      t.attr(
        "transform",
        `translate(${gcx} ${gcy}) scale(${scale.toFixed(
          4
        )}) translate(${-gcx} ${-gcy})`
      );
    } catch (e) {
      /* noop */
    }
  }

  private makeDraggable() {
    // Use svg.draggable.js to make the group draggable
    (this.svgGroup as any).draggable();

    // A governed note that may not move never starts a drag, and on a view-only
    // slate no note does. (Its press still selects it, and still reaches an open
    // text editor.) A cancelled drag leaves the gesture unclaimed, so on a
    // view-only slate a finger or the mouse on a note pans the canvas instead
    // (PanZoom). Checked per gesture: access can change while the slate is open.
    this.svgGroup.on("beforedrag.node", (event: any) => {
      // A secondary press (right button, pen barrel, a Mac's Control-press) is the context menu's: it never drags
      // the note. svg.draggable starts on its own mousedown, so the pointerdown guard below does not reach it.
      const secondary = isSecondaryPress(event.detail?.event);
      const slate: any = this.slate;
      // A governed note may say it moves on a view-only slate too (viewOnlyMove: a learner's answer chip).
      const learnerMove = Boolean(slate.movesWhileViewOnly?.(this));
      const viewOnly = Boolean(slate.isReadOnly?.()) && !learnerMove;
      const governance = viewOnly ? null : this.slate.governanceOf?.(this);
      // A host may hold a note still (events.nodeCapabilities) without governing it.
      if (!secondary && !viewOnly && !governance && slate.capabilitiesOf?.(this)?.canMove !== false) return;
      if (
        secondary ||
        viewOnly ||
        !governance?.capabilities.canMove ||
        slate.options?.enabled === false ||
        (slate.isCommentOnly?.() && !learnerMove)
      ) {
        event.preventDefault?.();
        // svg.draggable cancels the press of a note it is about to drag, so a click
        // never moves keyboard focus onto a note. A note that may not be dragged
        // gets the same press: otherwise focus would land on it and stay there
        // while the person selects and moves other notes.
        const press = event.detail?.event;
        if (press?.type === "mousedown" && !this.editor?.isInlineEditing?.()) {
          press.preventDefault?.();
        }
      }
    });

    // Add event listeners for drag events with proper namespacing
    this.svgGroup.on("dragstart.node", (event: any) => {
      debugLog("DRAG_DEBUG: Drag started on", this.id);

      // Pressed again before the drag that just ended was settled: this one settles it when it ends (settleAfterDrag).
      clearTimeout(this._dragEndTimeoutId!);
      this._dragEndTimeoutId = null;

      // A finger the system takes away (a call, the notification shade, an edge swipe) ends in touchcancel, which
      // svg.draggable does not listen for: the drag ends there as a drop, so it never stays open.
      const h = event.detail?.handler;
      this._unlost?.();
      if (h?.endDrag && event.detail.event?.type === "touchstart") {
        const lost = (e: Event) => this._governed || h.endDrag(e);
        addEventListener("touchcancel", lost, true);
        this._unlost = () => removeEventListener("touchcancel", lost, true);
      }

      // Selection behavior - ensure this node is selected when drag starts
      const isCurrentlySelected = this.slate.getSelectedNodes().includes(this);

      // Check for multi-select modifier keys from the original pointer/mouse event.
      // Shift is included for Miro parity (shift-click adds to the selection), the
      // same modifier MultiSelection uses for additive rect-select.
      const origEvt = event.detail?.event || event;
      const isMultiSelect =
        origEvt?.ctrlKey || origEvt?.metaKey || origEvt?.shiftKey;

      if (!isCurrentlySelected) {
        // Select this node (respect Ctrl/Meta for multi-select)
        this.slate.selectNodes([this], isMultiSelect);
      }

      this.isDragging = true;

      // The drag-to-connect plug handles and resize/rotate are put away once the
      // note actually moves (see hideHandlesForDrag in dragmove), not on the
      // press: a click on a selected note is a drag that never moves, and putting
      // them away then made them blink and left a click on a plug in the next
      // moment with nothing to hit.
      (this.slate as any)._moving = null;

      // Store the transform at drag start so we can calculate drag delta later
      const transform = this.svgGroup.transform();
      this.preDragTransform = {
        translateX: transform.translateX || 0,
        translateY: transform.translateY || 0
      };

      // CRITICAL: Store the actual position using this.options which is the stored logical position
      // Don't use svgGroup.x() which returns transformed bbox for rotated groups
      // Don't use backgroundRect.bbox() which returns local coords (0,0) relative to group
      this.preDragPosition = {
        x: this.options.x ?? 0,
        y: this.options.y ?? 0
      };
      // Capture the pointer position so dragmove can position the node from the
      // pointer delta (world units) rather than svg.draggable's child-move,
      // which distorts under a group rotation.
      this._dragStartPointer = this.pointerFromDragEvent(event);

      // A governed note is dragged under its host's policy, never as part of a group.
      this._groupDragSiblings = [];
      const governance = this.slate.governanceOf?.(this);
      if (governance) this.beginGovernedDrag(governance.policy, event);
      else try {
        // Fetch the alignment guides on the first drag; a drag that never ended leaves no guides behind.
        (guides ||= import("./alignGuides").then((m) => (guides = m), () => (guides = 0))).end?.(this);
        const selected: Node[] = this.slate.getSelectedNodes?.() || [];
        if (selected.length > 1 && selected.includes(this)) {
          for (const other of selected) {
            if (other === this) continue;
            // A locked note, or one its host holds still, stays where it is (Slate.mayMove).
            if ((this.slate as any).mayMove?.(other) === false) continue;
            this._groupDragSiblings.push({
              node: other,
              x: other.options.x ?? 0,
              y: other.options.y ?? 0,
            });
          }
        }
      } catch (e) {
        /* noop */
      }
      debugLog("DRAG_DEBUG: Stored pre-drag transform:", this.preDragTransform, "position:", this.preDragPosition);

      // Resize/rotate is put away for the drag once the note moves (see
      // hideHandlesForDrag); the selection system brings it back on drag end.
      // Hide the cog during drag; it re-shows at the new spot on drag end.
      this.hideNodeCog();
    });

    this.svgGroup.on("dragend.node", (event: any) => {
      debugLog("DRAG_DEBUG: Drag ended on", this.id);
      this.putBack();

      if (this._governed) {
        const drag = this._governed;
        const ptr = this.pointerFromDragEvent(event);
        const point = ptr ? this.slate.clientToWorld(ptr) : drag.last?.point ?? drag.startWorld;
        const gesture: DragGesture = {
          clientX: ptr?.x ?? drag.last?.gesture.clientX ?? drag.startClient.x,
          clientY: ptr?.y ?? drag.last?.gesture.clientY ?? drag.startClient.y,
          pointerType: drag.pointerType,
        };
        this.finishGovernedDrag(drag, { point, gesture });
        return;
      }

      // options.x/y were kept current by the controlled dragmove handler
      // (pointer delta in world units), so no box math is needed here. As a
      // fallback for environments that fire dragend without any dragmove, apply
      // the final pointer delta if we have one.
      const ptr = this.pointerFromDragEvent(event);
      if (ptr && this._dragStartPointer && this.preDragPosition) {
        const zoom = this.slate.getZoom?.() || 1;
        const fdx = (ptr.x - this._dragStartPointer.x) / zoom;
        const fdy = (ptr.y - this._dragStartPointer.y) / zoom;
        // The FINAL (persisted) position, snapped like every dragmove frame: this
        // is the value that broadcasts + saves. A click (no real pointer travel)
        // keeps the note where it was, unsnapped (see placeFromDragDelta).
        const { dx: feffDx, dy: feffDy } = this.placeFromDragDelta(fdx, fdy, event);
        // Finalize group siblings with the same (snapped) delta.
        for (const sib of this._groupDragSiblings) {
          sib.node.options.x = sib.x + feffDx;
          sib.node.options.y = sib.y + feffDy;
          sib.node.applyPositionAndRotation();
        }
      }

      this.guide?.end?.(this);
      // Capture the moved group before clearing pre-drag state.
      const movedSiblings = this._groupDragSiblings;
      this._groupDragSiblings = [];

      // One ordinary note dropped where a host takes notes (a workshop's lane): the host
      // makes it its own, or refuses it and the note glides back. Either way this drop
      // is not a move of the drawing.
      if (!movedSiblings.length && this.preDragPosition && ptr) {
        const from = { ...this.preDragPosition };
        const moved = Math.abs((this.options.x ?? 0) - from.x) > 0.5 || Math.abs((this.options.y ?? 0) - from.y) > 0.5;
        const verdict = moved ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(ptr), from) : null;
        if (verdict) {
          this.preDragTransform = null;
          this.preDragPosition = null;
          this._dragStartPointer = null;
          if (verdict === "refused") {
            // The outline and plugs come back where the note comes to rest, not where it was let go.
            this.position(from.x, from.y, () => this.reframeAfterGlide(), undefined, prefersReducedMotion() ? 0 : 180);
          }
          if (this.isOnSlate()) this.settleAfterDrag();
          else this.isDragging = false;
          return;
        }
      }
      // Several ordinary notes dropped together: the host takes them all, or refuses them
      // and every one glides back to where it started.
      if (movedSiblings.length && this.preDragPosition && ptr) {
        const from = { ...this.preDragPosition };
        const moved = Math.abs((this.options.x ?? 0) - from.x) > 0.5 || Math.abs((this.options.y ?? 0) - from.y) > 0.5;
        const starts = [from, ...movedSiblings.map((s) => ({ x: s.x, y: s.y }))];
        const verdict = moved ? this.slate.offerFreeGroupDrop?.([this, ...movedSiblings.map((s) => s.node)], this.slate.clientToWorld(ptr), starts) : null;
        if (verdict) {
          this.preDragTransform = null;
          this.preDragPosition = null;
          this._dragStartPointer = null;
          if (verdict === "refused") {
            const glide = prefersReducedMotion() ? 0 : 180;
            this.position(from.x, from.y, () => this.reframeAfterGlide(), undefined, glide);
            for (const s of movedSiblings) if (s.node.isOnSlate()) s.node.position(s.x, s.y, undefined, undefined, glide);
          }
          if (this.isOnSlate()) this.settleAfterDrag();
          else this.isDragging = false;
          return;
        }
      }

      // Did the node (or any group sibling) ACTUALLY move? A pure click fires
      // dragstart+dragend with a zero delta; broadcasting onNodesMove then records
      // a no-op undo snapshot, so every click became an undo step and undo felt
      // broken. Only broadcast when something really moved. When we can't tell
      // (no pre-drag position captured), broadcast to be safe.
      const startPos = this.preDragPosition;
      const EPS = 0.5;
      const curX = this.options.x ?? 0;
      const curY = this.options.y ?? 0;
      const primaryMoved =
        !startPos ||
        Math.abs(curX - startPos.x) > EPS ||
        Math.abs(curY - startPos.y) > EPS;
      const siblingMoved = movedSiblings.some(
        (s) =>
          Math.abs((s.node.options.x ?? 0) - s.x) > EPS ||
          Math.abs((s.node.options.y ?? 0) - s.y) > EPS
      );
      const actuallyMoved = primaryMoved || siblingMoved;

      // Clear pre-drag state
      this.preDragTransform = null;
      this.preDragPosition = null;
      this._dragStartPointer = null;

      // Re-assert the canonical model: children at local origin, group transform
      // carrying position (+ rotation).
      this.applyPositionAndRotation();

      // Notify the host app of the completed move (v1 package shape) — include
      // every node that moved as part of a group drag so they sync + persist.
      // Skipped for a zero-distance drag (a click) so undo isn't polluted.
      if (actuallyMoved) {
        this.slate.broadcast?.("onNodesMove", {
          nodeOptions: [
            v2NodeToV1(this.options),
            ...movedSiblings.map((s) => v2NodeToV1(s.node.options)),
          ],
        });
        // Dropped on a page, or off it (design/view.ts).
        this.slate.pages?.dropped();
        // Where the notes came to rest decides what frames what: a frame dropped round notes goes
        // behind them, a note dropped on a frame comes in front of it (core/frameLayer.ts).
        (this.slate as any).keepFramesBehind?.({ persist: true });
      }

      this.settleAfterDrag();
    });

    // Controlled drag: position the node from the POINTER delta in world units,
    // preserving rotation, instead of svg.draggable's default child-move (which
    // is computed in the group's rotated local frame → the node flies wildly
    // when a rotated node is dragged). We preventDefault to suppress the default
    // move and drive the transform ourselves via applyPositionAndRotation.
    this.svgGroup.on("dragmove.node", (event: any) => {
      this.isDragging = true;
      this.hideHandlesForDrag();
      // Raised on this screen only once it is really a drag (past a click's few pixels, never on a press, which would
      // end the pointer's capture and the browser's own click): a person always sees what they hold.
      const at = this.pointerFromDragEvent(event), from = this._dragStartPointer;
      if (!this._lifted && at && from && Math.hypot(at.x - from.x, at.y - from.y) > 5) this.liftForDrag();
      if (this._governed) {
        // The engine places a governed note from the pointer itself (see
        // beginGovernedDrag); svg.draggable must not also move its children.
        event.preventDefault?.();
        return;
      }
      const ptr = this.pointerFromDragEvent(event);
      if (ptr && this._dragStartPointer && this.preDragPosition) {
        event.preventDefault?.();
        const zoom = this.slate.getZoom?.() || 1;
        const dx = (ptr.x - this._dragStartPointer.x) / zoom;
        const dy = (ptr.y - this._dragStartPointer.y) / zoom;
        // Snap the primary node (grid, neighbors), then move group siblings by the
        // SNAPPED delta so a multi-selection keeps its relative layout instead of
        // each node snapping independently.
        const { dx: effDx, dy: effDy } = this.placeFromDragDelta(dx, dy, event);
        this.applyPositionAndRotation();
        // A single ordinary note: a host may show what dropping it here would do.
        if (!this._groupDragSiblings.length) this.slate.offerFreeMove?.(this, this.slate.clientToWorld(ptr));
        // Group move: shift every other selected node by the same (snapped) delta.
        for (const sib of this._groupDragSiblings) {
          sib.node.options.x = sib.x + effDx;
          sib.node.options.y = sib.y + effDy;
          sib.node.applyPositionAndRotation();
        }
      }
    });
  }

  /**
   * After any drag (ordinary or governed) ends: tell a drag from a click, keep the
   * note selected, and put its handles back at the new position.
   */
  /**
   * A selected note glided back to where its drag began (a host refused the drop): its outline,
   * handles and plugs are drawn again round where it now is.
   */
  private reframeAfterGlide(): void {
    if (this._destroyed || !this.isOnSlate()) return;
    if (!this.slate.getSelectedNodes().includes(this)) return;
    this.slate.updateSelectionResizeRotate?.();
  }

  private settleAfterDrag(governed = false): void {
    {
      // The selection as the press ended. The note's handles stay usable through
      // a click (they are put away only once a drag moves), so the person can
      // press one of them, and create and select a connected note, before this
      // runs: a selection made since then is theirs and is not taken back.
      const selectedAtRelease = this.slate.getSelectedNodes().slice();
      // Small delay to distinguish drag from click - reduced for better responsiveness
      this._dragEndTimeoutId = setTimeout(() => {
        (this.slate as any)?.frameGestureEnd?.("drag");
        if (this._destroyed) return;
        // A host may remove its governed note the moment a drop is decided (a new
        // model arrives, the workshop is detached). A removed note is not selected.
        if (governed && !this.isOnSlate()) return;
        this.isDragging = false;

        const selectedNow = this.slate.getSelectedNodes();
        const reselected =
          selectedNow.length !== selectedAtRelease.length ||
          selectedNow.some((node, i) => node !== selectedAtRelease[i]);
        if (reselected && !selectedNow.includes(this)) {
          this.slate.notifyNodeChanged(this);
          return;
        }

        // Ensure the dragged node remains selected after drag
        const isCurrentlySelected = this.slate
          .getSelectedNodes()
          .includes(this);

        if (!isCurrentlySelected) {
          this.slate.selectNodes([this], false);
        } else {
          // Re-enable resize/rotate since drag is complete
          this.slate.updateSelectionResizeRotate();
        }

        // Notify slate of node position change (for BirdsEye refresh)
        this.slate.notifyNodeChanged(this);

        // The plug handles, hidden for the drag, came back with the selection
        // above, at the node's NEW position; unselected they wait for a hover.
        // (native-workshop-hardening.spec.ts and note-pressed-again.spec.ts know this wait by its exact 10 ms, and the glide's
        // by its 400: change one, change it there too.)
      }, 10); // Reduced from 50ms to 10ms
    }
  }

  // ─── Governed drags (host drag policy) ─────────────────────────────

  /** Whether this note is still one of the slate's notes (remove() does not mark it destroyed). */
  private isOnSlate(): boolean {
    return (this.slate as any)?.nodes?.one?.(this.id) === this;
  }

  /**
   * Show what a host policy allows on this note: a grab cursor on a note that may
   * be dragged, a plain one on a note that may not, and no pointer input, focus or
   * accessibility role at all on decoration. Ordinary notes are left untouched.
   */
  public applyGovernance(): void {
    const el = this.svgGroup?.node as (SVGGElement & ElementCSSInlineStyle) | undefined;
    if (!el?.setAttribute) return;
    const governance = this.slate?.governanceOf?.(this) ?? null;
    if (!governance) {
      if (!this._governanceApplied) return;
      this._governanceApplied = false;
      el.removeAttribute("data-governed");
      el.removeAttribute("data-no-connect");
      el.removeAttribute("aria-hidden");
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      if (el.style) {
        el.style.cursor = "move";
        el.style.pointerEvents = "";
      }
      return;
    }
    this._governanceApplied = true;
    const caps = governance.capabilities;
    el.setAttribute(
      "data-governed",
      !caps.canSelect ? "decoration" : caps.canMove ? "movable" : "fixed"
    );
    if (caps.canConnect) el.removeAttribute("data-no-connect");
    else el.setAttribute("data-no-connect", "1");
    if (caps.canSelect) {
      el.removeAttribute("aria-hidden");
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
    } else {
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("tabindex");
      el.removeAttribute("role");
    }
    if (el.style) {
      el.style.cursor = !caps.canSelect ? "" : caps.canMove ? caps.cursor ?? "grab" : "default";
      el.style.pointerEvents = caps.canSelect ? "" : "none";
    }
    if (!caps.canConnect) this.hideConnectionHandles();
  }

  /** The press that may become a governed drag. Nothing is asked of the policy yet. */
  private beginGovernedDrag(policy: DragPolicy, event: any): void {
    const source = event?.detail?.event ?? event;
    const client = this.pointerFromDragEvent(event) ?? { x: 0, y: 0 };
    const pointerType: "mouse" | "touch" =
      typeof source?.type === "string" && source.type.indexOf("touch") === 0 ? "touch" : "mouse";
    const cancel = (reason: DragCancelReason) => this.cancelGovernedDrag(reason);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Only a drag that is actually under way swallows Escape.
      if (!this._governed?.started) return;
      e.preventDefault();
      e.stopPropagation();
      cancel("escape");
    };
    const onPointerCancel = () => cancel("pointercancel");
    const onTouchCancel = () => cancel("touchcancel");
    const onBlur = () => cancel("blur");
    // The pointer is followed here, from the browser's own move events, and not from
    // svg.draggable's dragmove: that compares positions in the note's own frame,
    // which the note following the pointer keeps changing, and so drops a move
    // whenever two in a row cover the same distance. The note would then sit one
    // step behind a pointer that has stopped (at an edge, to pan the canvas).
    const onPointerMove = (e: Event) => {
      if (this._governed) this.moveGovernedDrag(this._governed, e);
    };
    const moveEvent = pointerType === "touch" ? "touchmove" : "mousemove";
    window.addEventListener(moveEvent, onPointerMove, true);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("blur", onBlur);
    // A finger reports cancellation as touchcancel; a mouse or pen as pointercancel.
    if (pointerType === "touch") window.addEventListener("touchcancel", onTouchCancel, true);
    else window.addEventListener("pointercancel", onPointerCancel, true);
    // A finger's events keep going to the element it first touched. A board redraws a held
    // card's words, which takes that element out of the page: its later touchmove and
    // touchend then reach nothing on the window, so the card stopped following the finger
    // and was never dropped. Once the element is out of the page they are taken from it.
    const touched: EventTarget | null = pointerType === "touch" && typeof source?.target?.addEventListener === "function" ? source.target : null;
    const handler = event?.detail?.handler;
    const lost = (fn: (e: Event) => void) => (e: Event) => { if (!(e.currentTarget as any)?.isConnected) fn(e); };
    const onLostMove = lost(onPointerMove);
    const onLostEnd = lost((e) => (typeof handler?.endDrag === "function" ? handler.endDrag(e) : cancel("touchcancel")));
    const onLostCancel = lost(onTouchCancel);
    touched?.addEventListener("touchmove", onLostMove);
    touched?.addEventListener("touchend", onLostEnd);
    touched?.addEventListener("touchcancel", onLostCancel);
    this._governed = {
      policy,
      origin: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      grabbed: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      startClient: client,
      startWorld: this.slate.clientToWorld(client),
      pointerType,
      started: false,
      refused: false,
      frame: 0,
      pan: 0,
      last: null,
      stopListening: () => {
        window.removeEventListener(moveEvent, onPointerMove, true);
        window.removeEventListener("keydown", onKey, true);
        window.removeEventListener("blur", onBlur);
        window.removeEventListener("touchcancel", onTouchCancel, true);
        window.removeEventListener("pointercancel", onPointerCancel, true);
        touched?.removeEventListener("touchmove", onLostMove);
        touched?.removeEventListener("touchend", onLostEnd);
        touched?.removeEventListener("touchcancel", onLostCancel);
      },
    };
    (this.slate as any)._governedDragNode = this;
  }

  private moveGovernedDrag(drag: GovernedDrag, event: any): void {
    const ptr = this.pointerFromDragEvent(event);
    if (!ptr || drag.refused) return;
    const gesture: DragGesture = { clientX: ptr.x, clientY: ptr.y, pointerType: drag.pointerType };
    if (!drag.started) {
      const travelled = Math.hypot(ptr.x - drag.startClient.x, ptr.y - drag.startClient.y);
      if (travelled < GOVERNED_DRAG_THRESHOLD) return;
      let allowed = true;
      try {
        allowed = drag.policy.onStart?.(this, drag.startWorld, gesture) !== false;
      } catch (error) {
        threw("onStart", error);
        allowed = false;
      }
      if (!allowed) {
        drag.refused = true;
        return;
      }
      drag.started = true;
      // Its handles and plug dots stay where it was: away with them until it rests. (The drag library, which tells an
      // ordinary note that it moves, says nothing of a note the engine moves itself.)
      // ... nor does a note it is carried across show its plug dots (revealConnHandlesOnHover): left showing, they
      // would stay behind when that note glides aside, where the next press meant for it would hit them.
      (this.slate as any)._moving = this;
      // The drag library sees no move of a note that already followed the pointer, so its dragmove never raises this one.
      this.liftForDrag();
      this.slate.disableNodeResizeRotate(this);
      // Caught while gliding to a slot (settling after a drop, closing up behind
      // another card): the glide stops here, the note follows the pointer from
      // where it is, and a refusal sends it on to where it was going.
      const glide = this._glide;
      drag.grabbed = { x: this.options.x ?? 0, y: this.options.y ?? 0 };
      if (glide) {
        this._glide = null;
        drag.origin = { x: glide.x, y: glide.y };
      } else {
        drag.origin = { ...drag.grabbed };
      }
      if (this.svgGroup.node.style) this.svgGroup.node.style.cursor = "grabbing";
    }
    this.followGovernedPointer(drag, gesture);
    this.panWhileHeldNearEdge(drag);
  }

  /** Put the held note under the pointer and let the policy know where it is. */
  private followGovernedPointer(drag: GovernedDrag, gesture: DragGesture): void {
    // World coordinates, so the note stays under the pointer through a pan or zoom
    // made while it is held.
    const point = this.slate.clientToWorld({ x: gesture.clientX, y: gesture.clientY });
    this.options.x = drag.grabbed.x + (point.x - drag.startWorld.x);
    this.options.y = drag.grabbed.y + (point.y - drag.startWorld.y);
    this.applyPositionAndRotation();
    try {
      (this.slate as any).markersContainer?.front?.();
    } catch (e) {
      /* noop */
    }
    drag.last = { point, gesture };
    if (!drag.frame && typeof drag.policy.onMove === "function") {
      drag.frame = requestAnimationFrame(() => {
        drag.frame = 0;
        if (this._governed !== drag || !drag.last) return;
        try {
          drag.policy.onMove!(this, drag.last.point, drag.last.gesture);
        } catch (error) {
          threw("onMove", error);
        }
      });
    }
  }

  /**
   * How fast the canvas should pan (CSS pixels a second, each axis) for a note held
   * at `gesture`: nothing in the middle of the visible canvas, faster the nearer the
   * pointer is to an edge. An edge only pulls once the pointer has travelled toward
   * it, so a note that starts beside an edge can be carried away from it in peace.
   */
  private edgePanVelocity(drag: GovernedDrag, gesture: DragGesture): { x: number; y: number } {
    const rect = this.slate.element?.getBoundingClientRect?.();
    if (!rect || typeof window === "undefined") return { x: 0, y: 0 };
    const left = Math.max(rect.left, 0);
    const top = Math.max(rect.top, 0);
    const right = Math.min(rect.right, window.innerWidth || rect.right);
    const bottom = Math.min(rect.bottom, window.innerHeight || rect.bottom);
    const zone = Math.min(EDGE_PAN_ZONE, (right - left) / 4, (bottom - top) / 4);
    if (!(zone > 0)) return { x: 0, y: 0 };
    const pull = (distance: number) => {
      if (distance >= zone) return 0;
      const depth = Math.min(1, (zone - distance) / zone);
      return depth * depth * EDGE_PAN_SPEED;
    };
    const dx = gesture.clientX - drag.startClient.x;
    const dy = gesture.clientY - drag.startClient.y;
    return {
      x: (dx > 0 ? pull(right - gesture.clientX) : 0) - (dx < 0 ? pull(gesture.clientX - left) : 0),
      y: (dy > 0 ? pull(bottom - gesture.clientY) : 0) - (dy < 0 ? pull(gesture.clientY - top) : 0),
    };
  }

  /**
   * While a governed note is held near an edge of the visible canvas, pan the canvas
   * toward that edge so the note can be carried to a place that started off screen.
   * The note stays under the pointer and the policy hears each step as a move.
   */
  private panWhileHeldNearEdge(drag: GovernedDrag): void {
    if (drag.pan || !drag.started || !drag.last || typeof requestAnimationFrame === "undefined") return;
    if ((this.slate as any)?.capabilitiesOf?.(this)?.edgePan === false) return;
    const resting = this.edgePanVelocity(drag, drag.last.gesture);
    if (!resting.x && !resting.y) return;
    let before = performance.now();
    const step = () => {
      drag.pan = 0;
      if (this._governed !== drag || !drag.started || !drag.last || this._destroyed) return;
      const now = performance.now();
      const seconds = Math.min(64, now - before) / 1000;
      before = now;
      const velocity = this.edgePanVelocity(drag, drag.last.gesture);
      if (!velocity.x && !velocity.y) return;
      const zoom = this.slate.getZoom?.() || 1;
      this.slate.panBy({ x: (velocity.x * seconds) / zoom, y: (velocity.y * seconds) / zoom });
      this.followGovernedPointer(drag, drag.last.gesture);
      drag.pan = requestAnimationFrame(step);
    };
    drag.pan = requestAnimationFrame(step);
  }

  /**
   * End a governed drag. With `release` the policy rules on the drop; without it
   * the drag was cancelled, which is a refusal. Either way nothing is broadcast:
   * the host persists what it accepted.
   */
  private finishGovernedDrag(
    drag: GovernedDrag,
    release: { point: WorldPoint; gesture: DragGesture } | null,
    reason: DragCancelReason = "host"
  ): void {
    this.putBack();
    this._governed = null;
    if ((this.slate as any)._governedDragNode === this) (this.slate as any)._governedDragNode = null;
    drag.stopListening();
    if (drag.frame && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(drag.frame);
    drag.frame = 0;
    if (drag.pan && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(drag.pan);
    drag.pan = 0;
    this.preDragTransform = null;
    this.preDragPosition = null;
    this._dragStartPointer = null;

    // The selection outline and handles come back once the note has come to rest,
    // so they never sit where it was dropped while it glides to its place.
    let rested = false;
    const rest = () => {
      if (rested || this._destroyed) return;
      rested = true;
      // Caught again before it came to rest: that press brings them back when it ends.
      if (this._governed) return;
      // The host may have removed this note while it was gliding to its place.
      if (!this.isOnSlate()) return;
      if (this.svgGroup?.node?.style && this._governanceApplied) {
        this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab";
      }
      this.settleAfterDrag(true);
    };
    // No glide for people who ask their system for less motion: the note is simply
    // where it belongs.
    const still = prefersReducedMotion();
    if (drag.started) {
      let verdict: DragVerdict = { accept: false };
      if (release) {
        try {
          verdict = drag.policy.onEnd(this, release.point, release.gesture) ?? { accept: false };
        } catch (error) {
          threw("onEnd", error);
        }
      } else {
        try {
          drag.policy.onCancel?.(this, reason);
        } catch (error) {
          threw("onCancel", error);
        }
      }
      // The policy may have removed this note while deciding.
      if (!this._destroyed && this.slate.nodes?.one?.(this.id) === this) {
        if (verdict.accept) {
          if (verdict.settle) this.position(verdict.settle.x, verdict.settle.y, rest, undefined, still ? 0 : 160);
          else rest();
        } else {
          this.position(drag.origin.x, drag.origin.y, rest, undefined, still ? 0 : 180);
        }
        // Should the glide be interrupted, the note must still stop being "dragged".
        setTimeout(rest, 400);
      }
    } else {
      // A press that never became a drag never moved the note, so there is nothing
      // to put back (and a note pressed while gliding to its slot keeps gliding).
      rest();
    }
  }

  /**
   * Abandon the governed drag in progress on this note, as a refusal: the note
   * glides back to where it started and the policy's onCancel runs.
   */
  public cancelGovernedDrag(reason: DragCancelReason = "host"): boolean {
    const drag = this._governed;
    if (!drag) return false;
    // svg.draggable is still tracking the pointer for this gesture; stop it and
    // re-arm it for the next press.
    try {
      svgOff(window as any, "mousemove.drag");
      svgOff(window as any, "touchmove.drag");
      svgOff(window as any, "mouseup.drag");
      svgOff(window as any, "touchend.drag");
      (this.svgGroup as any).remember?.("_draggable")?.init(true);
    } catch (e) {
      /* noop */
    }
    this.finishGovernedDrag(drag, null, reason);
    return true;
  }

  /**
   * Extract the pointer position in client coordinates from an svg.draggable
   * event (or a raw DOM event). svg.draggable exposes the source event at
   * event.detail.event; touch events carry it under touches/changedTouches.
   */
  private pointerFromDragEvent(event: any): { x: number; y: number } | null {
    const src = event?.detail?.event ?? event;
    if (!src) return null;
    const pt =
      src.touches?.[0] ?? src.changedTouches?.[0] ?? src;
    if (typeof pt.clientX === "number" && typeof pt.clientY === "number") {
      return { x: pt.clientX, y: pt.clientY };
    }
    return null;
  }

  /**
   * Where a drag of a note starts (`from`). Until the hand really moves it, that is wherever the note is: a glide, or
   * someone else, may be moving it, and a press alone leaves it to them. From then on the hand has it, and a glide ends.
   */
  private static dragFrom(note: Node, from: { x: number; y: number; moved?: boolean }, moves: boolean): void {
    if (!from.moved) {
      from.x = note.options.x ?? 0;
      from.y = note.options.y ?? 0;
      from.moved = moves;
    }
    const glide = note._glide;
    if (!from.moved || !glide) return;
    note._glide = null;
    glide.done?.();
  }

  public position(
    x: number,
    y: number,
    callback?: () => void,
    easing?: any,
    duration?: number
  ) {
    const startX = this.options.x ?? x;
    const startY = this.options.y ?? y;
    this.options.x = x;
    this.options.y = y;

    const canAnimate =
      !!duration &&
      duration > 0 &&
      typeof requestAnimationFrame !== "undefined" &&
      typeof performance !== "undefined" &&
      (startX !== x || startY !== y);

    // A move ends the glide it finds, and whoever waited for that glide is told when the note arrives. (An instant
    // move to where the note is already gliding, as when a board is drawn again, lets it glide on.)
    const was = this._glide;
    let done = callback;
    if (was && (canAnimate || was.x !== x || was.y !== y)) {
      this._glide = null;
      if (was.done) done = () => { was.done!(); callback?.(); };
    }

    if (canAnimate) {
      // Where this glide is heading: what a save, an undo step and an export keep meanwhile (serializeNode). Only the
      // newest glide moves the note, and a drag that catches it on the way stops it.
      const glide = { x, y, done };
      this._glide = glide;
      // The plug dots a passing pointer brought up do not glide along: left behind, they would take the next press.
      this.releaseConnHover();
      // Tween options.x/y and re-apply the group transform each frame. We do NOT
      // use svg.js animate().move(): that animates the shape's CHILDREN in the
      // group's local frame, so on a ROTATED node the movement is computed
      // through the rotation and the node flies wildly before landing (seen on
      // the mirrored/collab canvas). Driving applyPositionAndRotation() keeps
      // rotation intact and moves the node in a straight world-space line.
      const t0 = performance.now();
      const step = () => {
        if (this._destroyed || !this.svgGroup || this._glide !== glide) return;
        const p = Math.min(1, (performance.now() - t0) / (duration as number));
        // easeInOutQuad
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        this.options.x = startX + (x - startX) * e;
        this.options.y = startY + (y - startY) * e;
        this.applyPositionAndRotation();
        if (p < 1) {
          // A note selected while it glides (a card made from a dropped note is
          // selected on its way into its slot) takes its outline along.
          if (this.isSelected()) this.resizeRotate?.syncOverlay?.();
          // Plug dots live in a canvas-wide group: dots it shows go with it, never left where it was.
          if (this.connectionHandlesVisible) this.updateConnectionHandlePositions();
          requestAnimationFrame(step);
        } else {
          this.options.x = x;
          this.options.y = y;
          this.applyPositionAndRotation();
          this._glide = null;
          done?.();
          this.refreshSelectionDecorations();
        }
      };
      requestAnimationFrame(step);
    } else {
      // Move immediately (translate + rotate composed)
      this.applyPositionAndRotation();
      done?.();
      this.refreshSelectionDecorations();
    }
  }

  /** Whether this note is part of its slate's selection. */
  private isSelected(): boolean {
    return !!(this.slate as any)?.selectedNodes?.includes?.(this);
  }

  /** Bring the node to the front of the SVG z-order. */
  /**
   * Raise this node to the top of the SVG z-order. When `persist` is true
   * (deliberate "bring to front"), it broadcasts + records an undo step. Pass
   * false for the transient raise on pointer-down/drag-start so a plain click
   * doesn't persist a z-order change or pollute the undo stack.
   */
  public toFront(persist = true) {
    const slate: any = this.slate;
    // The raise of a note being pressed or dragged: a frame is not raised over the notes it holds
    // (core/frameLayer.ts); any other note comes to the top of the drawing.
    if (!persist) {
      if (!slate.holdsNotes?.(this)) this.svgGroup.front();
      return;
    }
    this.svgGroup.front();
    // The slate saves notes in list order, so the list carries the z-order.
    (this.slate.nodes as any)?.reorder?.(this.id, "front");
    slate.keepFramesBehind?.();
    this.slate.broadcast?.("onNodeToFront", { id: this.id });
  }

  /** Send the node to the back of the SVG z-order. */
  public toBack(persist = true) {
    this.svgGroup.back();
    const slate: any = this.slate;
    // A note sent back stays in front of any frame that holds it (core/frameLayer.ts).
    if (persist) (this.slate.nodes as any)?.reorder?.(this.id, "back");
    slate.keepFramesBehind?.({ list: persist });
    // A note at the back is under the lines only while it frames a note above it (core/lineLayer.ts).
    slate.keepLinesUnderNotes?.();
    if (!persist) return;
    this.slate.broadcast?.("onNodeToBack", { id: this.id });
  }

  /**
   * Comment-count badge (Miro-style): a small count bubble at the node's
   * top-right corner. NON-destructive — it lives in the node's SVG group (so it
   * tracks pan/zoom/position/rotation for free) and never touches the node's text
   * or fill. `resolved` picks the color (green = resolved, red = unresolved,
   * grey = unknown/empty). Pass count <= 0 (or call clearCommentBadge) to remove.
   */
  public setCommentBadge(
    count: number,
    kind: "resolved" | "unresolved" | "empty" = "unresolved"
  ): void {
    this.clearCommentBadge();
    if (!count || count < 0 || !this.svgGroup) return;
    const w = this.options.width || 100;
    const h = this.options.height || 100;
    const r = 11;
    // Badge sits at the node's top-right. For a plain rectangle that's the corner;
    // for round or custom vector shapes the bbox corner is EMPTY (the shape
    // doesn't fill it), so the badge would float off the shape. Pull it inward so
    // it hugs the shape's upper-right instead.
    let cx = w - 2;
    let cy = 2;
    const shp = String(
      this.options.vectorPath || this.options.shape || "rectangle"
    ).toLowerCase();
    if (this.nestedSvg) {
      // SVG-content artwork is not necessarily rectangular.
      cx = w * 0.72;
      cy = h * 0.28;
    } else if (shp === "circle" || shp === "ellipse") {
      // On the round edge at ~45° (top-right).
      cx = w * 0.85;
      cy = h * 0.15;
    } else if (
      this.contentPath &&
      shp !== "rectangle" &&
      shp !== "roundedrectangle"
    ) {
      // Custom vector shape: pull inward along the diagonal so the badge hugs
      // the artwork rather than floating at the bounding-box corner.
      cx = w * 0.72;
      cy = h * 0.28;
    }
    const color =
      kind === "resolved"
        ? "#2e7d32"
        : kind === "empty"
        ? "#6b7280"
        : "#e5484d";
    const badge = this.svgGroup.group().addClass("comment-badge");
    badge.circle(r * 2).center(cx, cy).fill(color).stroke({
      color: "#ffffff",
      width: 1.5,
    });
    const label = count > 99 ? "99+" : String(count);
    badge
      .text(label)
      .font({
        size: 12,
        anchor: "middle",
        family: "sans-serif",
        weight: "bold",
      })
      .fill("#ffffff")
      .center(cx, cy)
      .attr("dy", "0.05em");
    badge.attr("pointer-events", "none");
    (this as any)._commentBadge = badge;
    // Remember it so it can be re-anchored after a resize (the badge is placed at
    // width-2, which changes when the node is resized).
    (this as any)._commentBadgeState = { count, kind };
  }

  /** Remove the comment-count badge if present. */
  public clearCommentBadge(): void {
    const b = (this as any)._commentBadge;
    if (b) {
      try {
        b.remove();
      } catch {
        /* already gone */
      }
      (this as any)._commentBadge = undefined;
    }
    (this as any)._commentBadgeState = undefined;
  }

  /**
   * Remove the node from the canvas (light teardown).
   * Cleans up DOM elements but does NOT disable sub-modules. Use `destroy()` for full teardown.
   */
  public remove() {
    // The line tool drawing from this note stops: there is no note to draw from.
    try {
      if ((this.slate as any)?._lineTool?.nodeId === this.id) (this.slate as any).cancelLineTool?.();
    } catch (e) {
      /* noop */
    }
    // Clean up connection handles container (created on slate.canvas, not in svgGroup)
    if (this.connectionHandles.container) {
      this.connectionHandles.container.remove();
      this.connectionHandles.container = undefined;
    }
    // Clean up connection preview container
    if (this.connectionPreview?.container) {
      this.connectionPreview.container.remove();
      this.connectionPreview.container = undefined;
    }
    // Clean up the selection toolbar (delete/connect/gear pill). It's rendered in a
    // GLOBAL container, not svgGroup, so removing the group won't take it — without
    // this an in-toolbar delete leaves a stale cog floating for a node that's gone.
    this.hideNodeCog();
    // Removed before it was drawn (deleted, or its slate replaced, in the moment
    // after it was added): there is nothing to take off the canvas, and
    // createAsync must not draw it afterwards.
    this._removed = true;
    // Taken off mid-drag (a teammate deleted it): the drag lets go of the slate.
    this.putBack();
    if ((this.slate as any)?._connHoverOwner === this) (this.slate as any)._connHoverOwner = null;
    // Remove the main SVG group (cleans up all child elements and sub-system references)
    this.svgGroup?.remove();
    // Its gradient and glow defs go with it.
    removeNotePaint(this);
  }

  /**
   * Destroy the node completely, cleaning up all timers, event handlers,
   * and owned sub-modules. Pattern matches PanZoom.ts.
   */
  public destroy(): void {
    this._destroyed = true;
    if ((this.slate as any)?._connHoverOwner === this) (this.slate as any)._connHoverOwner = null;

    // Clear all pending timeouts
    for (const timer of ["_svgViewboxTimeoutId", "_dragEndTimeoutId", "_previewViewboxTimeoutId"] as const) {
      clearTimeout(this[timer]!);
      this[timer] = null;
    }

    // Disable owned sub-modules (each handles its own cleanup)
    if (this.resizeRotate?.isEnabled()) {
      this.resizeRotate.disable();
    }
    if (this.connector && (this.connector as any).isActive) {
      this.connector.disable();
    }
    if (this.relationships) {
      this.relationships.disable();
      this.relationships.removeAll();
    }

    // Clean up connection handles container
    if (this.connectionHandles.container) {
      this.connectionHandles.container.remove();
      this.connectionHandles.container = undefined;
    }
    // Clean up connection preview container
    if (this.connectionPreview?.container) {
      this.connectionPreview.container.remove();
      this.connectionPreview.container = undefined;
    }

    // A playing video stops with its note.
    this.media?.destroy();

    // Remove the main SVG group (cleans up all child elements)
    this.svgGroup.remove();
    // Its gradient and glow defs go with it.
    removeNotePaint(this);
    this.isDragging = false;
  }

  /** Hide the node visually (sets display:none). */
  public hide() {
    this.svgGroup.hide();
  }

  /** Show the node after hide(). */
  public show() {
    this.svgGroup.show();
  }

  /** What a screen reader says the note is: its words, else the words of the photo it shows. */
  public label() {
    this.svgGroup?.node.setAttribute("aria-label", this.options.text || (this.options as any).photo?.alt || "Unnamed node");
  }

  /**
   * Set the node[s text content. No-op on SVG content nodes.
   *
   * @param text - New text string
   */
  public setText(text: string) {
    // A note is drawn a moment after it is added. A name given before then (a
    // rename replayed from the room right behind the note itself) is kept and
    // drawn with the note, not dropped.
    // (So is the name of a note that could not be drawn: it is still the note's.)
    if ((!this.svgGroup || (this._initFailed && !this.textElement)) && !this._removed) {
      const renamed = this.options.text !== text;
      this.options.text = text;
      if (renamed) this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text });
      return;
    }
    // Skip if no text element (e.g., when using SVG content)
    if (!this.textElement) return;

    const changed = this.options.text !== text;
    this.options.text = text;
    this.renderWrappedText(text);
    this.centerText();
    this.fitHeightToText(true);
    // Update accessibility label
    this.label();
    if (changed) {
      this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text });
    }
  }

  /**
   * Redraw a size-aware outline (a rounded rectangle) at `width` x `height` in
   * the node's pixel space, so its corners keep their radius instead of
   * stretching with the box. A no-op for every other shape.
   */
  private redrawSizedOutline(width: number, height: number): void {
    const path = this.contentPath as any;
    if (!path || this.nestedSvg) return;
    const sized = shapePathAt(
      resolveShapePath(this.options.shape, this.options.vectorPath),
      width,
      height
    );
    if (!sized) return;
    try {
      path.plot(sized.path);
      (this.backgroundRect as any)?.viewbox?.(sized.viewBox);
      // The connector's cached outline samples belong to the old size.
      delete path.node.__outlineSamples;
      delete path.node.__outlineLen;
    } catch (e) {
      /* noop */
    }
  }

  /**
   * Resize the node to new dimensions. For circles, forces width === height.
   *
   * @param width  - New width
   * @param height - New height
   */
  public setSize(width: number, height: number) {
    this.queueGeometryNotice();
    if (this.options.shape === "circle") {
      const diameter = Math.min(width, height);
      width = diameter;
      height = diameter;
    }
    this.options.width = width;
    this.options.height = height;

    // Update background - need to check type for proper method
    if (this.backgroundRect instanceof Rect) {
      this.backgroundRect.size(width, height);
    } else if (this.backgroundRect instanceof Circle) {
      // For circles, use the smaller dimension to keep it circular
      // Also update stored dimensions to match the circle
      const diameter = (this.options.width = this.options.height = Math.min(width, height));
      this.backgroundRect.size(diameter, diameter);
    } else if (this.backgroundRect instanceof Ellipse) {
      this.backgroundRect.size(width, height);
    } else {
      // Custom shapes (nested SVG with path): resize via SVG native size()
      try {
        (this.backgroundRect as any).size?.(width, height);
      } catch (_) {
        console.warn("NODE_DEBUG: not resized:", _);
      }
      this.redrawSizedOutline(width, height);
    }

    // Update nested SVG size using stored reference and SVG.js native methods
    if (this.nestedSvg) {
      const bgX = (this.backgroundRect as any).x?.() ?? 0;
      const bgY = (this.backgroundRect as any).y?.() ?? 0;

      // Use SVG.js native size() and move() methods
      this.nestedSvg.size(width, height).move(bgX, bgY);
    }

    // A glow's filter region follows the note's size.
    resizeNotePaint(this);
    // Its picture is covered or fitted to the new proportions, never stretched by them.
    this.images?.fit();

    // Keep the custom-shape resize proxy in lockstep with the shape so the
    // select/resize handles stay on the shape's bounding box after a resize.
    if (this.resizeTarget) {
      try {
        this.resizeTarget.size(width, height);
      } catch (_) {
        /* noop */
      }
    }

    // Re-wrap the text to the NEW width so it reflows on resize (Miro-style) —
    // the wrap points are baked into the tspans, so a resize alone wouldn't
    // change them. Then re-center (only if a text element exists).
    if (this.textElement && this.options.text) {
      this.renderWrappedText(this.options.text);
    }
    this.centerText();

    // Reposition the link badge to the new top-right corner (it's anchored to
    // the node width, which just changed).
    if (this._linkBadge) this.updateLinkIndicator();

    // A video note's play button, caption and player follow the new size.
    this.media?.update();

    // Re-anchor the comment-count badge too (also placed at width-2).
    const cbs = (this as any)._commentBadgeState;
    if (cbs) this.setCommentBadge(cbs.count, cbs.kind);
  }

  /**
   * Change the node[s background and/or border colors.
   *
   * @param backgroundColor - New fill color (or undefined to keep current)
   * @param borderColor     - New stroke color (or undefined to keep current)
   */
  /** The note's own fill again (a gradient too), once its picture is taken away; its words stay readable on it. */
  public refillShape(): void {
    this.applyShapeFill(this.contentPath ?? this.backgroundRect, this.options.backgroundColor || "#f0f0f0");
    refreshNotePaint(this);
  }

  /**
   * Apply a fill to `el` that may be a solid hex OR a v1-style "colorA-colorB"
   * gradient (slatebox.com stores gradient fills dash-separated). Without this a
   * gradient string was passed straight to SVG fill and rendered black.
   */
  private applyShapeFill(el: any, color?: string): void {
    // A note that holds a picture shows the picture, whatever its color: a see-through photo note's { color, opacity }
    // package (Invoker.onNodeColorChanged) painted the plain color over the picture's pattern, a colored box until a
    // reload. The picture is drawn again on the shape (a new shape, after createBackground); the color stays in the
    // options and shows once the picture is taken away (Images.clear).
    if (this.images?.hasImage() && el === (this.contentPath ?? this.backgroundRect)) {
      this.images.update();
      return;
    }
    // A note gradient (fillGradient) wins over the plain color and a legacy "a-b" fill.
    if (this.options.fillGradient && paintGradientFill(this, el)) return;
    if (!el?.fill || !color) return;
    const parts = String(color).split("-").filter(Boolean);
    // (only a short text is read as two colors)
    if (parts.length >= 2 && String(color).length < 99) {
      try {
        const grad = (this.svgGroup as any).gradient("linear", (add: any) => {
          add.stop(0, parts[0]);
          add.stop(1, parts[parts.length - 1]);
        });
        el.fill(grad);
        return;
      } catch (e) {
        /* fall through to solid */
      }
    }
    el.fill(parts[0] || color);
  }

  public setColors(backgroundColor?: string, borderColor?: string) {
    // Path shapes carry fill/stroke on the inner <path>, not the nested wrapper.
    const styleEl: any = this.contentPath ?? this.backgroundRect;
    if (backgroundColor) {
      this.options.backgroundColor = backgroundColor;
      this.applyShapeFill(styleEl, backgroundColor);
      // Keep text readable on the new fill: if the font color is an AUTO value
      // (black/white/unset), flip it to whichever contrasts — otherwise white
      // default text goes invisible on a light background. Custom colors are
      // preserved. Both windows compute the same value, so it stays in sync.
      const fc = String(this.options.fontColor || "").toLowerCase();
      const isAutoFont = [
        "",
        "#fff",
        "#ffffff",
        "#000",
        "#000000",
        "white",
        "black",
      ].includes(fc);
      // Only flip when the current text would be HARD TO READ on the new fill
      // (contrast < 3:1) — so white-on-#fafafa (~1:1) flips, but a deliberate
      // white-on-red (~4:1, e.g. from a theme) is left alone.
      const currentFont = this.options.fontColor || "#000000";
      // On a gradient the text reads against the gradient's mean color.
      const behindText = String(contrastColorOf(this.options) ?? backgroundColor);
      if (
        isAutoFont &&
        this.textElement &&
        behindText.startsWith("#") &&
        contrastRatio(currentFont, behindText) < 3
      ) {
        const ideal = whiteOrBlack(behindText);
        this.options.fontColor = ideal;
        try {
          this.textElement.font({ fill: ideal });
        } catch (e) {
          /* noop */
        }
      }
    }

    if (borderColor) {
      this.options.borderColor = borderColor;
      styleEl.stroke({ color: borderColor });
    }

    if (backgroundColor || borderColor) {
      // A note drawn as the top card of a pile: the cards behind it take its new colors.
      if ((this._linkBadge as any)?.node?.hasAttribute?.("data-link-stack")) this.updateLinkIndicator();
      // v1 package shape: data.color carries the background color
      this.slate.broadcast?.("onNodeColorChanged", {
        id: this.id,
        color: this.options.backgroundColor,
        borderColor: this.options.borderColor,
      });
    }
  }

  /**
   * Re-apply the border stroke (color / width / style / opacity) from options.
   * The app's border pane sends one { prop, val } at a time, so we repaint the
   * whole stroke from current options each change. borderStyle accepts the app's
   * symbols ('-', '.', '--.') or words ('dashed', 'dotted'); dash lengths scale
   * with the border width. No-op when there's no plain shape stroke (e.g. SVG
   * content / nested path shapes).
   */
  public applyBorder(): void {
    // Path shapes carry the stroke on the inner <path>, not the nested wrapper.
    const rect: any = this.contentPath ?? this.backgroundRect;
    if (!rect || typeof rect.stroke !== "function") return;
    const { borderColor, borderWidth, borderOpacity } = this.options;
    const strokeOpts: {
      color?: string;
      width?: number;
      opacity?: number;
      dasharray?: string;
    } = { dasharray: this.borderDashArray() };
    if (borderColor) strokeOpts.color = borderColor;
    if (borderWidth !== undefined) strokeOpts.width = borderWidth;
    if (borderOpacity !== undefined) strokeOpts.opacity = borderOpacity;
    rect.stroke(strokeOpts);
  }

  /**
   * SVG stroke-dasharray for the current borderStyle, scaled by border width.
   * Accepts the app's symbols ('-', '.', '--.') and words ('dashed', 'dotted').
   * Returns "none" for solid. Shared by createBackground (load path) and
   * applyBorder (edit path) so border style survives a reload.
   */
  private borderDashArray(): string {
    const { borderStyle, borderWidth } = this.options;
    const w = borderWidth || 1;
    const dash: Record<string, number[]> = {
      "-": [3, 1],
      dashed: [3, 1],
      ".": [1, 1],
      dotted: [1, 1],
      "--.": [8, 3, 1, 3],
      combo: [8, 3, 1, 3],
    };
    return borderStyle && dash[borderStyle]
      ? dash[borderStyle].map((n) => n * w).join(",")
      : "none";
  }

  /** Lock the node, disabling drag and resize/rotate. */
  public lock() {
    this.options.isLocked = true;
    this.options.allowDrag = false;
    if ((this.svgGroup as any).draggable) {
      (this.svgGroup as any).draggable(false);
    }
    // Disable resize/rotate when locked
    this.disableResizeRotate();
  }

  /** Unlock the node, re-enabling drag and resize/rotate. */
  public unlock() {
    this.options.isLocked = false;
    this.options.allowDrag = true;
    this.makeDraggable();
    // Re-enable resize/rotate if this node is currently selected
    this.enableResizeRotate();
  }

  // Resize/Rotate functionality - managed by Slate
  /** Enable resize and rotate handles. Delegates to the Slate for centralized selection management. */
  public enableResizeRotate() {
    // Delegate to Slate - don't manage directly
    debugLog(
      "NODE_DEBUG: enableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    );
    this.slate.enableNodeResizeRotate(this);
  }

  /** Disable resize and rotate handles. Delegates to the Slate. */
  public disableResizeRotate() {
    // Delegate to Slate - don't manage directly
    debugLog(
      "NODE_DEBUG: disableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    );
    this.slate.disableNodeResizeRotate(this);
  }

  /** Enable resize handles only. */
  public enableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: true });
    // Note: Slate manages when to actually enable/disable
  }

  /** Disable resize handles only. */
  public disableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: false });
    // Note: Slate manages when to actually enable/disable
  }

  /** Enable rotate handle only. */
  public enableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: true });
    // Note: Slate manages when to actually enable/disable
  }

  /** Disable rotate handle only. */
  public disableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: false });
    // Note: Slate manages when to actually enable/disable
  }

  public isResizeRotateEnabled(): boolean {
    return this.resizeRotate.isEnabled();
  }

  /**
   * Set the node[s rotation angle.
   *
   * @param angle - Rotation in degrees (positive = clockwise)
   */
  public setRotation(angle: number, duration?: number) {
    if (!this.options.rotate) {
      this.options.rotate = { rotationAngle: 0 };
    }
    const start = this.options.rotate.rotationAngle || 0;
    const canAnimate =
      !!duration &&
      duration > 0 &&
      typeof requestAnimationFrame !== "undefined" &&
      typeof performance !== "undefined" &&
      start !== angle;
    // (a newer turn ends the one before it)
    const turn = (this._turn = canAnimate ? { angle } : null);

    if (canAnimate) {
      // Tween the angle so a remotely-applied rotation animates in this window
      // instead of snapping (collab bug #5) — same easing as the move tween.
      // Its plug dots and buttons come back when it is there (refreshSelectionDecorations).
      this.hideConnectionHandles();
      this.hideNodeCog();
      const delta = angle - start;
      const t0 = performance.now();
      const step = () => {
        if (this._turn !== turn) return;
        if (this._destroyed || !this.svgGroup || !this.options.rotate) {
          this._turn = null;
          return;
        }
        const p = Math.min(1, (performance.now() - t0) / (duration as number));
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        this.options.rotate.rotationAngle = start + delta * e;
        this.applyPositionAndRotation();
        if (p < 1) {
          if (this.isSelected()) this.resizeRotate?.syncOverlay?.();
          requestAnimationFrame(step);
        } else {
          this._turn = null;
          this.options.rotate.rotationAngle = angle;
          this.applyPositionAndRotation();
          // Tween finished: re-key the selection decorations to the final
          // geometry (in flight the outline is moved, not rebuilt: that
          // would thrash its listeners).
          this.refreshSelectionDecorations();
        }
      };
      requestAnimationFrame(step);
    } else {
      this.options.rotate.rotationAngle = angle;
      this.applyPositionAndRotation();
      this.refreshSelectionDecorations();
    }
  }

  /**
   * The selection ring + plug-dots are positioned from the selected shape's
   * axis-aligned box, and their MutationObserver watches the shape elements —
   * but position and rotation live on the PARENT group transform, which those
   * observers never see. Interactive drags refresh via finalizeInteraction; this
   * call covers the non-drag paths (position(), setRotation, collab
   * onNodeRotated, group rotate, SlateOperations, host API) where nothing else
   * re-positions the decorations and they would strand at the old box.
   */
  private refreshSelectionDecorations() {
    const slate: any = this.slate;
    if (!slate || this._destroyed) return;
    if (!slate.selectedNodes?.includes?.(this)) return this.settleHover();
    slate.queueSelectionDecorationRefresh?.();
  }

  /**
   * Set the group's transform to translate(options.x, options.y) followed by a
   * rotation around the node's visual center. The shape/text are drawn at the
   * group's local origin, so position is a pure translate and rotation must be
   * COMPOSED on top of it — replacing the matrix (as an origin:'center' rotate
   * alone does) would drop the translate and fling the node far off-screen on
   * reload. Single source of truth for the group transform.
   */
  /** Tell the slate this note's place or size changed (for a host bar over the selection). */
  private queueGeometryNotice(): void {
    try {
      (this.slate as any)?.nodeGeometryChanged?.(this);
    } catch (e) {
      /* the frame is advisory */
    }
  }

  private applyPositionAndRotation(normalizeChildren = true) {
    this.queueGeometryNotice();
    if (!this.svgGroup) return;
    const x = this.options.x || 0;
    const y = this.options.y || 0;
    const w = this.options.width || 0;
    const h = this.options.height || 0;
    const angle = this.options.rotate?.rotationAngle || 0;

    // Canonical model: the shape/text live at the group's LOCAL origin and the
    // group transform carries position + rotation. But svg.js move()/animate().
    // move() — used by drag and by animated/collab/host-replay moves — displaces
    // the group's CHILDREN in local space instead of touching the group
    // transform. If left displaced, that local offset is double-counted against
    // the translate we set below and the node renders far off-screen (the
    // "flies away on reload" bug). So first pull the children back to the local
    // origin, reading their true local bbox with the group transform cleared.
    if (
      normalizeChildren && typeof this.svgGroup.node?.removeAttribute === "function" &&
      typeof this.svgGroup.bbox === "function"
    ) {
      try {
        this.svgGroup.node.removeAttribute("transform");
        const anchor = this.resizeTarget ?? this.backgroundRect;
        const bb = anchor ? {x: anchor.x(), y: anchor.y()} : this.svgGroup.bbox();
        if (bb && (Math.abs(bb.x) > 0.01 || Math.abs(bb.y) > 0.01)) {
          this.svgGroup.children().forEach((child: any) => {
            if (typeof child?.dmove === "function") child.dmove(-bb.x, -bb.y);
          });
        }
      } catch (e) {
        console.warn("NODE_DEBUG: not placed:", e);
      }
    }

    // Normalize residual transforms from imported or legacy baked artwork.
    try {
      const stripBakedRotation = (el: any): boolean => {
        const baked = Math.abs(el?.transform?.()?.rotate) > 0.01;
        if (baked) el.node.removeAttribute("transform");
        return baked;
      };
      stripBakedRotation(this.nestedSvg);
      if (stripBakedRotation(this.textElement)) this.centerText();
    } catch (e) {
      /* noop */
    }

    // Set the group transform EXPLICITLY as an SVG transform string —
    // deterministic, no SVG.js object-form / relative-compose ambiguity.
    // SVG applies right-to-left: a local point is first rotated about the
    // node's own center (w/2,h/2), then translated to (x,y). The shape/text
    // are drawn at the group's local origin, so the node renders at (x,y)
    // rotated about its visual center — stable across reloads.
    const t = angle
      ? `translate(${x} ${y}) rotate(${angle} ${w / 2} ${h / 2})`
      : `translate(${x} ${y})`;
    this.svgGroup.node.setAttribute("transform", t);

    // Notify connectors so they re-solve their anchors and stay attached
    // through position AND rotation changes. svg.connectable listens for a
    // "transform" event on the connected groups (con.update()); we set the
    // transform via setAttribute, which fires nothing on its own, so a rotated
    // node's connectors never followed (collab bug #4). Firing it here covers
    // every path (drag, rotate, tween, load) since they all funnel through here.
    try {
      this.svgGroup.fire?.("transform");
    } catch (e) {
      /* noop */
    }

    // A node move re-solves any attached connector, so the engine's own line pill
    // (positioned at the old geometry) would DRIFT (U2). Clear it — Miro likewise
    // hides connector UI during moves; the user re-clicks the line. (The end
    // handles move with the line, so a line selected under a host's bar stays.)
    try {
      if ((this.slate as any)._activeLineCog) {
        (this.slate as any).clearLineCog?.();
      }
    } catch (e) {
      /* noop */
    }
  }

  /** Rotate the parent once. Text, image fills, custom paths and badges all follow. */
  public applyInteractionRotation(angle: number) {
    this.options.rotate = {...this.options.rotate, rotationAngle:angle};
    this.applyPositionAndRotation(false);
  }

  /** Normalize the plugin's local resize offset after its last mouse/touch frame. */
  public finalizeInteraction() {
    this.applyPositionAndRotation();
    if (this.textElement) this.centerText();

    if (this.slate?.getSelectedNodes().includes(this)) {
      this.resizeRotate?.syncOverlay();
      this.updateConnectionHandlePositions();
      this.showNodeCog();
    }
  }

  /**
   * Get the current rotation angle. Reads from options.rotate first,
   * then falls back to svgGroup transform and backgroundRect transform.
   *
   * @returns Rotation angle in degrees
   */
  public getRotation(): number {
    // PRIORITY: options.rotate.rotationAngle is always kept up-to-date by both:
    // - setRotation() (programmatic rotation)
    // - handleResize() in ResizeRotate.ts (manual UI rotation)
    // This is the single source of truth for rotation
    if (this.options.rotate?.rotationAngle !== undefined && this.options.rotate.rotationAngle !== 0) {
      return this.options.rotate.rotationAngle;
    }

    // Fallback: the group's transform (set by setRotation or initial options), then the background's (svg.select.js turns
    // it during a manual rotate). Either may not exist yet: a save can serialize a node still mid-async-creation, and
    // "not ready" is a rotation of 0, not an error to warn about.
    for (const el of [this.svgGroup, this.backgroundRect] as any[]) {
      try {
        const turned = el?.transform();
        const angle = turned?.rotation || turned?.rotate;
        if (angle) return angle;
      } catch (e) {
        console.warn("NODE_DEBUG: not placed:", e);
      }
    }

    return 0;
  }

  // Connector functionality
  /** Enable the node[s connector so it can form connections to other nodes. */
  public enableConnector() {
    this.connector.enable();
  }

  /**
   * Enable connector with interactive features (selectable, draggable lines).
   *
   * @param makeInteractiveCallback - Optional callback after interactive features are set up
   */
  public enableConnectorWithInteractive(makeInteractiveCallback?: boolean) {
    this.connector.enable();
    if (!makeInteractiveCallback) return;
    const svgGroup = this.svgGroup as any;
    try {
      // A test connection shows whether svg.connectable.js can make lines interactive.
      const test = svgGroup?.connectable?.({}, svgGroup);
      if (!test?.makeInteractive) return;
      this.enableConnectionHandles();
      test.makeInteractive();
      test.connector?.remove?.();
    } catch (error) {
      console.warn("NODE_DEBUG: makeInteractive:", error);
    }
  }

  /** Disable the node[s connector and remove all connections. */
  public disableConnector() {
    this.connector.disable();
  }

  /**
   * Create a connection line from this node to a target node.
   *
   * @param targetNode - The node to connect to
   * @param connectionOptions - Line color, width, type, etc.
   * @returns The connection object
   *
   * @example
   * ```ts
   * node1.connectTo(node2, { lineColor: '#e94560', lineWidth: 3, type: 'curved' });
   * ```
   */
  public connectTo(targetNode: any, connectionOptions?: any) {
    return this.connector.connectTo(targetNode, connectionOptions);
  }

  public disconnectFrom(targetNode: any): boolean {
    return this.connector.disconnectFrom(targetNode);
  }

  public disconnectAll(): void {
    this.connector.disconnectAll();
  }

  /** @returns All connection objects for this node. */
  public getConnections() {
    return this.connector.getConnections();
  }

  /**
   * Get a specific connection by target node ID.
   *
   * @param targetNodeId - The target node[s ID
   * @returns The connection object or null if not found
   */
  public getConnection(targetNodeId: string) {
    return this.connector.getConnection(targetNodeId);
  }

  public isConnectorEnabled(): boolean {
    return this.connector.isEnabled();
  }

  private calculatePathBounds(
    svgContent: string,
    width: number,
    height: number
  ): { x: number; y: number; width: number; height: number } {
    // What it says of itself: its viewBox, else its width and height.
    const said = (name: string) => svgContent.match(new RegExp(name + `=["']([^"']+)["']`))?.[1];
    const box = said("viewBox")?.split(/\s+/).map(Number);
    if (box?.length === 4) return { x: box[0], y: box[1], width: box[2], height: box[3] };
    let w = parseInt(said("width")!), h = parseInt(said("height")!);
    // (neither: a common icon's size)
    if (isNaN(w + h)) w = h = 24;
    return { x: 0, y: 0, width: w, height: h };
  }

  // Selection Management
  private setupSelectionBehavior() {
    // v1 contract: double-click asks the HOST to render its text pane
    // (native dblclick as a fallback for programmatic dispatch; interactive
    // double-clicks are detected in the pointerup path below)
    this.svgGroup.on("dblclick", (event: any) => {
      // The browser's own double click opens the editor too (a slow one, or one press with clickCount 2), unless the
      // pointerup path just took the same two clicks (it would act twice: a grouped icon entered, then edited).
      if (this.isResizeRotateHandle(event.target) || event.timeStamp - this._doubleAt < 400) return;
      this.handleDoubleClickEdit();
    });

    // SOLUTION: Use pointerdown/pointerup with position-based click detection
    // g: this note's whole group was already selected when the press began (before a drag start selects it).
    let clickStartPosition: { x: number; y: number; g?: boolean; t: number } | null = null;
    const CLICK_THRESHOLD = 5; // pixels - if movement is less than this, it's a click

    this.svgGroup.on("pointerdown", (event: any) => {
      // A press on a resize/rotate handle is not a click on the note. Neither is a secondary press: it opens the
      // context menu (ContextMenu.ts selects the note), so it does not select here and never counts as the first or
      // second click of a double click (its pointerup finds no press to finish). That is any button but the primary
      // one (a mouse's other buttons, a pen's barrel button) and, on a Mac, Control-click, which the browser reports
      // as button 0 with ctrlKey. Elsewhere Control-click still adds the note to the selection.
      if (this.isResizeRotateHandle(event.target) || isSecondaryPress(event)) {
        return void (clickStartPosition = null);
      }

      // A press on a control inside the note (a button, a link, a field, anything in its words' box) is left alone.
      // The press keeps its pointer (capture): its release, click and double click come back to this note even when
      // the hand slips a pixel onto a note over it (they went to the canvas, which made a new note).
      if (!event.target?.closest?.("foreignObject,a,button,input,select,textarea")) try { this.svgGroup.node.setPointerCapture(event.pointerId) } catch { /* a made-up press has no pointer */ }
      // Record starting position for click detection
      const gid = this.options.groupId, sel = this.slate.getSelectedNodes();
      clickStartPosition = {
        x: event.clientX || event.detail?.x || 0,
        y: event.clientY || event.detail?.y || 0,
        g: !!gid && sel.length > 1 && sel.includes(this) && this.slate.getEnteredGroupId() !== gid && sel.every((n) => n.options.groupId === gid),
        t: event.timeStamp,
      };
      // A finger's lift belongs to the note it pressed. The browser picks that note from the whole
      // contact patch, and the drag that starts on the first pixel of roll raises the note (toFront),
      // which ends the finger's pointer capture: the lift then goes to whatever lies under the patch's
      // center, often the card the note rests on or the note beside it. This note's own pointerup never
      // came, so neither tap of a double-tap counted (a phone selected the group, or went into it on
      // the card, and no editor opened). Such a lift is taken here.
      if ((event.pointerType === "touch" || event.pointerType === "pen") && typeof window !== "undefined") {
        const pointerId = event.pointerId;
        const done = (e: PointerEvent) => {
          if (e.pointerId !== pointerId) return;
          window.removeEventListener("pointerup", done, true);
          window.removeEventListener("pointercancel", done, true);
          const t = e.target as any;
          if (e.type === "pointerup" && !(t && this.svgGroup?.node?.contains?.(t))) finishPress(e);
        };
        window.addEventListener("pointerup", done, true);
        window.addEventListener("pointercancel", done, true);
      }
    });

    this.svgGroup.on("pointerup", (event: any) => finishPress(event));

    const finishPress = (event: any) => {
      // Skip if clicking on resize/rotate handles
      if (this.isResizeRotateHandle(event.target)) {
        clickStartPosition = null;
        return;
      }

      // Only a primary press began one (a secondary press is refused on pointerdown, above).
      if (clickStartPosition) {
        const distance = Math.hypot(
          (event.clientX || event.detail?.x || 0) - clickStartPosition.x,
          (event.clientY || event.detail?.y || 0) - clickStartPosition.y
        );

        if (distance <= CLICK_THRESHOLD) {

          // In read-only / view mode, clicking a linked node follows its link
          // (Miro-style — in edit mode the "↗" badge is the follow affordance so
          // a normal click can still select/edit).
          // A read-only viewer (a presenter, a shared view) plays a video note by clicking it.
          if (this.media?.hasMedia() && this.slate.isReadOnly?.()) {
            this.media.play();
          } else if (this.slate.isReadOnly?.() && (this.slate as any).editsWhileViewOnly?.(this)) {
            // A note a view-only viewer may write in (a learner's answer card) opens for typing on one tap.
            this.editor?.startInline?.();
          } else if (this.links?.hasLink?.() && (this.slate.isReadOnly?.() || this.followsLinkOnClick(event))) {
            this.links.navigate(event);
          } else {
            // Check for multi-select modifier keys (shift included for Miro parity)
            const isMultiSelect =
              event.ctrlKey || event.metaKey || event.shiftKey;

            // Let Slate handle the selection logic and resize/rotate enabling.
            // (Modifier-click TOGGLE-off is intentionally NOT implemented: two
            // attempts both destabilized multi-select — the pointerup/drag-start
            // selection interplay is subtle, and additive shift-click is the
            // behavior that matters. Documented as future work; needs a careful
            // rework of the selection event flow, not a spot toggle here.)
            // A slow second click on a member of a selected group goes into the group, on that member (Figma).
            // By the events' own times: a busy page runs this late, which made one double-tap two taps, or two taps one.
            // A finger or pen rests on the glass, so its double-tap is told by the pause between the taps (first lift to
            // second press), as a phone tells it, and a long press is no tap.
            const touch = event.pointerType === "touch" || event.pointerType === "pen";
            const now = event.timeStamp, last = this._lastClickTime, { t } = clickStartPosition;
            const quick = touch ? t - last < 450 && now - t < 500 : now - last < 400;
            if (!quick && !isMultiSelect && clickStartPosition.g) this.slate.enterGroup(this.options.groupId!, this);
            else this.slate.selectNodes([this], isMultiSelect);

            // Double-click detection: svg.draggable's pointer handling
            // suppresses native dblclick synthesis, so detect two quick
            // clicks ourselves and request the host's text pane
            if (quick) {
              this._lastClickTime = -1e4;
              this._doubleAt = now;
              this.handleDoubleClickEdit();
            } else {
              this._lastClickTime = now;
            }
          }
        }

        clickStartPosition = null;
      }
    };
  }

  /**
   * Whether a plain click on this linked note follows its link in edit mode: the host
   * says so (events.followLinkOnClick), and no modifier key asks to select instead.
   */
  public followsLinkOnClick(event?: any): boolean {
    if (event?.shiftKey || event?.metaKey || event?.ctrlKey || event?.altKey) return false;
    if (this.editor?.isInlineEditing?.()) return false;
    const hook = (this.slate as any)?.options?.events?.followLinkOnClick;
    const link: any = this.options.link;
    if (typeof hook !== "function" || !link?.show || !link.data) return false;
    try {
      return hook(this, { ...link }) === true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Ask the host application to render its text-editing pane (v1's
   * onTextPaneRequested contract). The callback the host invokes applies
   * the edits via the Editor. No-op for read-only viewers, locked nodes,
   * or when the host registered no handler.
   */
  public requestTextPane(): void {
    const events = this.slate.options.events;
    if (!events?.onTextPaneRequested) return;
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    if (this.options.isLocked) return;
    // A governed note's text belongs to its host: it is edited in place (when the
    // policy allows) and committed through the policy, never through the host pane.
    if (this.slate.governanceOf?.(this)) return;
    // A note the host keeps for itself (events.nodeCapabilities) is not edited at all.
    if ((this.slate as any).capabilitiesOf?.(this)?.canEditText === false) return;
    events.onTextPaneRequested(this, (opts: any = {}) => {
      this.editor?.set(
        opts.text ?? this.options.text ?? "",
        opts.fontSize,
        opts.fontFamily,
        opts.fontColor ?? opts.foregroundColor,
        opts.textOpacity ?? opts.opacity,
        opts.textXAlign,
        opts.textYAlign
      );
    });
  }

  /**
   * Double-click behaviour. Miro parity: double-clicking an ordinary text node
   * edits its text inline on the canvas. Comment nodes, SVG-content nodes, locked
   * / read-only nodes have no inline-editable text, so they fall back to the host
   * text pane. The properties drawer stays reachable either way via the selection
   * cog (which opens the same pane), so this doesn't remove drawer access.
   */
  public handleDoubleClickEdit(): void {
    // A video note has no text to edit: a double-click plays it.
    if (this.media?.hasMedia()) {
      this.media.play();
      return;
    }
    // Double-clicking a GROUPED note enters its group on that note and, when the
    // note has words that may be edited, opens its editor in the same gesture
    // (Miro); a note with no words (an icon, a badge) is selected inside the group.
    const slate: any = this.slate;
    const gid = this.options.groupId;
    if (
      gid &&
      typeof slate?.enterGroup === "function" &&
      slate.getEnteredGroupId?.() !== gid
    ) {
      slate.enterGroup(gid, this);
      if (!String(this.options.text ?? "").trim() || !this.canEditTextInline()) return;
    }
    if ((this as any).opensCrop?.() || slate?.capabilitiesOf?.(this).canEditText === false) return;
    if (
      !this.options.isComment &&
      !this.nestedSvg &&
      !this.options.isLocked &&
      // A view-only slate opens no editor, except on a note its host lets be written in there (a learner's answer).
      (!this.slate.isReadOnly?.() || Boolean(slate?.editsWhileViewOnly?.(this))) &&
      !this.slate.isCommentOnly?.() &&
      typeof this.editor?.startInline === "function"
    ) {
      this.editor.startInline();
    } else {
      this.requestTextPane();
    }
  }

  /**
   * Whether this note's text may be edited on the canvas right now. The same rules a
   * double-click follows: comments and artwork have no inline text, and locked notes,
   * read-only or comment-only viewers and disabled slates never open an editor.
   */
  public canEditTextInline(): boolean {
    const slate: any = this.slate;
    return (
      !this._destroyed &&
      !!this.svgGroup &&
      !this.options.isComment &&
      !this.media?.hasMedia() &&
      // A freehand stroke (operations/ink.ts) is drawing, not a note to type in.
      !(this.options as any).ink &&
      !this.nestedSvg &&
      !this.options.isLocked &&
      slate?.options?.enabled !== false &&
      (!slate?.isReadOnly?.() || Boolean(slate?.editsWhileViewOnly?.(this))) &&
      !slate?.isCommentOnly?.() &&
      slate?.capabilitiesOf?.(this).canEditText !== false &&
      typeof this.editor?.startInline === "function"
    );
  }

  /**
   * The person just created `newNode` from one of this note's connectors. Select it
   * and open its editor so the next thing they type is its name; with nothing typed,
   * Escape or clicking away leaves it blank.
   *
   * Only the three creation gestures call this. Notes that arrive any other way (the
   * API, loaded JSON, collaborators, paste, duplicate, undo/redo) never open an editor.
   *
   * @param gesture "plug": a click or tap on a connector. "keyboard": a direction
   *   button activated from the keyboard, so focus must stay on the canvas. "drop": a
   *   connector dragged into open space; the note is under the pointer, so the view
   *   is left where it is.
   */
  private beginNamingCreatedNode(newNode: Node, gesture: "plug" | "keyboard" | "drop"): void {
    const slate: any = this.slate;
    const added = () => slate.announceAdded?.(newNode);
    const editable = newNode.canEditTextInline();
    // Artwork and comment children have no inline text. A plug click leaves them
    // alone, exactly as before.
    if (!editable && gesture === "plug") return added();
    if (gesture !== "drop") {
      const viewport = slate.canvas.viewbox();
      // The note's box (its selector proxy), not everything drawn in its group: a
      // sibling copies its source's animation, and an entrance caught mid-flight
      // (scaled up, far to the left) made the view chase where the outline was.
      const proxy = (newNode as any).resizeTarget;
      let bounds: { x: number; y: number; x2: number; y2: number };
      if (proxy?.rbox) {
        bounds = proxy.rbox(slate.canvas);
      } else {
        const { x = 0, y = 0, width = 0, height = 0 } = newNode.options;
        bounds = newNode.getRotation()
          ? newNode.svgGroup.rbox(slate.canvas)
          : { x, y, x2: x + width, y2: y + height };
      }
      // Bring the new note into view by the shortest move, with a little air around it,
      // so the note it was created from stays in sight too. A note larger than the view
      // is centred on that axis.
      const reveal = (start: number, end: number, from: number, size: number) => {
        const air = Math.min(24, Math.max(0, (size - (end - start)) / 2));
        if (end - start > size) return (start + end) / 2 - size / 2;
        if (start - air < from) return start - air;
        if (end + air > from + size) return end + air - size;
        return from;
      };
      const x = reveal(bounds.x, bounds.x2, viewport.x, viewport.width);
      const y = reveal(bounds.y, bounds.y2, viewport.y, viewport.height);
      if (x !== viewport.x || y !== viewport.y) slate.pan({ x, y });
    }
    // One announcement for the whole gesture, not "selected" followed by "added".
    const select = () => slate.selectNodes([newNode]);
    if (typeof slate.withoutAnnouncements === "function") slate.withoutAnnouncements(select);
    else select();
    // A child cloned from a grouped note selects its whole group: nothing to name yet.
    const selected = slate.getSelectedNodes?.() ?? [];
    const alone = selected.length === 1 && selected[0] === newNode;
    if (editable && alone && newNode.editor.startInline({
      caret: "end",
      preventScroll: true,
      returnFocus: gesture === "keyboard",
      fresh: true,
    })) {
      slate.announce?.("Connected note added. Type its name, then press Enter.");
      return;
    }
    if (gesture === "keyboard") newNode.svgGroup.node.focus({ preventScroll: true });
    added();
  }

  // Helper method to identify resize/rotate handles
  private isResizeRotateHandle(target: any): boolean {
    if (!target || !target.classList) return false;

    // The classes svg.select.js and svg.resize.js give their handles, or the data attributes a plugin may set.
    const has = (name: string) => target.getAttribute?.(name);
    return /(^|\s)svg(-select-point|-resize-handle|_select_handle(_([lr]?[tb]|[lr]|rot|point))?)(\s|$)/.test(has("class")) || !!(has("data-handle") || has("data-resize") || has("data-rotate"));
  }

  // Selection state management (handled by Slate)
  /** Called by the Slate when this node is selected. */
  public onSelected() {
    // Note: Slate now handles resize/rotate enabling + the node cog (M1)
  }

  private _nodeCog?: any;

  /**
   * Show the node context toolbar (G1) — a compact strip CENTERED ABOVE the
   * node (legacy parity) with: delete, plug (drag-to-connect), cog (settings).
   * Only shown on single selection (Slate.updateSelectionResizeRotate drives it).
   *
   * Delete and plug are the engine's own. The cog only asks the host to open its
   * note settings (events.onMenuRequested), so it is drawn only when the host
   * supplied that callback: a button that could do nothing is not shown.
   */
  public showNodeCog(): void {
    if (this.options.allowMenu === false) return;
    this.hideNodeCog();
    const slate: any = this.slate;
    // A host that draws its own context toolbar gets no pill from the engine.
    if (this.inMotion || slate.hostDrawsToolbar?.()) return;
    const container: any = slate.markersContainer || slate.canvas;
    if (!container || !this.svgGroup) return;
    let cx: number, topY: number;
    try {
      const rb = this.svgGroup.rbox(slate.canvas); // world AABB (follows rotation)
      cx = rb.x + rb.width / 2;
      topY = rb.y;
    } catch (e) {
      cx = (this.options.x || 0) + (this.options.width || 0) / 2;
      topY = this.options.y || 0;
    }

    // A governed note offers only what its host allows; with nothing to offer
    // there is no toolbar. Its settings belong to the host, so it has no gear.
    const caps = slate.capabilitiesOf?.(this);
    const governed = !!slate.governanceOf?.(this);
    // A governed note that may be connected (a workshop card) is joined with its plugs round
    // its edges, as any note can be; a pill above it would cover what its host draws there.
    if (governed && caps?.canDelete === false) return;
    const tools: PillTool[] = [];
    // Not a locked note, nor one its host keeps from people (Slate.mayDelete).
    if (caps?.canDelete !== false && slate.mayDelete?.(this) !== false) {
      tools.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) });
    }
    if (caps?.canConnect !== false) {
      // plug: press-drag-to-connect (G3) — starts on pointerdown, not click.
      tools.push({ key: "plug", color: PILL_NEUTRAL, onPress: (e: any) => this.startConnectDrag(e) });
    }
    if (!governed && typeof slate.options?.events?.onMenuRequested === "function") {
      tools.push({ key: "cog", color: PILL_NEUTRAL, onClick: () => this.menu?.open?.() });
    }
    if (!tools.length) return;
    // Sit clearly above the node, the rotate handle, AND the top connection plug
    // (which sits ~topOffset(35)+radius(8) ≈ 43px above the node top). Without the
    // extra clearance the pill overlaps and covers that top "create relationship"
    // dot on hover.
    const bar = toolPill(container, "node", cx, topY - (PILL_RADIUS + 28 + 36), tools);
    this._nodeCog = bar;
    try {
      slate.markersContainer?.front?.();
    } catch (e) {
      /* noop */
    }
  }

  public hideNodeCog(): void {
    if (this._nodeCog) {
      try {
        this._nodeCog.remove();
      } catch (e) {
        /* noop */
      }
      this._nodeCog = undefined;
    }
  }

  /**
   * Plug drag-to-connect (G3): press the plug and drag — a dashed rubber-band
   * line follows the pointer from this node; dropping on another node creates an
   * association (connector) to it. Dropping on empty canvas does nothing.
   */
  public startConnectDrag(startEvent: any): void {
    const slate: any = this.slate;
    const canvas: any = slate.canvas;
    if (!canvas) return;
    if (slate.capabilitiesOf?.(this).canConnect === false) return;
    // Guard against re-entry (a single press can emit both pointerdown+mousedown).
    if ((this as any)._connectDragging) return;
    (this as any)._connectDragging = true;
    const container: any = slate.markersContainer || canvas;

    // Start point = this node's center in world (canvas user) coordinates.
    let sx: number, sy: number;
    try {
      const rb = this.svgGroup.rbox(canvas);
      sx = rb.cx;
      sy = rb.cy;
    } catch (e) {
      sx = (this.options.x || 0) + (this.options.width || 0) / 2;
      sy = (this.options.y || 0) + (this.options.height || 0) / 2;
    }

    const temp = container
      .path(`M ${sx} ${sy} L ${sx} ${sy}`)
      .fill("none")
      .stroke({ color: "#007cff", width: 2, dasharray: "6,4", linecap: "round" })
      .addClass("connect-drag-line");
    temp.attr("pointer-events", "none");
    // Arrowhead so the preview shows the tip meeting the node.
    let previewArrow: any = null;
    try {
      previewArrow = container.marker(7, 7, (add: any) => {
        add.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
      });
      previewArrow.ref(6, 3.5);
      previewArrow.attr("pointer-events", "none");
      (temp as any).marker("end", previewArrow);
    } catch (e) {
      /* noop */
    }
    try {
      slate.markersContainer?.front?.();
    } catch (e) {
      /* noop */
    }

    const norm = (vx: number, vy: number, fx: number, fy: number) => {
      const m = Math.hypot(vx, vy);
      if (m > 0.0001) return [vx / m, vy / m];
      const fm = Math.hypot(fx, fy) || 1;
      return [fx / fm, fy / fm];
    };
    // Point on an axis-aligned rect's edge along the direction center→(px,py).
    const edgePoint = (o: any, px: number, py: number) => {
      const cx = (o.x || 0) + (o.width || 0) / 2;
      const cy = (o.y || 0) + (o.height || 0) / 2;
      const dx = px - cx;
      const dy = py - cy;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return { x: cx, y: cy };
      const sxr = dx !== 0 ? (o.width || 0) / 2 / Math.abs(dx) : Infinity;
      const syr = dy !== 0 ? (o.height || 0) / 2 / Math.abs(dy) : Infinity;
      const sc = Math.min(sxr, syr);
      return { x: cx + dx * sc, y: cy + dy * sc };
    };

    let hovered: any = null;
    const clearHover = () => {
      if (hovered) {
        try {
          if (hovered._preHiStroke !== undefined) {
            hovered.node.backgroundRect?.attr?.("stroke", hovered._preHiStroke);
          }
          hovered.node.backgroundRect?.attr?.({
            "stroke-dasharray": null,
            "stroke-opacity": null,
          });
        } catch (e) {
          /* noop */
        }
        hovered = null;
      }
    };

    const toWorld = (clientX: number, clientY: number) => {
      try {
        return canvas.point(clientX, clientY);
      } catch (e) {
        return { x: sx, y: sy };
      }
    };

    const nodeUnder = (clientX: number, clientY: number): Node | null => {
      // Hide the preview (path + its arrow marker) so it doesn't intercept the
      // hit-test for the node underneath the pointer.
      let prevDisplay: string | undefined;
      try {
        prevDisplay = temp.node.style.display;
        temp.node.style.display = "none";
      } catch (e) {
        /* noop */
      }
      const el = document.elementFromPoint(clientX, clientY) as Element | null;
      try {
        if (prevDisplay !== undefined) temp.node.style.display = prevDisplay;
      } catch (e) {
        /* noop */
      }
      const g = (el as any)?.closest?.("[data-node-id]");
      const id = g?.getAttribute?.("data-node-id");
      if (id && id !== this.id) return slate.nodes?.one?.(id) || null;
      // elementFromPoint may land on a connection handle / resize handle (a global
      // overlay circle with NO node ancestor) that sits over a node — those aren't
      // drop targets. See THROUGH them: geometrically find the node whose rendered
      // box contains the pointer, so a drop over a dot still connects to its node.
      try {
        const nodes = slate.nodes?.allNodes || [];
        for (const n of nodes) {
          if (!n || n.id === this.id) continue;
          const box = document
            .querySelector(`#slateCanvas [data-node-id="${n.id}"]`)
            ?.getBoundingClientRect?.();
          // Small margin so a handle sitting just outside the edge still resolves.
          const pad = 14;
          if (
            box &&
            clientX >= box.left - pad &&
            clientX <= box.right + pad &&
            clientY >= box.top - pad &&
            clientY <= box.bottom + pad
          ) {
            return n;
          }
        }
      } catch (e) {
        /* noop */
      }
      return null;
    };

    // A governed note that may not be connected is neither a target nor empty
    // canvas: the connector does not attach to it and no note is created on it.
    const refusesConnectors = (node: Node | null) =>
      !!node && slate.capabilitiesOf?.(node).canConnect === false;

    const onMove = (ev: any) => {
      if (startEvent.pointerId != null && ev.pointerId !== startEvent.pointerId) return;
      const w = toWorld(ev.clientX, ev.clientY);
      const under = nodeUnder(ev.clientX, ev.clientY);
      const target = refusesConnectors(under) ? null : under;

      if (target && (target as any).options) {
        // Curve to a perpendicular approach on the hovered node so the arrow
        // tip meets its edge at ~90°, pointing at the node center.
        const to = (target as any).options;
        const tcx = (to.x || 0) + (to.width || 0) / 2;
        const tcy = (to.y || 0) + (to.height || 0) / 2;
        // Outline-aware attach so the PREVIEW matches the committed connector for
        // custom/svgContent shapes (arrow flush to the artwork, not the bbox);
        // falls back to the bbox edge if the outline can't be resolved.
        const oEdge = (node: any, opt: any, px: number, py: number) => {
          try {
            const g = node?.svgGroup;
            if (g) {
              const q = getClosestPointOnEdge(g, [px, py]);
              if (q && isFinite(q[0]) && isFinite(q[1]))
                return { x: q[0], y: q[1] };
            }
          } catch (e) {
            /* noop */
          }
          return edgePoint(opt, px, py);
        };
        const tp = oEdge(target, to, sx, sy); // target outline toward source
        const sp = oEdge(this, this.options, tcx, tcy); // source outline toward target center
        const dx = tp.x - sp.x;
        const dy = tp.y - sp.y;
        const dist = Math.hypot(dx, dy) || 1;
        const sDir = norm(sp.x - sx, sp.y - sy, dx, dy);
        const tDir = norm(tp.x - tcx, tp.y - tcy, -dx, -dy);
        const handle = Math.max(30, Math.min(dist * 0.45, 90));
        const cp1x = sp.x + sDir[0] * handle;
        const cp1y = sp.y + sDir[1] * handle;
        const cp2x = tp.x + tDir[0] * handle;
        const cp2y = tp.y + tDir[1] * handle;
        temp.plot(
          `M ${sp.x} ${sp.y} C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${tp.x} ${tp.y}`
        );
      } else {
        // Free drag: straight line from the source center to the pointer.
        temp.plot(`M ${sx} ${sy} L ${w.x} ${w.y}`);
      }

      if (target !== (hovered?.node || null)) {
        clearHover();
        if (target && (target as any).backgroundRect) {
          const br = (target as any).backgroundRect;
          hovered = { node: target, _preHiStroke: br.attr("stroke") };
          try {
            br.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
          } catch (e) {
            /* noop */
          }
        }
      }
    };

    const onUp = (ev: any) => {
      if (startEvent.pointerId != null && ev.pointerId !== startEvent.pointerId) return;
      window.removeEventListener("pointercancel", onUp, true);
      window.removeEventListener("pointermove", onMove, true);
      window.removeEventListener("pointerup", onUp, true);
      (this as any)._connectDragging = false;
      try {
        temp.remove();
        previewArrow?.remove?.();
        // Bulletproof: clear any stray preview paths too.
        const strays = (canvas.node as any).querySelectorAll(
          ".connect-drag-line"
        );
        strays.forEach((el: Element) => el.remove());
      } catch (e) {
        /* noop */
      }
      clearHover();
      if (ev.type === "pointercancel") return;
      const target = nodeUnder(ev.clientX, ev.clientY);
      if (refusesConnectors(target)) return;
      if (target && target.id !== this.id) {
        try {
          // Pin the new edge's target endpoint at the DROP point (normalized 0..1
          // anchor on the target node), so the arrow lands exactly where the user
          // dropped it (named bug #4) AND a second/parallel line to the same node
          // is visually distinct instead of overlapping the first at the auto edge
          // point.
          // The same rule as dropping a line's end (LineEnds.anchorForDrop): near the
          // note's edge the new line is pinned to that spot (so a second line to the same
          // note stays apart from the first); on its middle it follows the note.
          let data: any = undefined;
          try {
            const w = toWorld(ev.clientX, ev.clientY);
            const n = normalizedOn(boxOf(target), w);
            const anchor = anchorForDrop(n.x, n.y);
            if (anchor) data = { targetAnchor: anchor };
          } catch (e) {
            /* fall back to following the note */
          }
          this.relationships.addAssociation(target, data);
        } catch (e) {
          /* noop */
        }
      } else if (!target) {
        // Miro parity: dropping the connector on EMPTY canvas creates a NEW node
        // at the drop point, connected from this node — fast mind-map growth.
        try {
          const w = toWorld(ev.clientX, ev.clientY);
          // nodeUnder EXCLUDES this node (self), so a release back ON the source
          // also arrives here with target=null — that's a CANCEL, not empty canvas.
          // Guard against spawning a node on top of the source (a self-drop no-op).
          const o = this.options;
          const pad = 16;
          const overSelf =
            w.x >= (o.x || 0) - pad &&
            w.x <= (o.x || 0) + (o.width || 0) + pad &&
            w.y >= (o.y || 0) - pad &&
            w.y <= (o.y || 0) + (o.height || 0) + pad;
          if (!slate.isReadOnly?.() && !overSelf) {
            const nw = 120;
            const nh = 70;
            const newNode = slate.addNode({
              x: Math.round(w.x - nw / 2),
              y: Math.round(w.y - nh / 2),
              width: nw,
              height: nh,
              text: "",
            });
            if (newNode) {
              // Announced once, with the prompt to name it (beginNamingCreatedNode).
              newNode.announcedByCreator = true;
              // Connect once the new node has finished rendering (createAsync), so
              // the connector attaches to a laid-out shape; then hand it to the
              // person ready to name. The drop point is under the pointer, so the
              // view stays where it is.
              const connect = () => {
                try {
                  this.relationships.addAssociation(newNode);
                } catch (e) {
                  /* noop */
                }
                try {
                  if (slate.nodes?.one?.(newNode.id) === newNode)
                    this.beginNamingCreatedNode(newNode, "drop");
                } catch (e) {
                  /* noop */
                }
              };
              if ((newNode as any).ready?.then)
                (newNode as any).ready.then(connect);
              else connect();
            }
          }
        } catch (e) {
          /* noop */
        }
      }
    };

    window.addEventListener("pointermove", onMove, true);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onUp, true);
  }

  /** Called by the Slate when this node is deselected. */
  public onDeselected() {
    // Note: Slate now handles resize/rotate disabling
  }

  /**
   * A member of a group shows its plugs only once its group is entered (a closed group moves as one). A note left
   * alone in its group (the rest deleted) is selected on its own, so it keeps them.
   */
  private canUseConnectionHandles(): boolean {
    const gid = this.options.groupId;
    return (!gid || this.slate.getEnteredGroupId() === gid || this.slate.getGroupMembers(gid).length < 2) &&
      this.slate.options.enabled !== false && !this.slate.isReadOnly() &&
      !this.slate.isCommentOnly() && !this.options.isLocked &&
      this.slate.capabilitiesOf?.(this).canConnect !== false;
  }

  /** The plugs live outside the node group so their geometry does not affect the note. */
  public focusFirstConnectionHandle(): boolean {
    if (!this._connHandlesPinned || !this.connectionHandlesVisible || !this.canUseConnectionHandles()) return false;
    this.connectionHandles.top?.node.focus();
    return true;
  }

  // Connection Handles for New Node Creation
  private createConnectionHandles() {
    if (this.connectionHandles.container) {
      return;
    }

    // Create container for all connection handles at canvas level
    // IMPORTANT: Must be outside svgGroup to avoid affecting group's bbox during drag
    const container = (this.connectionHandles.container = this.slate.canvas.group());
    // Made late (when the note first shows its dots), it lands on top of everything: the line ends go back over it, so
    // a line's end sitting on a plug is the line's to grab (WebKit ordered it so, and then the plug took the press).
    // Already on top, they stay where they are and the plugs go in under them: moving them moves every line's ends.
    const ends = (this.slate as any).markersContainer, plugs = container.node;
    if (ends && plugs.previousSibling === ends.node) ends.node.before(plugs);
    else ends?.front();
    // The circles sit just OUTSIDE the node, so moving from node → circle briefly
    // leaves the node's hover region. Keep them alive while the pointer is over
    // the handle container (cancels the hide debounce).
    // Only while this note still holds the slate's hover: its circles may sit
    // over a neighbour the pointer has since moved onto, and must not come back.
    container.on("mouseenter", () =>
      this.revealConnHandlesOnHover(true)
    );
    container.on("mouseleave", () =>
      this.scheduleConnHandlesHide()
    );

    // The plug group is painted above the artwork, outside its normal tab order.
    // Include its buttons in sequential navigation only while the group has focus.
    const controls = container.attr("tabindex", -1);
    controls.on("focusin", () => {
      for (const direction of plugDirections) this.connectionHandles[direction]?.attr("tabindex", 0);
    });
    controls.on("focusout", (event: FocusEvent) => {
      if (controls.node.contains(event.relatedTarget as globalThis.Node | null)) return;
      for (const direction of plugDirections) this.connectionHandles[direction]?.attr("tabindex", -1);
    });

    void loadPlugPreview().catch(() => {});
    // Four plug dots round the note. Each is a small dot drawn over a larger invisible hit circle that takes
    // the same pointer events; both are sized in screen pixels (updateConnectionHandlePositions).
    plugDirections.forEach(direction => {
      const hit = container.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit");
      const handle = container
        .circle(0)
        .fill("#007cff")
        .stroke("#ffffff")
        .attr({ role: "button", tabindex: -1, "aria-label": plugLabels[direction] })
        .addClass(`connection-handle connection-handle-${direction}`);
      this.connectionHandles[direction] = handle;

      handle.on("keydown", (event: KeyboardEvent) => {
        if (event.key === "Tab" && event.shiftKey && direction === "top") {
          event.preventDefault();
          this.svgGroup.node.focus();
          return;
        }
        if (event.key === "Tab" && !event.shiftKey && direction === "left") {
          // The rotate knob is the selected note's last control, after the plugs.
          if (this.resizeRotate?.focusKnob()) {
            event.preventDefault();
            return;
          }
          // Native Tab now continues from the source to its next sibling or the page.
          this.svgGroup.node.focus();
          return;
        }
        if (event.key === "Escape") {
          this.svgGroup.node.focus();
          return; // The canvas deselects the focused node.
        }
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        event.stopPropagation();
        if (event.repeat || !this._connHandlesPinned || !this.canUseConnectionHandles()) return;
        this.createConnectedNode(direction, true);
      });

      for (const el of [hit, handle]) {
        el.node.style.cursor = "pointer";
        // The ghost of the note a click would add.
        el.on("mouseenter", () => this.showConnectionPreview(direction));
        el.on("mouseleave", (event: MouseEvent) => {
          // Moving between the dot and its hit circle keeps the ghost.
          if (event.relatedTarget !== hit.node && event.relatedTarget !== handle.node) this.hideConnectionPreview();
        });
        // A click adds a connected note in that direction.
        el.on("click", (event: any) => {
          event.stopPropagation();
          if (this.draggedPlug === handle || !this.canUseConnectionHandles()) return;
          this.createConnectedNode(direction, event.detail === 0 && this._connHandlesPinned);
        });
        // Miro-style: DRAG from a plug to connect to another note (or create one at the drop). Past a small
        // movement threshold the press hands off to startConnectDrag (as the plug tool does) and the click is ignored.
        el.node.style.touchAction = "none";
        el.on("pointerdown", (event: PointerEvent) => {
          this.beginPlugGesture(event, handle, event.pointerType === "touch"
            ? () => this.createConnectedNode(direction)
            : undefined);
        });
      }
    });
  }

  /** A touch on empty canvas can start at most 14 displayed CSS pixels from a selected plug. */
  public beginNearbyTouchConnection(event: PointerEvent): boolean {
    if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return false;
    let nearest: { direction: PlugDirection; handle: Circle } | undefined;
    let nearestDistance = 14;
    for (const direction of plugDirections) {
      const handle = this.connectionHandles[direction];
      if (!handle) continue;
      const r = handle.node.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - r.left - r.width / 2, event.clientY - r.top - r.height / 2);
      if (r.width && distance <= nearestDistance) {
        nearest = { direction, handle };
        nearestDistance = distance;
      }
    }
    if (!nearest) return false;
    const { direction, handle } = nearest;
    this.beginPlugGesture(event, handle, () => this.createConnectedNode(direction));
    return true;
  }

  private beginPlugGesture(event: PointerEvent, handle: Circle, onTouchTap?: () => void) {
    // A secondary press on a plug (right button, a Mac's Control-press) draws no line: it is the context menu's.
    if (this.slate.isReadOnly() || isSecondaryPress(event)) return;
    event.stopPropagation();
    this.draggedPlug = undefined;
    const canvas = this.slate.canvas.node;
    // The surrounding canvas still scrolls normally. Suppress native scrolling/click
    // synthesis only for the touch that actually acquired this connector.
    const preventScroll = (e: TouchEvent) => e.preventDefault();
    if (onTouchTap) canvas.addEventListener('touchstart', preventScroll, { capture: true, passive: false, once: true });
    const end = () => {
      canvas.removeEventListener('touchstart', preventScroll, true);
      window.removeEventListener('pointermove', move, true);
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', cancel, true);
    };
    const cancel = (e: PointerEvent) => { if (e.pointerId === event.pointerId) end(); };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      end();
      onTouchTap?.();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId || Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) <= 5) return;
      end();
      this.draggedPlug = handle;
      this.startConnectDrag(event);
    };
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', cancel, true);
  }

  /**
   * Places the plug dots: 9 px dots on 18 px hit circles, 12 px out from the middle of each edge. A coarse
   * pointer has no hover: its dots show on a selected note, where a touch up to 14 px from one takes it
   * (beginNearbyTouchConnection), so its hit circle is the dot itself. Every size is in screen pixels, so a dot looks the same at every zoom (as the rotate
   * knob does, RotateKnob.ts); the slate calls this again when the view zooms (Slate.frameViewChanged).
   */
  public updateConnectionHandlePositions() {
    const container = this.connectionHandles.container;
    if (!container || !this.connectionHandlesVisible) return;
    // Use the selector's target. Nested artwork has its own scaled viewBox;
    // using its units for plug offsets moves the plugs further away on every resize.
    const target = this.resizeTarget ?? this.backgroundRect;
    // A note that is no longer on the canvas has nowhere to put its connectors.
    if (!target?.root?.()) return;
    const { x, y, width, height } = target.bbox();
    const { matrix: m, cx, cy } = this.restingGeometry(target);
    // Canvas units per screen pixel.
    const px = 1 / ((container.node as any).getScreenCTM?.()?.a || 1);
    const hit = (globalThis.matchMedia?.("(pointer: coarse)")?.matches ? 4.5 : 9) * px;
    const mids = { top: [x + width / 2, y], right: [x + width, y + height / 2], bottom: [x + width / 2, y + height], left: [x, y + height / 2] };
    for (const direction of plugDirections) {
      const handle = this.connectionHandles[direction];
      if (!handle) continue;
      // The edge's middle on the canvas, then out along the line from the note's centre through it.
      const [lx, ly] = mids[direction];
      const ex = lx * m.a + ly * m.c + m.e, ey = lx * m.b + ly * m.d + m.f;
      const out = (12 * px) / (Math.hypot(ex - cx, ey - cy) || 1);
      const hx = ex + (ex - cx) * out, hy = ey + (ey - cy) * out;
      handle.radius(4.5 * px).center(hx, hy).attr("stroke-width", 1.5 * px);
      (handle.prev() as Circle | undefined)?.radius(hit).center(hx, hy);
    }
  }

  /**
   * Miro-style: reveal the plug-circles when the node is hovered (not just when
   * selected), so you can drag-to-connect without selecting first. A hide
   * debounce bridges the small gap between the node edge and the offset circles;
   * selection pins them (`_connHandlesPinned`); a connect-drag keeps them alive.
   */
  private wireConnectionHandleHover(): void {
    if (!this.svgGroup) return;
    this.svgGroup.on("mouseenter", () => {
      // The note last under the pointer: Enter on its selected group goes in on it (Keyboard.ts).
      (this.slate as any)._hoverNode = this;
      this.revealConnHandlesOnHover();
    });
    this.svgGroup.on("mouseleave", () => this.scheduleConnHandlesHide());
  }

  /**
   * One note at a time shows its plug-circles on hover: the slate remembers the
   * note that has them (`_connHoverOwner`). Entering another note hides the last
   * one's at once, unless selection pins them or a connect-drag holds them, so
   * moving across stacked or grouped notes (a card's rows, a frame and its
   * members) never leaves several notes' circles on screen together.
   */
  private revealConnHandlesOnHover(fromHandles = false): void {
    const slate: any = this.slate;
    const owner: Node | null | undefined = slate?._connHoverOwner;
    if ((fromHandles && owner !== this) || !this.canUseConnectionHandles()) return;
    // Don't reveal while this node is being dragged. The pointer stays over the
    // moving node so mouseenter re-fires, which re-showed the plug handles at their
    // stale (pre-drag) position — leaving "ghost" dots behind at the old spot while
    // the node moved away. dragstart hides them and dragend re-anchors them at the
    // new position (see makeDraggable), i.e. hide-on-mousedown / show-on-mouseup.
    // Nor on another note while one is dragged across it: a drag shows the dots of none but the drop (slate._moving).
    if (this.isDragging || slate?._moving) return;
    if (owner && owner !== this) owner.releaseConnHover();
    if (slate) slate._connHoverOwner = this;
    this.keepConnHandles();
    if (!this.connectionHandlesVisible) this.showConnectionHandles();
  }

  /**
   * Another note took the hover: hide these circles now (no debounce), unless
   * selection pins them or a connect-drag from them is under way.
   */
  public releaseConnHover(): void {
    const slate: any = this.slate;
    if (slate?._connHoverOwner === this) slate._connHoverOwner = null;
    this.keepConnHandles();
    if (this._connHandlesPinned || (this as any)._connectDragging) return;
    this.hideConnectionHandles();
  }

  /** End the wait after which a pointer that left takes the dots away. */
  private keepConnHandles(): void {
    clearTimeout(this._connHandleHideTimer!);
    this._connHandleHideTimer = null;
  }

  private scheduleConnHandlesHide(): void {
    if (this._connHandlesPinned) return; // selected → keep shown
    this.keepConnHandles();
    this._connHandleHideTimer = setTimeout(() => {
      this._connHandleHideTimer = null;
      if (this._connHandlesPinned || (this as any)._connectDragging) return;
      const slate: any = this.slate;
      if (slate?._connHoverOwner === this) slate._connHoverOwner = null;
      this.hideConnectionHandles();
    }, 220);
  }

  /**
   * Put resize/rotate away and hide the drag-to-connect plug handles for the
   * rest of a drag that has begun to move. The handles live in a global canvas
   * group (not this node's group), so they don't follow the node while it moves,
   * leaving "ghost" dots behind at the old position. Force-hide past the
   * selection pin; drag-end re-anchors them.
   */
  /** Raises the dragged note to the top of this screen's drawing (a frame holding notes stays under them). */
  private liftForDrag(): void {
    const slate: any = this.slate, el = this.svgGroup?.node;
    if (!el?.parentNode || slate.holdsNotes?.(this)) return;
    this._lifted = el;
    this.svgGroup.front();
    slate.markersContainer?.front?.();
  }

  /**
   * Puts a raised note back at its own place: before the next note in the slate's list (the saved order) drawn beside
   * it, as the list stands now (a teammate may have deleted or reordered notes meanwhile); with none after it, it stays
   * at the top. A note taken off the slate meanwhile has no place to go back to. The drag's touchcancel listener goes.
   * A note drawn at the back out of the list's order (atBack) says nothing of this one's place: before a board's next
   * column, a card would be behind all of them.
   */
  private putBack(): void {
    const el = this._lifted, p = el?.parentNode, s: any = this.slate, all = p && s.nodes.allNodes, i = all?.indexOf(this);
    this._unlost?.();
    if (s?._moving === this) s._moving = null;
    this._lifted = null;
    const next = p && i >= 0 && all.slice(i + 1).map((n: any) => !n.atBack && n.svgGroup?.node).find((n: any) => n?.parentNode === p);
    if (next) p.insertBefore(el, next);
  }

  private hideHandlesForDrag(): void {
    if ((this.slate as any)._moving === this) return;
    (this.slate as any)._moving = this;
    // The note really moves: a host's bar over the selection steps aside until it stops.
    (this.slate as any).frameGestureStart?.("drag");
    // Temporarily disable resize/rotate during drag for clean dragging. The
    // selection system restores it through updateSelectionResizeRotate.
    this.slate.disableNodeResizeRotate(this);
    this.slate.getSelectedNodes?.().forEach((n) => (n as any).hideConnectionHandles?.());
  }

  /**
   * Its plug dots and buttons stand on the slate, not in the note: they are put away while it is dragged, turned or sized
   * (slate._moving), until a drop has settled (isDragging, with the drag's start forgotten), or on its way to an angle,
   * and drawn again round it where it rests. Never again on a note removed from the slate (deleted, or replaced by
   * undo/redo) that a timer or a stale reference still holds.
   */
  private get inMotion(): boolean {
    return this._removed || !!this._turn || (this.slate as any)?._moving === this || (this.isDragging && !this.preDragPosition);
  }

  /** Its plug dots round it where it now lies, if the pointer is still on it. */
  public settleHover(): void {
    if (!this._connHandleHideTimer) this.revealConnHandlesOnHover(true);
    this.updateConnectionHandlePositions();
  }

  private showConnectionHandles() {
    if (this.inMotion) return;
    this.createConnectionHandles();

    this.connectionHandlesVisible = true;
    this.connectionHandles.container!.attr({ "aria-hidden": !this._connHandlesPinned, transform: null }).show();
    this.updateConnectionHandlePositions();
  }

  private hideConnectionHandles() {
    const { container } = this.connectionHandles;
    if (!container) return;

    this.connectionHandlesVisible = false;
    // The keyboard may be on a dot while the note moves: it keeps its place there, with nothing left to see or press.
    if (this.inMotion && container.node.contains(document.activeElement)) container.attr("transform", "scale(0)");
    else container.hide();
    this.hideConnectionPreview();
  }

  /**
   * The note's box at rest, in canvas coordinates: the matrix from `geo`'s own
   * units to the canvas, and the box's centre. A running or finished node
   * animation moves the drawn shape (a rectangle note is animated directly), so
   * the plug dots, the sibling preview and the sibling are placed from the
   * resting matrix (core/Animations.ts restingScreenCTM), never the frame.
   */
  private restingGeometry(geo: any): { matrix: any; cx: number; cy: number } {
    const bbox = geo.bbox();
    const rootMatrix = geo.root().screenCTM();
    let matrix: any;
    const resting = restingScreenCTM(geo.node);
    if (resting) {
      const r = new SvgMatrix(resting);
      matrix = rootMatrix.inverseO().multiplyO(r);
    } else {
      matrix = rootMatrix.inverseO().multiplyO(geo.screenCTM());
    }
    const lx = bbox.x + bbox.width / 2;
    const ly = bbox.y + bbox.height / 2;
    return { matrix, cx: lx * matrix.a + ly * matrix.c + matrix.e, cy: lx * matrix.b + ly * matrix.d + matrix.f };
  }

  /** The ghost for a hovered plug dot: drawn by plugPreview.ts, at once once it is here, else when it arrives. */
  private showConnectionPreview(direction: PlugDirection) {
    this._previewWanted = direction;
    if (plugPreview) return plugPreview.showPlugPreview(this, direction);
    void loadPlugPreview().then((m) => this._previewWanted === direction && m.showPlugPreview(this, direction), () => {});
  }

  private hideConnectionPreview() {
    this._previewWanted = undefined;
    if (this.connectionPreview?.container) {
      this.connectionPreview.container.remove();
      this.connectionPreview = undefined;
    }
  }

  /** Show connection handles (4 blue dots) on this node for creating connected siblings. */
  public enableConnectionHandles() {
    if (!this.canUseConnectionHandles()) return;
    // Pinned by selection → hover-leave won't hide them.
    this._connHandlesPinned = true;
    this.keepConnHandles();
    // Selection re-runs updateSelectionResizeRotate() during a drag or a turn, which
    // lands here: pinned but hidden then (inMotion), until it ends. A press that has
    // not moved yet (a click on the note) is no drag: the dots stay where they are.
    this.showConnectionHandles();
  }

  /** Hide connection handles on this node. */
  public disableConnectionHandles() {
    this._connHandlesPinned = false;
    this.hideConnectionHandles();
  }

  public isConnectionHandlesEnabled(): boolean {
    return this.connectionHandlesVisible;
  }

  /** @param focusChild the gesture came from the keyboard (or assistive technology) */
  private createConnectedNode(
    direction: PlugDirection, focusChild = false
  ): void {
    try {
      // Calculate position for new node (same as preview calculation)
      const nodeWidth = this.options.width!;
      const nodeHeight = this.options.height!;
      const spacing = 75;

      // Get the current node's rotation angle
      const rotationAngle = this.getRotation();
      const rotationRad = (rotationAngle * Math.PI) / 180;

      // Calculate direction vector in the rotated coordinate space
      let dirX = 0, dirY = 0;
      switch (direction) {
        case "top":
          dirX = 0;
          dirY = -1;
          break;
        case "right":
          dirX = 1;
          dirY = 0;
          break;
        case "bottom":
          dirX = 0;
          dirY = 1;
          break;
        case "left":
          dirX = -1;
          dirY = 0;
          break;
      }

      // Rotate the direction vector by the node's rotation angle
      const rotatedDirX = dirX * Math.cos(rotationRad) - dirY * Math.sin(rotationRad);
      const rotatedDirY = dirX * Math.sin(rotationRad) + dirY * Math.cos(rotationRad);

      // Get the ACTUAL center of the rotated shape (not the bbox center)
      // The note's box, measured like the plug dots and the preview (see showConnectionPreview).
      const geo = (this.resizeTarget ?? this.backgroundRect) as any;
      const { matrix: fromShapeToUiMatrix, cx: actualCenterX, cy: actualCenterY } = this.restingGeometry(geo);

      // Calculate new node position based on rotated direction
      // Use transformation matrix to get accurate edge distance (accounts for rotation)

      const bbox = geo.bbox();
      const bboxCenterX = bbox.x + bbox.width / 2;
      const bboxCenterY = bbox.y + bbox.height / 2;

      // Find the bbox edge position based on direction
      let bboxEdgeX, bboxEdgeY;
      switch (direction) {
        case 'top':
          bboxEdgeX = bboxCenterX;
          bboxEdgeY = bbox.y;
          break;
        case 'right':
          bboxEdgeX = bbox.x + bbox.width;
          bboxEdgeY = bboxCenterY;
          break;
        case 'bottom':
          bboxEdgeX = bboxCenterX;
          bboxEdgeY = bbox.y + bbox.height;
          break;
        case 'left':
          bboxEdgeX = bbox.x;
          bboxEdgeY = bboxCenterY;
          break;
      }

      // Transform edge position to world space (fromShapeToUiMatrix: the note at rest)

      const transformPoint = ([x, y]: number[], { a, b, c, d, e, f }: any) => {
        return [x * a + y * c + e, x * b + y * d + f];
      };

      const [worldEdgeX, worldEdgeY] = transformPoint([bboxEdgeX, bboxEdgeY], fromShapeToUiMatrix);

      // Calculate actual edge distance in world space
      const sourceEdgeDistance = Math.sqrt(
        Math.pow(worldEdgeX - actualCenterX, 2) + Math.pow(worldEdgeY - actualCenterY, 2)
      );

      const newNodeEdgeDistance = sourceEdgeDistance; // Same size and rotation

      // Position with consistent edge-to-edge gap
      // Total distance = source center to edge + gap + new node edge to center
      const totalDistance = sourceEdgeDistance + spacing + newNodeEdgeDistance;

      const newCenterX = actualCenterX + rotatedDirX * totalDistance;
      const newCenterY = actualCenterY + rotatedDirY * totalDistance;
      const newNodeX = newCenterX - nodeWidth / 2;
      const newNodeY = newCenterY - nodeHeight / 2;

      // Clone the current node's options for the new node (including rotation)
      const newNodeOptions = this.cloneNodeOptions(newNodeX, newNodeY, rotationAngle);

      // Create the new node via Slate
      const newNode = this.slate.addNode(newNodeOptions);

      if (!newNode) {
        console.error("NODE: not connected:");
        return;
      }

      debugLog(
        "CONNECTION_HANDLES_DEBUG: Created new node",
        newNode.id,
        "at",
        newNodeX,
        newNodeY
      );

      // Hide the preview and handles before creating connection
      this.hideConnectionPreview();

      // Announced once, with the prompt to name it (beginNamingCreatedNode).
      newNode.announcedByCreator = true;

      void newNode.ready.then(() => {
        if (this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(newNode.id) !== newNode) return;
        this.connectToNode(newNode);
        if (this.canUseConnectionHandles()) {
          this.beginNamingCreatedNode(newNode, focusChild ? "keyboard" : "plug");
        } else {
          this.slate.announceAdded(newNode);
        }
      }).catch(error => console.error("NODE: not connected:", error));
    } catch (error) {
      console.error(
        "NODE: not connected:",
        error
      );
    }
  }

  private cloneNodeOptions(x: number, y: number, rotationAngle?: number): any {
    // Generate unique ID for the new node
    const newId = "node_" + Math.random().toString(36).substr(2, 9);

    // Clone most options from current node but with new position and ID
    const options: any = {
      ...this.options,
      id: newId,
      x: x,
      y: y,
      text: "",
      // Inherit the source node's rotation angle so the new node MATCHES the drag preview,
      // but give it its OWN independent rotate object — a fresh object, NOT the shared
      // reference the `...this.options` spread would leave. That shared reference was the
      // bug: rotating the source LATER also rotated the new node (both pointed at the same
      // object, applied on the new node's next drag). A fresh copy makes each node rotate
      // independently from then on.
      rotate: {
        rotationAngle:
          (rotationAngle !== undefined
            ? rotationAngle
            : this.options.rotate?.rotationAngle) || 0,
      },
    };
    // What the note is in 3D is its own: a note joined to a hole is not one.
    for (const key in SOLID_OPTIONS) delete options[key];
    // Not the page, set or part this one is.
    designNow()?.pages.withoutOwn(options);

    return options;
  }

  private connectToNode(targetNode: any): void {
    // Route through the RELATIONSHIPS model, not connector.connectTo() directly.
    // addAssociation() (a) records the association in assocMap so it serializes
    // and survives a reload, (b) renders the connector line, and (c) broadcasts
    // "addRelationship" so peers get it too. Calling connector.connectTo()
    // directly was visual-only — the line neither synced to collaborators nor
    // survived a refresh (collab bugs #3 + #6).
    if (this.relationships) {
      // Don't duplicate an existing association
      if (this.relationships.getAssociation?.(targetNode.id)) {
        return;
      }
      this.relationships.addAssociation(targetNode);
      return;
    }

    // Fallback (relationships unavailable): visual-only connector
    if (!this.connector) {
      console.warn(
        "NODE_DEBUG: No connector for",
        this.id
      );
      return;
    }
    if (!this.connector.isEnabled()) this.connector.enable();
    this.connector.connectTo(targetNode);
  }
}
