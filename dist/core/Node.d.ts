import { G, Rect, Text, Circle, Ellipse } from "@svgdotjs/svg.js";
import { ResizeRotate, ResizeRotateOptions } from "./ResizeRotate";
import type { Slate } from "./Slate";
import { Connector, ConnectorOptions } from "./Connector";
import { Relationships } from "./Relationships";
import { Images } from "./Images";
import type { MediaNote } from "./MediaNote";
import { Editor } from "./Editor";
import { Links } from "./Links";
import { Filters } from "./Filters";
import { Menu } from "./Menu";
import type { DesignFields } from "../design/types";
import type { DragCancelReason } from "./DragPolicy";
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
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    name?: string;
    groupId?: string;
    text?: string;
    fontSize?: number;
    fontFamily?: string;
    fontColor?: string;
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
    textLines?: Array<{
        fontSize?: number;
        color?: string;
        weight?: "normal" | "bold";
    } | null>;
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
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    borderStyle?: "solid" | "dashed" | "dotted" | "-" | "." | "--." | "combo";
    borderOpacity?: number;
    borderDisplayOnly?: boolean;
    opacity?: number;
    shape?: string;
    vectorPath?: string;
    shapeHint?: string;
    /** Custom (path) shapes: how compound sub-paths fill (holes need evenodd). */
    fillRule?: "nonzero" | "evenodd";
    /** Custom shapes: where text sits, in 0..1 of the box (slateboxjs/shapes shapeTextBox). */
    textBox?: {
        x: number;
        y: number;
        w: number;
        h: number;
    } | null;
    /** Custom shapes: the library entry the outline came from. */
    shapeRef?: {
        id?: string;
        name?: string;
    };
    svgContent?: string;
    svgString?: string;
    image?: string;
    imageOrigWidth?: number;
    imageOrigHeight?: number;
    /** How the picture fills the shape: 'contain' (default, letterboxed) or 'cover' (cropped to fill). */
    imageFit?: "cover" | "contain";
    /** A video note: the video (operations/media.ts MediaValue); its poster is `image`. */
    media?: import("../operations/media").MediaValue;
    lineColor?: string;
    lineOpacity?: number;
    lineEffect?: string;
    lineType?: "bezier" | "linear" | "straight";
    lineCurveType?: "cubic" | "quadratic";
    lineCurviness?: number;
    lineWidth?: number;
    allowDrag?: boolean;
    isLocked?: boolean;
    allowMenu?: boolean;
    allowContext?: boolean;
    allowResize?: boolean;
    showMenu?: boolean;
    showColorTab?: boolean;
    showTextTab?: boolean;
    showAITab?: boolean;
    showShapeTab?: boolean;
    showImageTab?: boolean;
    showEffectTab?: boolean;
    isComment?: boolean;
    /** A template's category (operations key category): its name is categoryName. */
    isCategory?: boolean;
    categoryName?: string;
    humanTouch?: boolean;
    iconFor?: string;
    defaultShaped?: boolean;
    pinUnderneath?: boolean;
    rotate?: {
        rotationAngle?: number;
    };
    resizeRotate?: ResizeRotateOptions;
    connector?: ConnectorOptions;
    link?: NodeLinkOptions;
    filters?: NodeFilterOptions;
    animations?: NodeAnimationOptions;
    ai?: NodeAIOptions;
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
    customRender?: (group: G, options: NodeOptions) => void;
}
/**
 * Whether a note's outline takes its link badge in the top-right corner: a named box, or an outline drawn as a box
 * (a rounded rectangle's path, "M r 0 H …", as a board's notes and a course's are drawn).
 */
export declare function cornerBadged(name: string): boolean;
/**
 * Where a note's link badge (radius `r`) is centred, in note pixels: inside the
 * top-right corner of a rectangle, a rounded rectangle or a sticky note (every
 * named shape is drawn through the path pipeline, so the shape's name decides,
 * never whether a path was drawn); inside the top-right corner of a custom
 * outline's text area (`area`, where the outline is surely filled); on the round
 * edge at about 45 degrees for a circle or an ellipse; pulled in along the
 * diagonal for any other shape or SVG artwork, whose bounding-box corner is empty.
 */
export declare function linkBadgeCenter(shape: string, w: number, h: number, artwork?: boolean, r?: number, area?: {
    x: number;
    y: number;
    w: number;
    h: number;
} | null): {
    cx: number;
    cy: number;
};
export declare class Node {
    id: string;
    options: NodeOptions;
    svgGroup: G;
    backgroundRect: Rect | Circle | Ellipse | G;
    /**
     * For path shapes, backgroundRect is the nested <svg> wrapper used for
     * sizing/handles; the actual fill/stroke live on this inner <path>. Undefined
     * only for the unknown-shape compatibility rectangle and SVG-content setup.
     */
    contentPath?: any;
    resizeTarget?: any;
    textElement: Text;
    nestedSvg?: any;
    resizeRotate: ResizeRotate;
    connector: Connector;
    relationships: Relationships;
    images: Images;
    /** A video note (options.media): poster, play button, and the player when someone presses play. */
    media?: MediaNote;
    editor: Editor;
    links: Links;
    filters: Filters;
    menu: Menu;
    private connectionHandles;
    private connectionHandlesVisible;
    private draggedPlug?;
    private _connHandleHideTimer;
    private _connHandlesPinned;
    /** The plug dot whose ghost is wanted while plugPreview.ts is still on its way. */
    private _previewWanted?;
    private connectionPreview?;
    slate: Slate;
    private isDragging;
    private preDragPosition;
    /** Pointer travel (world units, each axis) at or under which a press on a note is a click, not a drag. */
    private static readonly CLICK_SLOP;
    private _dragStartPointer;
    private _groupDragSiblings;
    /** The alignment guides, with what a slate's pages add (design/guides.ts). */
    private get guide();
    /** The governed drag in progress on this note (see DragPolicy.ts). */
    private _governed;
    private _governanceApplied;
    /** The animated position() in flight, if any: where it ends, and what to tell when it gets there. */
    private _glide;
    /** The angle it is turning to, while it does (setRotation): what is kept of it meanwhile, as with a glide. */
    private _turn;
    /** Resolves when the node is fully created (SVG elements, connector, relationships, etc.) */
    ready: Promise<void>;
    private _lastClickTime;
    private _lifted;
    /** Drawn at the very back whatever its place in the slate's list (a board's column): no note is put back under it. */
    atBack?: boolean;
    private _doubleAt;
    private _unlost?;
    private _resolveReady;
    private _rejectReady;
    /** createAsync failed: the note keeps its options and lines, undrawn (Serialization's load guard). */
    private _initFailed;
    private _destroyed;
    /** Set by remove(): a note removed before it was drawn is never drawn. */
    private _removed;
    /** True once the note has been taken off its slate (deleted, or replaced by undo, redo or a load). */
    get isRemoved(): boolean;
    /**
     * Slate.addNode's own "Node added" stays quiet for this note: a connector gesture that made it says so itself, and
     * a load or an undo that drew it again brings no news.
     */
    announcedByCreator: boolean;
    private _svgViewboxTimeoutId;
    private _dragEndTimeoutId;
    private _previewViewboxTimeoutId;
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
    constructor(options: NodeOptions, slate: Slate);
    private createAsync;
    private finishCreate;
    /** Small "↗" badge shown on a node that has a link; clicking it follows the
     * link (Links.navigate). Rebuilt whenever the link changes (Links.set/unset).
     * Lives inside svgGroup so it tracks the node's position/size automatically.
     * A host may draw a note that opens another slate as a pile of cards instead
     * (events.linkStack, drillNav.ts), or a web link's badge outlined
     * (events.linkBadgeLook). */
    private _linkBadge?;
    /** The link badge's room the words were last wrapped around (linkBadgeRoom). */
    private _wrappedLinkRoom;
    updateLinkIndicator(): void;
    private createBackground;
    /**
     * Change the node's shape at runtime (U5). `shape` may be a named shape or a
     * raw SVG path string. Removes the old shape element, re-renders the new one
     * behind the text/content, and re-binds selection so resize/rotate follow the
     * new shape. No-op for SVG-content nodes.
     */
    setShape(shape: string, vectorPath?: string): void;
    private createText;
    /**
     * After its words are drawn: grown to fit them (from `height`), the host is told (events.onNotesSettled); drawn before
     * their font was here, they are fitted again once it is. That code (core/noteSettle.ts) is its own chunk, fetched when
     * a note is first drawn. `drawn`: the height a note had once first drawn.
     */
    private wordsDrawn;
    /**
     * Apply the node's fill opacity (options.opacity) to the shape element. Mirrors
     * what createBackground does on load, for the edit path (color pane opacity
     * slider), which otherwise only updated options.
     */
    applyOpacity(): void;
    /** What setNoteOpacity has drawn the whole note at (1 when it has never been called). */
    private _noteOpacity;
    /**
     * Draw the whole note (its fill, border, words, picture and link badge) at an opacity, for this screen only: never
     * saved, sent or undone. 0 hides it from the pointer and from a screen reader as well; 1 is the note as drawn. A host
     * shows a note to one person (a predict-then-reveal answer, workshops/learnRules.ts). `duration` fades to it.
     */
    setNoteOpacity(value: number, options?: {
        duration?: number;
    }): void;
    /** The opacity setNoteOpacity drew the note at. */
    get noteOpacity(): number;
    /**
     * Re-apply font (size / family / color / opacity) from options to the text
     * element and re-center for alignment. The text pane sends font changes via
     * onNodeTextChanged; without this they only updated options, never the render.
     */
    applyTextStyle(): void;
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
    private placeFromDragDelta;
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
    isCustomShape(): boolean;
    /**
     * Where text sits, in node pixels. A custom outline uses its stored text box
     * (or one measured once from its path); a named shape keeps its centred
     * inset; anything else gets the full box.
     */
    textArea(): {
        x: number;
        y: number;
        w: number;
        h: number;
        custom: boolean;
    };
    /**
     * The room (node pixels, each side) a link's badge takes from a corner-badged note's words: none without a shown
     * link, for artwork, for a pile drawn in place of the badge (a drill link), or on a note too narrow to give any.
     */
    private linkBadgeRoom;
    /**
     * The box text is placed in: a custom outline's text area, otherwise the
     * whole box; either one narrowed by options.textInset.
     */
    private placeArea;
    /** An area narrowed by the note's text inset (each side a share of the area). */
    private insetArea;
    /** The note's text inset (options.textInset), each side clamped to 0-0.45. */
    private textInsetSides;
    private shapeTextInset;
    /** Which paragraph each drawn line belongs to, when the note styles its paragraphs (textLines). */
    private _lineParas;
    /** How far the drawn lines after the first reach below it (the sum of their dy). */
    private _textExtraHeight;
    /** The note's paragraph styles (options.textLines), or null when it has none that style anything. */
    private lineStylesOf;
    /** Draw the words wrapped to the note, then style each paragraph's lines (textLines). */
    private renderWrappedText;
    /**
     * Give each drawn line its paragraph's size, colour and weight (textLines), and space
     * the lines by their own sizes (1.3 x the size when both are the same, SVG.js's
     * leading). Each line is placed by the baseline the text uses for its alignment, so the
     * step from one line to the next is measured where that baseline sits: top-aligned
     * text hangs each line from its top (the step is the line above's height and a gap),
     * bottom-aligned text sits on the alphabetic baseline (the line above's descent and
     * this line's ascent), centred text is placed by each line's middle (half of each).
     */
    private applyLineStyles;
    /**
     * Each drawn line carries the text's baseline itself. Chromium and Firefox pass dominant-baseline from the text to its
     * lines; WebKit (Safari on every iPhone, iPad and Mac) does not, so there each line sat on its alphabetic baseline: a
     * centred label about a third of its size too high, a top-aligned one about 0.8 of it, through its note's top. The
     * lines' own value is what Chromium already drew from the text, so nothing moves there; it goes into exports with them.
     */
    private baselineLines;
    private wrapTextToWidth;
    /**
     * Its width and height are meant, so its words do not change them: on a slate with a real size always, and for a note
     * given solid values unless its words are being typed (`typed`).
     */
    sizeMeant(typed?: boolean): boolean;
    /**
     * Grow the node's height so wrapped text fits inside it (Miro-style: nodes
     * grow to fit typed content). Only ever grows — never shrinks — to avoid
     * jumpiness when text is removed. Derived from the text, so it's re-applied on
     * load without needing to be persisted separately. No-op in headless tests
     * where getBBox is unavailable.
     */
    private fitHeightToText;
    /** Position the text element within the background shape based on alignment settings. */
    centerText(): void;
    /**
     * Shrink the rendered text to fit within the node bounds (Miro shape behavior).
     * Applies a uniform scale transform about the text's aligned edge; never grows
     * beyond 1 (the set size) and never shrinks below a readable floor.
     */
    private fitTextToNode;
    private makeDraggable;
    /**
     * After any drag (ordinary or governed) ends: tell a drag from a click, keep the
     * note selected, and put its handles back at the new position.
     */
    /**
     * A selected note glided back to where its drag began (a host refused the drop): its outline,
     * handles and plugs are drawn again round where it now is.
     */
    private reframeAfterGlide;
    private settleAfterDrag;
    /** Whether this note is still one of the slate's notes (remove() does not mark it destroyed). */
    private isOnSlate;
    /**
     * Show what a host policy allows on this note: a grab cursor on a note that may
     * be dragged, a plain one on a note that may not, and no pointer input, focus or
     * accessibility role at all on decoration. Ordinary notes are left untouched.
     */
    applyGovernance(): void;
    /** The press that may become a governed drag. Nothing is asked of the policy yet. */
    private beginGovernedDrag;
    private moveGovernedDrag;
    /** Put the held note under the pointer and let the policy know where it is. */
    private followGovernedPointer;
    /**
     * How fast the canvas should pan (CSS pixels a second, each axis) for a note held
     * at `gesture`: nothing in the middle of the visible canvas, faster the nearer the
     * pointer is to an edge. An edge only pulls once the pointer has travelled toward
     * it, so a note that starts beside an edge can be carried away from it in peace.
     */
    private edgePanVelocity;
    /**
     * While a governed note is held near an edge of the visible canvas, pan the canvas
     * toward that edge so the note can be carried to a place that started off screen.
     * The note stays under the pointer and the policy hears each step as a move.
     */
    private panWhileHeldNearEdge;
    /**
     * End a governed drag. With `release` the policy rules on the drop; without it
     * the drag was cancelled, which is a refusal. Either way nothing is broadcast:
     * the host persists what it accepted.
     */
    private finishGovernedDrag;
    /**
     * Abandon the governed drag in progress on this note, as a refusal: the note
     * glides back to where it started and the policy's onCancel runs.
     */
    cancelGovernedDrag(reason?: DragCancelReason): boolean;
    /**
     * Extract the pointer position in client coordinates from an svg.draggable
     * event (or a raw DOM event). svg.draggable exposes the source event at
     * event.detail.event; touch events carry it under touches/changedTouches.
     */
    private pointerFromDragEvent;
    /**
     * Where a drag of a note starts (`from`). Until the hand really moves it, that is wherever the note is: a glide, or
     * someone else, may be moving it, and a press alone leaves it to them. From then on the hand has it, and a glide ends.
     */
    private static dragFrom;
    position(x: number, y: number, callback?: () => void, easing?: any, duration?: number): void;
    /** Whether this note is part of its slate's selection. */
    private isSelected;
    /** Bring the node to the front of the SVG z-order. */
    /**
     * Raise this node to the top of the SVG z-order. When `persist` is true
     * (deliberate "bring to front"), it broadcasts + records an undo step. Pass
     * false for the transient raise on pointer-down/drag-start so a plain click
     * doesn't persist a z-order change or pollute the undo stack.
     */
    toFront(persist?: boolean): void;
    /** Send the node to the back of the SVG z-order. */
    toBack(persist?: boolean): void;
    /**
     * Comment-count badge (Miro-style): a small count bubble at the node's
     * top-right corner. NON-destructive — it lives in the node's SVG group (so it
     * tracks pan/zoom/position/rotation for free) and never touches the node's text
     * or fill. `resolved` picks the color (green = resolved, red = unresolved,
     * grey = unknown/empty). Pass count <= 0 (or call clearCommentBadge) to remove.
     */
    setCommentBadge(count: number, kind?: "resolved" | "unresolved" | "empty"): void;
    /** Remove the comment-count badge if present. */
    clearCommentBadge(): void;
    /**
     * Remove the node from the canvas (light teardown).
     * Cleans up DOM elements but does NOT disable sub-modules. Use `destroy()` for full teardown.
     */
    remove(): void;
    /**
     * Destroy the node completely, cleaning up all timers, event handlers,
     * and owned sub-modules. Pattern matches PanZoom.ts.
     */
    destroy(): void;
    /** Hide the node visually (sets display:none). */
    hide(): void;
    /** Show the node after hide(). */
    show(): void;
    /** What a screen reader says the note is: its words, else the words of the photo it shows. */
    label(): void;
    /**
     * Set the node[s text content. No-op on SVG content nodes.
     *
     * @param text - New text string
     */
    setText(text: string): void;
    /**
     * Redraw a size-aware outline (a rounded rectangle) at `width` x `height` in
     * the node's pixel space, so its corners keep their radius instead of
     * stretching with the box. A no-op for every other shape.
     */
    private redrawSizedOutline;
    /**
     * Resize the node to new dimensions. For circles, forces width === height.
     *
     * @param width  - New width
     * @param height - New height
     */
    setSize(width: number, height: number): void;
    /**
     * Change the node[s background and/or border colors.
     *
     * @param backgroundColor - New fill color (or undefined to keep current)
     * @param borderColor     - New stroke color (or undefined to keep current)
     */
    /** The note's own fill again (a gradient too), once its picture is taken away; its words stay readable on it. */
    refillShape(): void;
    /**
     * Apply a fill to `el` that may be a solid hex OR a v1-style "colorA-colorB" or
     * "90-colorA-colorB" gradient (slatebox.com stores gradient fills dash-separated; olderFill reads them). Without this a
     * gradient string was passed straight to SVG fill and rendered black.
     */
    private applyShapeFill;
    setColors(backgroundColor?: string, borderColor?: string): void;
    /**
     * Re-apply the border stroke (color / width / style / opacity) from options.
     * The app's border pane sends one { prop, val } at a time, so we repaint the
     * whole stroke from current options each change. borderStyle accepts the app's
     * symbols ('-', '.', '--.') or words ('dashed', 'dotted'); dash lengths scale
     * with the border width. No-op when there's no plain shape stroke (e.g. SVG
     * content / nested path shapes).
     */
    applyBorder(): void;
    /**
     * SVG stroke-dasharray for the current borderStyle, scaled by border width.
     * Accepts the app's symbols ('-', '.', '--.') and words ('dashed', 'dotted').
     * Returns "none" for solid. Shared by createBackground (load path) and
     * applyBorder (edit path) so border style survives a reload.
     */
    private borderDashArray;
    /** Lock the node, disabling drag and resize/rotate. */
    lock(): void;
    /** Unlock the node, re-enabling drag and resize/rotate. */
    unlock(): void;
    /** Enable resize and rotate handles. Delegates to the Slate for centralized selection management. */
    enableResizeRotate(): void;
    /** Disable resize and rotate handles. Delegates to the Slate. */
    disableResizeRotate(): void;
    /** Enable resize handles only. */
    enableResize(): void;
    /** Disable resize handles only. */
    disableResize(): void;
    /** Enable rotate handle only. */
    enableRotate(): void;
    /** Disable rotate handle only. */
    disableRotate(): void;
    isResizeRotateEnabled(): boolean;
    /**
     * Set the node[s rotation angle.
     *
     * @param angle - Rotation in degrees (positive = clockwise)
     */
    setRotation(angle: number, duration?: number): void;
    /**
     * The selection ring + plug-dots are positioned from the selected shape's
     * axis-aligned box, and their MutationObserver watches the shape elements —
     * but position and rotation live on the PARENT group transform, which those
     * observers never see. Interactive drags refresh via finalizeInteraction; this
     * call covers the non-drag paths (position(), setRotation, collab
     * onNodeRotated, group rotate, SlateOperations, host API) where nothing else
     * re-positions the decorations and they would strand at the old box.
     */
    private refreshSelectionDecorations;
    /**
     * Set the group's transform to translate(options.x, options.y) followed by a
     * rotation around the node's visual center. The shape/text are drawn at the
     * group's local origin, so position is a pure translate and rotation must be
     * COMPOSED on top of it — replacing the matrix (as an origin:'center' rotate
     * alone does) would drop the translate and fling the node far off-screen on
     * reload. Single source of truth for the group transform.
     */
    /** Tell the slate this note's place or size changed (for a host bar over the selection). */
    private queueGeometryNotice;
    private applyPositionAndRotation;
    /** Rotate the parent once. Text, image fills, custom paths and badges all follow. */
    applyInteractionRotation(angle: number): void;
    /** Normalize the plugin's local resize offset after its last mouse/touch frame. */
    finalizeInteraction(): void;
    /**
     * Get the current rotation angle. Reads from options.rotate first,
     * then falls back to svgGroup transform and backgroundRect transform.
     *
     * @returns Rotation angle in degrees
     */
    getRotation(): number;
    /** Enable the node[s connector so it can form connections to other nodes. */
    enableConnector(): void;
    /**
     * Enable connector with interactive features (selectable, draggable lines).
     *
     * @param makeInteractiveCallback - Optional callback after interactive features are set up
     */
    enableConnectorWithInteractive(makeInteractiveCallback?: boolean): void;
    /** Disable the node[s connector and remove all connections. */
    disableConnector(): void;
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
    connectTo(targetNode: any, connectionOptions?: any): import("./Connector").Connection | null;
    disconnectFrom(targetNode: any): boolean;
    disconnectAll(): void;
    /** @returns All connection objects for this node. */
    getConnections(): import("./Connector").Connection[];
    /**
     * Get a specific connection by target node ID.
     *
     * @param targetNodeId - The target node[s ID
     * @returns The connection object or null if not found
     */
    getConnection(targetNodeId: string): import("./Connector").Connection | null;
    isConnectorEnabled(): boolean;
    private calculatePathBounds;
    private setupSelectionBehavior;
    /**
     * Whether a plain click on this linked note follows its link in edit mode: the host
     * says so (events.followLinkOnClick), and no modifier key asks to select instead.
     */
    followsLinkOnClick(event?: any): boolean;
    /**
     * Ask the host application to render its text-editing pane (v1's
     * onTextPaneRequested contract). The callback the host invokes applies
     * the edits via the Editor. No-op for read-only viewers, locked nodes,
     * or when the host registered no handler.
     */
    requestTextPane(): void;
    /**
     * Double-click behaviour. Miro parity: double-clicking an ordinary text node
     * edits its text inline on the canvas. Comment nodes, SVG-content nodes, locked
     * / read-only nodes have no inline-editable text, so they fall back to the host
     * text pane. The properties drawer stays reachable either way via the selection
     * cog (which opens the same pane), so this doesn't remove drawer access.
     */
    handleDoubleClickEdit(): void;
    /**
     * Whether this note's text may be edited on the canvas right now. The same rules a
     * double-click follows: comments and artwork have no inline text, and locked notes,
     * read-only or comment-only viewers and disabled slates never open an editor.
     */
    canEditTextInline(): boolean;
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
    private beginNamingCreatedNode;
    private isResizeRotateHandle;
    /** Called by the Slate when this node is selected. */
    onSelected(): void;
    private _nodeCog?;
    /**
     * Show the node context toolbar (G1) — a compact strip CENTERED ABOVE the
     * node (legacy parity) with: delete, plug (drag-to-connect), cog (settings).
     * Only shown on single selection (Slate.updateSelectionResizeRotate drives it).
     *
     * Delete and plug are the engine's own. The cog only asks the host to open its
     * note settings (events.onMenuRequested), so it is drawn only when the host
     * supplied that callback: a button that could do nothing is not shown.
     */
    showNodeCog(): void;
    hideNodeCog(): void;
    /**
     * Plug drag-to-connect (G3): press the plug and drag — a dashed rubber-band
     * line follows the pointer from this node; dropping on another node creates an
     * association (connector) to it. Dropping on empty canvas does nothing.
     */
    startConnectDrag(startEvent: any): void;
    /** Called by the Slate when this node is deselected. */
    onDeselected(): void;
    /**
     * A member of a group shows its plugs only once its group is entered (a closed group moves as one). A note left
     * alone in its group (the rest deleted) is selected on its own, so it keeps them.
     */
    private canUseConnectionHandles;
    /** The plugs live outside the node group so their geometry does not affect the note. */
    focusFirstConnectionHandle(): boolean;
    private createConnectionHandles;
    /** A touch on empty canvas can start at most 14 displayed CSS pixels from a selected plug. */
    beginNearbyTouchConnection(event: PointerEvent): boolean;
    private beginPlugGesture;
    /**
     * Places the plug dots: 9 px dots on 18 px hit circles, 12 px out from the middle of each edge. A coarse
     * pointer has no hover: its dots show on a selected note, where a touch up to 14 px from one takes it
     * (beginNearbyTouchConnection), so its hit circle is the dot itself. Every size is in screen pixels, so a dot looks the same at every zoom (as the rotate
     * knob does, RotateKnob.ts); the slate calls this again when the view zooms (Slate.frameViewChanged).
     */
    updateConnectionHandlePositions(): void;
    /**
     * Miro-style: reveal the plug-circles when the node is hovered (not just when
     * selected), so you can drag-to-connect without selecting first. A hide
     * debounce bridges the small gap between the node edge and the offset circles;
     * selection pins them (`_connHandlesPinned`); a connect-drag keeps them alive.
     */
    private wireConnectionHandleHover;
    /**
     * One note at a time shows its plug-circles on hover: the slate remembers the
     * note that has them (`_connHoverOwner`). Entering another note hides the last
     * one's at once, unless selection pins them or a connect-drag holds them, so
     * moving across stacked or grouped notes (a card's rows, a frame and its
     * members) never leaves several notes' circles on screen together.
     */
    private revealConnHandlesOnHover;
    /**
     * Another note took the hover: hide these circles now (no debounce), unless
     * selection pins them or a connect-drag from them is under way.
     */
    releaseConnHover(): void;
    /** End the wait after which a pointer that left takes the dots away. */
    private keepConnHandles;
    private scheduleConnHandlesHide;
    /**
     * Put resize/rotate away and hide the drag-to-connect plug handles for the
     * rest of a drag that has begun to move. The handles live in a global canvas
     * group (not this node's group), so they don't follow the node while it moves,
     * leaving "ghost" dots behind at the old position. Force-hide past the
     * selection pin; drag-end re-anchors them.
     */
    /** Raises the dragged note to the top of this screen's drawing (a frame holding notes stays under them). */
    private liftForDrag;
    /**
     * Puts a raised note back at its own place: before the next note in the slate's list (the saved order) drawn beside
     * it, as the list stands now (a teammate may have deleted or reordered notes meanwhile); with none after it, it stays
     * at the top. A note taken off the slate meanwhile has no place to go back to. The drag's touchcancel listener goes.
     * A note drawn at the back out of the list's order (atBack) says nothing of this one's place: before a board's next
     * column, a card would be behind all of them.
     */
    private putBack;
    private hideHandlesForDrag;
    /**
     * Its plug dots and buttons stand on the slate, not in the note: they are put away while it is dragged, turned or sized
     * (slate._moving), until a drop has settled (isDragging, with the drag's start forgotten), or on its way to an angle,
     * and drawn again round it where it rests. Never again on a note removed from the slate (deleted, or replaced by
     * undo/redo) that a timer or a stale reference still holds.
     */
    private get inMotion();
    /** Its plug dots round it where it now lies, if the pointer is still on it. */
    settleHover(): void;
    private showConnectionHandles;
    private hideConnectionHandles;
    /**
     * The note's box at rest, in canvas coordinates: the matrix from `geo`'s own
     * units to the canvas, and the box's centre. A running or finished node
     * animation moves the drawn shape (a rectangle note is animated directly), so
     * the plug dots, the sibling preview and the sibling are placed from the
     * resting matrix (core/Animations.ts restingScreenCTM), never the frame.
     */
    private restingGeometry;
    /** The ghost for a hovered plug dot: drawn by plugPreview.ts, at once once it is here, else when it arrives. */
    private showConnectionPreview;
    private hideConnectionPreview;
    /** Show connection handles (4 blue dots) on this node for creating connected siblings. */
    enableConnectionHandles(): void;
    /** Hide connection handles on this node. */
    disableConnectionHandles(): void;
    isConnectionHandlesEnabled(): boolean;
    /** @param focusChild the gesture came from the keyboard (or assistive technology) */
    private createConnectedNode;
    private cloneNodeOptions;
    private connectToNode;
}
