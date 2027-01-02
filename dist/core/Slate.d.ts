import { Svg } from "@svgdotjs/svg.js";
import { type Box } from "./wordsExtent";
import { Node, NodeOptions } from "./Node";
import type { NodeLinkOptions } from "./Node";
import { NodesManager } from "./NodesManager";
import { Invoker } from "./Invoker";
import { PanZoom, PanZoomOptions } from "./PanZoom";
import type { BirdsEye, BirdsEyeOptions } from "./BirdsEye";
import { type SlateJSON } from "./Serialization";
import type { UndoRedo, HostStep, UndoRedoListener, UndoRedoState } from "./UndoRedo";
import type { InlineDraft } from "./Editor";
import { MultiSelection } from "./MultiSelection";
import { Grid } from "./Grid";
import type { NodeEffectKind, NodeEffectOptions } from "./effects";
import type { Keyboard } from "./Keyboard";
import type { MediaInput, MediaRequest } from "./MediaInput";
import type { ContextMenu } from "./ContextMenu";
import { type ExportOptions } from "./Export";
import { Collab, CollabUser, type NoteTrade, type NoteTrades } from "./Collab";
import type { SlatePackage } from "./SlatePackage";
import { type LayoutMove } from "./Layout";
import { Association } from "./Relationship";
import type { EndAnchor, EndState, LineEnd } from "./LineEnds";
import type { LineToolResult } from "./LineTool";
import { ZoomSlider } from "./ZoomSlider";
import type { Presentation } from "./Presentation";
import { Camera } from "./Camera";
import { type ViewCullHandle } from "./viewCullHandle";
import { type AnimationDef } from "./Animations";
import { type DragCancelReason, type DragPolicy, type NodeCapabilities, type NodeGovernance, type WorldPoint } from "./DragPolicy";
import type { FocusLeft } from "./keysAndEars";
/** Whether a note is an infographic's page: role backdrop, or role background with part page/backdrop or page/glow; or a design's page. */
export declare const isPageBackdrop: (node: {
    options?: Record<string, any>;
} | null | undefined) => boolean;
export interface SlateEvents {
    onSlateChanged?: (pkg: SlatePackage, collabUsers?: CollabUser[]) => void;
    /**
     * Called before the collab websocket connects. May return (or resolve to)
     * connection details: `{websocketUrl, websocketParams: {token, exp}, userName,
     * color, refreshWebsocketParams, ...}` — websocketParams carries the relay auth: a
     * v2 room token (its role decides whether this screen may edit), or the legacy
     * `{bearer, timestamp}`, sent only when no token is given. `refreshWebsocketParams(reason)`
     * resolves to fresh `{websocketParams}` for the same slate, or null when access ended.
     */
    onInitCollaboration?: (clientID: string) => void | Record<string, any> | Promise<void | Record<string, any>>;
    /**
     * Fresh relay credentials for this slate (instead of returning refreshWebsocketParams
     * from onInitCollaboration): same contract.
     */
    onRefreshCollaboration?: (reason: "expiring" | "expired" | "refused") => unknown | Promise<unknown>;
    /**
     * Whether this person has had these words of this note before, though the slate this page loaded says something else: work
     * done offline is stored before the room hears of it, so the room's words are then the old ones. Asked as the page joins
     * its room, only about a note changed before that (heldEdits.ts). Without it such words count as a teammate's, and stay.
     */
    onWordsSeen?: (nodeId: string, text: string) => boolean;
    /**
     * The ids of the notes the server handed over as this page opened the slate, a moment ago; null when it did not (a copy kept on
     * the device), or not lately. Asked as the page joins its room. A note among them that a whole slate in the room does not know
     * then stays: its page closed before it had the room. Without an answer it goes, as the room has it.
     */
    onStoredNotes?: () => string[] | null;
    /**
     * The ids of the notes this person took away before the page drew the slate (offline, in a page that closed). The page never had
     * them, so only the host can say so: a whole slate sent to the room names them as gone, and no page that joins puts them back.
     */
    onTakenAway?: () => string[];
    onTextPaneRequested?: (node: Node, cb: Function) => void;
    /**
     * A video address was pasted or dropped on the canvas (MediaInput). A host that
     * stores posters makes the media note itself; with no handler the slate makes
     * it, with no poster.
     */
    onMediaRequested?: (request: MediaRequest) => void;
    onLineMenuRequested?: (node: Node, association: Association, cb: Function) => void;
    onTakeSnapshot?: (opts?: Record<string, any>) => void;
    onConfirmRequested?: (title: string, msg: string, cb: Function) => void;
    onCollaborationUsersChanged?: (users: CollabUser[]) => void;
    onCollaborationUsersRemoved?: (users: CollabUser[]) => void;
    onCollaboration?: (pkg: SlatePackage) => void;
    onNodeDragged?: (node: Node, evt: MouseEvent) => void;
    onCanvasClicked?: (evt: MouseEvent) => void;
    /** Fired when a multi-node selection forms (nodes) or ends ([]) */
    onGroupSelection?: (selectedNodes: Node[]) => void;
    onImagesRequested?: (opts: Record<string, any>) => void;
    onRequestSave?: (opts?: Record<string, any>) => void;
    onCreateImage?: (opts: Record<string, any>, cb: Function) => void;
    onMenuRequested?: (node: Node, cb: Function) => void;
    /**
     * What is selected and where it is on screen, for a host that draws its own
     * context toolbar (see `SlateOptions.contextToolbar`). Fired when the selection
     * changes, once with `moving: true` when a drag, resize, rotate, pan or zoom of
     * the selection starts, and with `moving: false` and the new place when it ends.
     */
    onSelectionFrame?: (frame: SelectionFrame) => void;
    /**
     * A group was entered to edit its members one by one (a double-click, a slow second click, Enter), with its
     * groupId, or left (Escape, a click outside it), with null. Local to this viewer: never sent to the room.
     */
    onGroupEntered?: (groupId: string | null) => void;
    /**
     * Notes the canvas grew to fit their words as it drew them (on load, or a note drawn later:
     * added here, by the room or by an agent's run), batched: each with its size now and the size
     * it was drawn from. Nothing is sent to the room, saved or recorded for undo: a host that may
     * edit the slate stores the settled sizes itself, so every other picture of the slate (a
     * server's first view, an export, Present) draws the note as the canvas does.
     */
    onNotesSettled?: (notes: SettledNote[]) => void;
    /**
     * A font could not be had (no internet, or a font this host does not serve), so these notes' words are drawn in
     * another: the canvas, its measuring and its exports all use `drawnIn`. Fired for each batch of such notes, once a
     * note, for a host to say so. The notes keep the font they name. It is asked for again
     * by the next slate made in the page and by loadAllFonts(), and every note drawn without it is drawn in it once it comes.
     */
    onFontStandIn?: (standIn: {
        family: string;
        drawnIn: string;
        notes: string[];
    }) => void;
    isReadOnly?: () => boolean;
    isCommentOnly?: () => boolean;
    canRemoveComments?: () => boolean;
    /**
     * A note's link is being followed (its badge clicked or pressed with Enter, or the note
     * clicked in view mode). Return true when the host followed it itself (for example a link to
     * another slate of the same app opened in place); otherwise the engine opens a web address in
     * a new tab. `event` is the gesture, when there is one (modifier keys: open in a new tab).
     */
    onFollowLink?: (link: NodeLinkOptions, event: unknown, node: Node) => boolean | void;
    /** The glyph on a linked note's badge (one character or two); "↗" when unset or empty. */
    linkGlyph?: (link: NodeLinkOptions) => string | null | undefined;
    /** The badge's accessible name ("Open slate: Containers"); "Open link" when unset or empty. */
    linkLabel?: (link: NodeLinkOptions) => string | null | undefined;
    /**
     * Draw a note whose link opens another slate as the top card of a pile, `depth` cards (1-3) showing behind it,
     * in place of the round badge: return the depth, or null for the badge. The pile is the link (its name, keys
     * and clicks, the `node-link-badge` class); its drawing is fetched on first use (core/drillNav.ts).
     */
    linkStack?: (link: NodeLinkOptions, node: Node) => number | {
        depth: number;
    } | null | undefined;
    /** The badge's look: "solid" (the blue dot, the default) or "outline" (smaller, white with a blue ring). */
    linkBadgeLook?: (link: NodeLinkOptions) => "solid" | "outline" | null | undefined;
    /** The badge's hit radius in canvas px (at least 12: a 24 px target; a host on a phone asks for 22). */
    linkHitRadius?: () => number;
    /**
     * A plain click on a linked note (no modifier key, no drag) follows its link instead of
     * selecting the note when this returns true for it, in edit mode too (a note that opens a
     * nested slate, say). Shift, Cmd or Ctrl and a box selection still select it.
     */
    followLinkOnClick?: (node: Node, link: NodeLinkOptions) => boolean;
    /**
     * Narrow what may be done to a note the host keeps for itself (a note a recipe updates, say):
     * return the capabilities to take away (`{ canEditText: false }`), or null for none. Only false
     * values count, and only canMove, canResize, canRotate, canDuplicate, canConnect and
     * canEditText: removal, selection, saving and export stay the engine's and the host's own
     * (a host must still be able to remove its notes through the slate). `canDelete: false` keeps
     * people from deleting the note (the Delete key, the menus, the toolbar: Slate.mayDelete) and
     * nothing else.
     */
    nodeCapabilities?: (node: Node) => Partial<NodeCapabilities> | null | undefined;
}
/** See `SlateEvents.onNotesSettled`: a note grown to fit its words as it was drawn. */
export interface SettledNote {
    id: string;
    width: number;
    height: number;
    /** The size the note was drawn from (as stored, or as its package carried it). */
    before: {
        width: number;
        height: number;
    };
}
/** A box on screen, in client (viewport) pixels. */
export interface ScreenRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}
/** See `SlateEvents.onSelectionFrame`. */
export interface SelectionFrame {
    /** What is selected: one note, several notes, one line, or nothing. */
    kind: "node" | "nodes" | "line" | "lines" | "mixed" | "none";
    /** Note ids, or the line's association id. */
    ids: string[];
    /** The selection's box on screen (rotation included); null when nothing is selected. */
    rect: ScreenRect | null;
    /**
     * Screen pixels above `rect.top` taken by the engine's own handles (the rotate
     * handle and the top connect dot). A host bar whose bottom edge sits at
     * `rect.top - topClearance` or higher covers neither.
     */
    topClearance: number;
    /** True from the start of a drag, resize, rotate, pan or zoom until it ends. */
    moving: boolean;
    /** For a line: the note that owns it, its association and the other note. */
    line?: {
        nodeId: string;
        associationId: string;
        childId: string;
    };
    /**
     * For a line: the screen boxes of the notes at its two ends (start, then end).
     * A host bar placed over the line's span should stay off these as well.
     */
    avoid?: ScreenRect[];
}
export interface SlateOptions {
    /**
     * Who draws the selection's context toolbar. "engine" (the default) draws the
     * small pill (delete, connect, settings) above a selected note or line. "host"
     * draws nothing: the host draws its own bar from `events.onSelectionFrame`.
     */
    contextToolbar?: "engine" | "host";
    /**
     * false on a still picture of a slate (a slate's card, a gallery tile, a draft,
     * a presenter's overview): video notes show their poster, play button and
     * caption, and never play there. Videos play everywhere else (the default).
     */
    mediaPlayback?: boolean;
    id?: string;
    name?: string;
    description?: string;
    container?: string;
    instance?: string;
    shareId?: string;
    enabled?: boolean;
    allowDrag?: boolean;
    followMe?: boolean;
    mindMapMode?: boolean;
    autoResizeNodesBasedOnText?: boolean;
    useLayoutQuadrants?: boolean;
    autoEnableDefaultFilters?: boolean;
    showbirdsEye?: boolean;
    sizeOfbirdsEye?: number;
    showMultiSelect?: boolean;
    showZoom?: boolean;
    showUndoRedo?: boolean;
    showStatus?: boolean;
    showLocks?: boolean;
    isPublic?: boolean;
    isUnlisted?: boolean;
    isPrivate?: boolean;
    isTemplate?: boolean;
    basedOnTemplate?: string;
    allowCollaboration?: boolean;
    /**
     * The whole-slate replacement (undo/redo) this document was last built on:
     * the slate it belongs to and the replacement's place in the room's order.
     * Written by Collab, stored with the document, read again when it is loaded.
     */
    collabBaseline?: {
        id?: string;
        t: number;
        c: number;
        k?: string;
        /** The document has what an older page's replacement lacked (solidKeep.ts). */
        kept?: 1;
        /** From a host that put an earlier version back: what the room holds from before it is not applied (collabShared.ts Restored). */
        all?: number;
        seen?: number;
    };
    /**
     * The note and card trades the stored slate records (see Collab.NoteTrade), put on the document
     * by the host that loads it. Read once the document is drawn and never stored back: while the
     * room has not been told of a trade, the stored document says what the traded note is.
     */
    collabTrades?: NoteTrades;
    viewPort?: {
        originalWidth?: number;
        originalHeight?: number;
        width?: number;
        height?: number;
        left?: number;
        top?: number;
        showGrid?: boolean;
        gridSize?: number;
        /** A dragged note snaps to the edges and centers of its neighbors (with alignment guides; Alt holds it off). */
        snapToObjects?: boolean;
        snapToGrid?: boolean;
        /** Dashed alignment guides while notes are dragged (core/alignGuides.ts). On unless false. */
        alignmentGuides?: boolean;
        showCoordinates?: boolean;
        useInertiaScrolling?: boolean;
        zoom?: {
            r?: number;
            w?: number;
            h?: number;
        };
    };
    containerStyle?: {
        backgroundColor?: string;
        backgroundColorAsGradient?: boolean;
        backgroundGradientType?: "linear" | "radial";
        backgroundGradientColors?: string[];
        backgroundGradientStrategy?: "horizontal" | "vertical" | "diagonal";
        /** A linear gradient's angle in degrees, as CSS (0 runs bottom to top, 90 left to right). */
        backgroundGradientAngle?: number;
        backgroundImage?: string;
        backgroundSize?: "contain" | "cover" | "repeat";
        /** 0 to 0.8: how much of backgroundColor is laid over the picture, so notes on it stay readable. */
        backgroundDim?: number;
        backgroundEffect?: string;
        prevBackgroundColor?: string;
        /** Gradient stops with their own offsets (win over backgroundGradientColors when set). */
        backgroundGradientStops?: import("../operations/infographic").GradientStop[];
        /** Paper grain over the background. */
        backgroundGrain?: import("../operations/infographic").BackgroundGrain;
        /** Radial glows in canvas units, drawn behind the notes. */
        backgroundGlows?: import("../operations/infographic").BackgroundGlow[];
    };
    defaultLineColor?: string;
    /**
     * The style this slate wears: { id, overrides?, v }. A record only: the look itself is written
     * into the slate's background, its notes and its style art (real notes), never derived from it.
     */
    style?: {
        id: string;
        overrides?: Record<string, any>;
        v?: number;
    };
    /** The slate's real size and 3D (operations slate key space3d); absent, it has none yet. */
    space3d?: import("../solid/types").Space3d;
    layoutType?: "manual" | "auto";
    disableAutoLayoutOfManuallyPositionedNodes?: boolean;
    nodeOrder?: string[];
    huddleType?: "none" | "basic" | "advanced";
    huddleEnabled?: boolean;
    tags?: string[];
    templateMarkdown?: string;
    templatePrompt?: string;
    ai?: any;
    panZoom?: PanZoomOptions;
    birdsEye?: BirdsEyeOptions;
    events?: SlateEvents;
}
export declare class Slate {
    element: HTMLElement;
    canvas: Svg;
    nodes: NodesManager;
    invoker: Invoker;
    panZoom: PanZoom;
    /**
     * The bird's-eye view. With the main entry (slateboxjs) it is always here; with the canvas entry
     * (slateboxjs/canvas) it is created only for a slate that asks for it (options.birdsEye.enabled), once its
     * code has loaded, and is undefined until then.
     */
    birdsEye: BirdsEye;
    undoRedo: UndoRedo;
    /** Listeners given to onUndoRedo before the history arrived (the canvas entry loads it as the slate starts). */
    private _undoListenersWaiting;
    multiSelection: MultiSelection;
    grid: Grid;
    keyboard: Keyboard;
    /** A video address pasted or dropped on the canvas becomes a media note. */
    mediaInput: MediaInput;
    contextMenu: ContextMenu;
    collab: Collab;
    zoomSlider: ZoomSlider;
    presentation: Presentation;
    /** Eased camera flights over the viewbox (Prezi arcs, roll, cuts). */
    camera: Camera;
    /** Leaves notes far outside the view out of layout and paint, once a host enables it (core/viewCull.ts, fetched then). */
    viewCull: ViewCullHandle;
    /** The pages of this slate, once it has one: they change what some of its methods do (design/view.ts). */
    pages?: import("../design/view").SlatePages;
    /** Until what draws them is here (design/link.ts). */
    pagesReady?: Promise<void>;
    options: SlateOptions;
    linesContainer?: any;
    markersContainer?: any;
    /** The single active line-properties cog affordance (M1), if shown. */
    _activeLineCog?: any;
    /** The connectable whose endpoint handles are currently shown (L1/M8). */
    _activeLineConnectable?: any;
    /** The line tool while it is drawing (see LineTool.ts). */
    _lineTool: {
        nodeId: string;
        cancel: () => void;
    } | null;
    private selectedNodes;
    private groupResizeRotate;
    /**
     * The groupId currently "entered" for individual-member editing (Miro
     * double-click-into-group). When set, clicking a member of THIS group selects
     * just that member instead of expanding to the whole group. null = not inside
     * any group.
     */
    private _entered;
    private get enteredGroupId();
    /** Every way in or out of a group tells the host (events.onGroupEntered) and redraws the dashed outline. */
    private set enteredGroupId(value);
    /** The dashed outline round the entered group (outlineEnteredGroup). */
    private _groupOutline?;
    private _coordinateIntervalId;
    /**
     * Provenance of the last real pointerdown (client coords, whether it hit the
     * blank canvas itself, timestamp). Lets the canvas-click deselect tell a true
     * click on empty space apart from the trailing `click` of a drag whose
     * pointerdown happened elsewhere (rotate/resize handles, marquee, pan).
     */
    private _lastPointerDown;
    private _windowPointerDownHandler;
    private _othersChange;
    /** The pointers pressed on this canvas whose gesture is one undo step (see setupUndoGestures). */
    private _undoPointers;
    private _undoGestures?;
    private _destroyed;
    /** >0 while packages from the room or a document load are being applied (not the person's own edits). */
    private _applyingRemote;
    /** >0 while a change is made on this screen only (see {@link onlyHere}). */
    private _onlyHere;
    /** Host steps made on this screen that wait for the host's save (see {@link holdUntil}). */
    private _held;
    /** Document loads (loadJSON, undo, redo, a replacement from the room) that have not finished. */
    private _loadsInFlight;
    private _hadGroupSelection;
    private _emitDeferred;
    private _emitQueue;
    private _birdsEyeTimeoutId;
    private _coordDisplayTimeoutId;
    private _nodeNotifyTimeoutId;
    private _liveRegion;
    private _announcementsHeld;
    private _tick;
    /** What keeps the keyboard's place when a note goes or is drawn again: there once core/keysAndEars.ts is. */
    holdFocus?: () => () => void;
    tabFromLeft?: (back: boolean) => boolean;
    focusLeft?: FocusLeft | null;
    private _saidAt;
    private _resizeObserver;
    /** Hosts that govern some notes (see DragPolicy.ts). Empty on an ordinary slate. */
    private _dragPolicies;
    private _selectionListeners;
    private _selectionNoticeQueued;
    /** The line selected on the canvas (a click on it), if any. */
    private _selectedLine;
    /** Gestures of the selection under way (drag, resize, rotate, pan); see onSelectionFrame. */
    private _frameGestures;
    private _frameMovingSent;
    private _frameQueued;
    private _frameLastKey;
    private _frameViewTimer;
    private _frameSettleTimer;
    private _frameRecheck;
    /** >0 while a host is changing its own governed notes (see withPolicyAuthority). */
    private _policyAuthority;
    /** The governed note being dragged right now, if any. */
    _governedDragNode: Node | null;
    /**
     * v1-parity `slate.filters.availableFilters` — the node Effects pane reads
     * `node.slate.filters.availableFilters` (keyed by name, each with `types`) to
     * decide which effects to offer. Per-node application lives on `node.filters`.
     */
    get filters(): {
        availableFilters: Record<string, {
            types: string[];
        }>;
        availableAnimations: Record<string, AnimationDef>;
    };
    /**
     * Creates a new Slate — the main orchestrator for a diagramming canvas.
     *
     * Initializes the SVG canvas, sets up all sub-modules (nodes manager,
     * pan/zoom, selection, grid, keyboard shortcuts, undo/redo, etc.),
     * and attaches event handlers.
     *
     * @param element - CSS selector string or HTMLElement to mount the canvas on
     * @param options - Full slate configuration (see SlateOptions interface)
     * @throws If element is a selector string and no matching element is found
     *
     * @example
     * ```ts
     * import { Slate } from 'slateboxjs';
     * const slate = new Slate('#canvas', {
     *   viewPort: { originalWidth: 1200, originalHeight: 800 },
     *   panZoom: { enabled: true }
     * });
     * ```
     */
    constructor(element: string | HTMLElement, options?: SlateOptions);
    private init;
    /**
     * Destroy the Slate, cleaning up all sub-modules, timers, and event listeners.
     * Follows the PanZoom.ts pattern: clear timers → remove listeners → chain to owned objects.
     */
    destroy(): void;
    /** The host's hold on the arrow keys (claimArrowKeys), or null when the canvas has them. */
    private _arrowKeys;
    /**
     * Take the arrow keys over from the canvas (a presenter's Next and Back), or give them back with null. Every arrow
     * the canvas would act on (moving the keyboard focus between notes, nudging the selection) goes to `handler` first;
     * when it returns true the canvas leaves that key alone, otherwise it acts as before. A governed note's own keys
     * (a workshop card staged by the arrows while it is the selection) still come first, and a control outside the
     * canvas keeps its keys as always. The canvas does not call preventDefault for the handler: `() => true` simply
     * steps the canvas aside for a host that listens to the keys itself. Nothing is saved.
     */
    claimArrowKeys(handler: ((event: KeyboardEvent) => boolean | void) | null): void;
    /** The host's hold on the arrow keys, or null (see claimArrowKeys). */
    arrowKeysClaim(): ((event: KeyboardEvent) => boolean | void) | null;
    /**
     * Announce a message to screen readers via the hidden aria-live region.
     * Used for state changes: node add/remove, selection changes, zoom changes.
     */
    announce(msg: string, news?: boolean): void;
    /** Announce a new note: once it is there, or once the gesture that made it is done with it. */
    announceAdded(node: Node): void;
    /**
     * Run `fn` without live-region announcements, for a caller that will describe the
     * whole action in one announcement of its own.
     */
    withoutAnnouncements<T>(fn: () => T): T;
    /**
     * Emit a v1-compatible change package to the host application via
     * `options.events.onSlateChanged(pkg, collabUsers)`.
     *
     * Suppressed while a remote package is being applied (see
     * {@link beginRemoteApply}) so remote changes are never echoed back to the
     * host as local ones — mirroring v1's clientID filtering.
     *
     * @param type - v1 package type (e.g. "onNodeAdded", "onNodesMove")
     * @param data - v1-shaped package data
     */
    emitSlateChange(type: string, data?: Record<string, any>): void;
    /**
     * Broadcast a library-originated change to collaborators AND surface it to
     * the host (collab.send emits onSlateChanged — v1 echo semantics). This is
     * what interactive mutations (drag, resize, rotate, z-order, delete…) call:
     * in v1 every one of them went out through collab.send. Suppressed while a
     * remote package is being applied so remote changes never re-broadcast.
     */
    broadcast(type: string, data?: Record<string, any>): void;
    /**
     * Make a change on this screen only: nothing it broadcasts reaches collaborators or the
     * host's save, and nothing is recorded for undo (a host step records itself, see
     * {@link beginHostStep}). A host uses it for a step that only its own save makes real (a
     * note and a card trading places): the person sees it at once, and the host sends it with
     * {@link sendHeld} once saved. Until then nobody else, and no one who joins, has seen it.
     */
    onlyHere<T>(change: () => T): T;
    /**
     * Send packages for a change made with {@link onlyHere}, once the host has saved it: to
     * collaborators (and so to the host's save), or to the host alone without collaboration.
     * Sent even while a package from the room is being applied: it is this person's own change.
     */
    sendHeld(packages: SlatePackage[]): void;
    /**
     * The note and card trades the host's server has stored (the newest trade of each note) and
     * the workshop revision they are complete through. A trade this screen has not drawn is drawn
     * now, and the room is told of any it has not been (see Collab.settleTrades). Call it before
     * telling the slate a trade of this person's own was saved.
     */
    settleTrades(trades: Record<string, NoteTrade> | null | undefined, through?: number): void;
    /** The workshop revision through which this screen draws every trade: for the drawing save. */
    tradesThrough(): number;
    /**
     * A trade of this person's own, of note `id`, waits for the host's answer: until then a trade the
     * server tells of is not drawn over this screen's copy of the note (see Collab.holdTrade).
     */
    holdTrade(id: string, answer: unknown): void;
    /** Draw a traded note as the server's trade has it again (this person's own copy was taken away). */
    keepTrade(id: string): void;
    /**
     * A host step made with {@link onlyHere} waits for `saved`, the host's own save of it. The
     * host's drawing save can wait for every such step with {@link whenHeldSettled}, so it never
     * stores a step its own save has not made real.
     */
    holdUntil(saved: Promise<unknown>): void;
    /** True while a host step made on this screen waits for its save. */
    hasHeldChanges(): boolean;
    /** Resolves once no host step waits for its save (saved, refused or failed). */
    whenHeldSettled(): Promise<void>;
    /** Record a debounced undo checkpoint for a document-mutating package. */
    recordUndoFor(type: string): void;
    /**
     * A press on this canvas (a drag, a resize, a rotation, a line drawn, a marquee) is one
     * undo step, whatever it changes and however many packages it sends: the step is
     * recorded when the last pointer pressed on the canvas is let go.
     */
    private setupUndoGestures;
    /** Undo this person's last step on this slate. False when there was nothing to undo. */
    undo(): boolean;
    /** Redo the step this person last undid. False when there was nothing to redo. */
    redo(): boolean;
    /** Whether this person has a step to undo. */
    canUndo(): boolean;
    /** Whether this person has an undone step to redo. */
    canRedo(): boolean;
    /** Whether there is something to undo and to redo, with the steps' names when their hosts gave them. */
    undoRedoState(): UndoRedoState;
    /**
     * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
     * undo or redo did (for a host's Undo and Redo controls). Returns a function that stops it.
     */
    onUndoRedo(listener: UndoRedoListener): () => void;
    /**
     * Record a step the host made in its own state (a board's cards on its server) as the next
     * step of this person's undo history, undone and redone by the host (see HostStep).
     */
    recordHostStep(step: HostStep): void;
    /**
     * Draw a change someone else made (an agent's saved run, another page's import) on this
     * canvas: it is not a step of this person's own, and their undo history takes it in so
     * that no undo of theirs takes it away (see UndoRedo.absorbRemote). `change` may return
     * a promise: the history takes it in once it has settled.
     */
    othersChange<T>(change: () => T | Promise<T>): Promise<T>;
    /** Under way while {@link othersChange} or {@link ownStep} draws: an undo waits for it. */
    othersDrawing: Promise<unknown> | null;
    private drawForOthers;
    /**
     * Draw a change of this person's own that their server already holds (a Keep in Ask
     * Slatebox, an import into this slate) as one step of their undo history: everything it
     * draws is recorded together once it has settled. Changes drawn one after another this
     * way, with no pause between them, are one step.
     */
    ownStep<T>(change: () => T | Promise<T>): Promise<T>;
    /** True while {@link othersChange} draws someone else's change: nothing it sends is this person's step. */
    drawingOthersChange(): boolean;
    /**
     * Broadcast types that change the viewport/presence, not document state. One list with the room's, so the two cannot
     * part. UndoRedo already moved the history pointer before broadcasting REPLACED; recording it again would create a
     * duplicate step.
     */
    private static readonly NON_UNDOABLE;
    /** Queue onSlateChanged packages until flushEmits() (v1 collab-init timing). */
    deferEmits(): void;
    /** Deliver queued packages and resume synchronous emission. */
    flushEmits(): void;
    /**
     * Apply `options.containerStyle` (background color / gradient / image) to
     * the container element. v1's canvas.refreshBackground equivalent — called
     * during init and again after loadJSON replaces the options.
     */
    applyContainerStyle(): void;
    /**
     * v1: host-supplied permission check — true when the viewer cannot edit. Also true
     * when the collaboration relay granted this screen only a read role (its room token):
     * every edit guard then holds, so a viewer never makes a change it could not send.
     */
    isReadOnly(): boolean;
    /** v1: host-supplied permission check — true when only comments are allowed. */
    isCommentOnly(): boolean;
    /** v1: host-supplied permission check for removing comment nodes. */
    canRemoveComments(): boolean;
    /**
     * Suppress emitSlateChange while applying a remote package (v1 echo semantics).
     * Calls nest: a package that loads a whole document holds its own begin until
     * the load has finished, long after the caller that applied the package ended
     * its own. Emission resumes when every begin has ended.
     */
    beginRemoteApply(): void;
    /**
     * Re-enable emitSlateChange after a remote package has been applied. Every package (an agent's plan, another
     * person's change, a host pane's) and every load, undo and redo ends here, so the overview map draws it too.
     */
    endRemoteApply(): void;
    /**
     * Set by a host that makes the canvas, and joins the room, before it loads the slate's document: done once that is in,
     * then null again. What the room says meanwhile waits for it however long it takes (whenBuilt gives up on a load after
     * a while), and one that never comes lets nothing in: it would be drawn on an empty canvas (collabRoom.ts).
     */
    opening?: Promise<void> | null;
    /** True while a document load is in flight (see holdUntilLoaded). */
    isLoading(): boolean;
    /** A document load started: nothing from the room is applied until it has finished. */
    holdUntilLoaded<T>(load: Promise<T>): Promise<T>;
    /**
     * Resolves once every note is drawn and no document load is in flight, or
     * `null` when that is already so. A note is built a moment after it is added,
     * and a whole document takes longer: a package applied before then (a name for
     * a note not yet drawn, a second replacement of a slate still loading) is lost
     * or lands on the wrong notes. Collab waits on this between packages.
     */
    whenBuilt(): Promise<void> | null;
    /** `told` hears first whenever the view pans or zooms, then whoever heard before. */
    private onView;
    /** Tell a host's bar over the selection when the view pans or zooms. */
    private setupFrameCallbacks;
    private setupCoordinateCallbacks;
    private addCoordinateDisplay;
    /** The readout's own update (coordinateReadout.ts sets it once the readout is drawn); nothing before. */
    private _coordReadout;
    private updateCoordinateDisplay;
    private makeResponsive;
    /**
     * Add a new node to the slate.
     *
     * @param options - Node options including position, size, text, shape, colors, etc.
     * @returns The newly created Node instance
     *
     * @example
     * ```ts
     * slate.addNode({
     *   id: 'my-node', x: 200, y: 150,
     *   width: 120, height: 80, text: 'Hello',
     *   shape: 'rectangle', backgroundColor: '#4ecdc4'
     * });
     * ```
     */
    addNode(options?: Partial<NodeOptions>): Node;
    /**
     * Paste and Duplicate: copies of these notes (their options, each with the id of the note it is from), `offset` right
     * and down, then the lines between them (`edges`), then the copies selected. A copy is on the copy of its page when
     * that was copied too, and copies of notes that were a group are a group of their own (one of them alone is in none).
     * addNode says each one is new, so they are saved and reach everyone.
     */
    addCopies(sources: any[], offset: number, edges: any[]): Node[];
    /** Remove a node by ID. */
    removeNode(id: string): boolean;
    /**
     * Notify that a node has changed (position, rotation, added, removed)
     * This triggers BirdsEye refresh if enabled
     */
    notifyNodeChanged(node?: Node): void;
    /** @returns The node with the given ID, or undefined if not found. */
    getNode(id: string): Node | undefined;
    /** @returns All nodes currently on the slate. */
    getAllNodes(): Node[];
    /**
     * Keep the lines under the notes (core/lineLayer.ts): the lines group goes after the frames at the
     * back and before every other note, whatever order the notes and lines were drawn in. Cheap when
     * nothing moved; called after anything that draws a line, adds a note or changes the notes' order.
     */
    keepLinesUnderNotes(): void;
    /**
     * Keep every frame behind the notes it holds (core/frameLayer.ts): a note that wholly holds a
     * smaller note paints before it, whatever was moved, resized, raised or loaded last. The saved
     * order (the note list) is put right first, then the drawing; the lines follow (keepLinesUnderNotes).
     *
     * `persist` sends a changed list order to the room and the host's save, as one more step of the
     * change that asked for it (a drop, a resize, a raise). Without it the list changes on this screen
     * only, and the next save keeps it (a load). `list: false` puts the drawing right and leaves the
     * list alone (the drawing-only raise of a note being pressed or dragged). Returns whether anything
     * moved.
     */
    /** Whether `node` wholly holds another note on the slate: it is a frame (core/frameLayer.ts). */
    holdsNotes(node: Node): boolean;
    keepFramesBehind({ persist, list }?: {
        persist?: boolean;
        list?: boolean;
    }): boolean;
    /** @returns The SVG root canvas (used as the viewport for pan/zoom). */
    getViewport(): Svg;
    /** @returns Promise resolving to the SVG root canvas. */
    getViewportAsync(): Promise<Svg>;
    /** Enable pan and zoom interactions. */
    enablePanZoom(): void;
    /** Disable pan and zoom interactions. */
    disablePanZoom(): void;
    /** Enable canvas panning. */
    enablePan(): void;
    /** Disable canvas panning. */
    disablePan(): void;
    /** Enable canvas zoom. */
    enableZoom(): void;
    /** Disable canvas zoom. */
    disableZoom(): void;
    /**
     * Pan to a specific position.
     * @param point - { x, y } target position
     */
    pan(point: {
        x: number;
        y: number;
    }): void;
    /**
     * Pan by a relative delta.
     * @param delta - { dx, dy } distance to pan
     */
    panBy(delta: {
        x: number;
        y: number;
    }): void;
    /**
     * Set the zoom level.
     * @param level - Zoom factor (1 = 100%)
     */
    zoom(level: number): void;
    /**
     * Zoom by a relative factor.
     * @param factor - Multiplier applied to current zoom
     */
    zoomBy(factor: number): void;
    /** Zoom in one step. */
    zoomIn(): void;
    /** Zoom out one step. */
    zoomOut(): void;
    /**
     * Zoom centered on a point.
     * @param level - Target zoom level
     * @param point - { x, y } focus point
     */
    zoomAtPoint(level: number, point: {
        x: number;
        y: number;
    }): void;
    /** Reset both pan and zoom to defaults. */
    resetPanZoom(): void;
    /** Reset zoom to 100%. */
    resetZoom(): void;
    /** Reset pan position to origin. */
    resetPan(): void;
    /** The boxes of the words on the slate's lines, for a host that frames the slate itself: a fit holds them as well as the notes. */
    lineWords(): Required<Box>[];
    /** Zoom/pan to fit all nodes in the viewport. */
    fitToContent(): void;
    /**
     * Show a region of the world (a workshop's `bounds`, say) as large as its width
     * allows, up to `maxZoom`. Taller than the canvas, it starts at the top and the
     * rest is reached by panning: the fit for a board on a phone.
     *
     * @param region  world coordinates
     * @param padding room left at each side, in world units
     * @param maxZoom the largest scale to use (1 = 100%, the default)
     */
    fitToWidth(region: {
        x: number;
        y: number;
        width: number;
        height: number;
    }, padding?: number, maxZoom?: number): void;
    /** Pan to center all nodes in the viewport. */
    centerContent(): void;
    /** @returns Current zoom level (1 = 100%). */
    getZoom(): number;
    /** @returns Current pan position as { x, y }. */
    getPan(): {
        x: number;
        y: number;
    };
    /**
     * Notify pan/zoom that the viewport was resized: the view box takes the element's size now,
     * keeping the zoom and the view's centre, as the ResizeObserver would on its next turn. A host
     * that changes the canvas's size itself (a panel beside or under it opening or closing) calls
     * this in the same task, so nothing reads or paints a view box shaped for the old size: with
     * preserveAspectRatio "slice", a taller element would otherwise crop the view's sides.
     */
    resizePanZoom(): void;
    /**
     * Keep the viewBox 1:1 with the container pixel size across resizes so the
     * infinite canvas always fills its element and never distorts. Preserves
     * the current zoom level and the world-point at the viewBox center.
     */
    private _setupResizeObserver;
    /** The element size the view box was last shaped for (0 until first measured). */
    private _viewSizeW;
    private _viewSizeH;
    /**
     * Shape the view box to the element's pixel size, keeping the zoom and the world point at the
     * view's centre. Does nothing when the size is the one already taken. Shared by the
     * ResizeObserver and resizePanZoom, so a size taken by one is not taken again by the other.
     */
    private _syncViewBoxToElement;
    /**
     * Bounding-box orientation of the current content (v1 contract):
     * `{orientation, width, height, left, top}` computed over all nodes with
     * 10px padding, falling back to the viewport dimensions when empty.
     */
    getOrientation(): {
        orientation: "landscape" | "portrait";
        width: number;
        height: number;
        left: number;
        top: number;
    };
    /**
     * A press on a button a board draws on the canvas (`data-press`: what a press on it does, and to what). Drawn again
     * before the release, the button is another element and the browser gives it no click. The release is that click only
     * on the same button of the same board, by the same pointer, hardly moved, with no other press in between. A finger's
     * own click may still follow, on the button drawn since: it is the same press, not a second tap, and goes nowhere.
     */
    private followPress;
    private setupSelectionHandling;
    /**
     * Select one or more nodes on the slate.
     *
     * This is the SINGLE ORCHESTRATOR for selection. It:
     * 1. Clears current selection unless addToSelection is true
     * 2. Adds the specified nodes to the selection set
     * 3. Calls updateSelectionResizeRotate() to enable handles on selected nodes
     * 4. Tells onSelectionChange listeners and the host's events.onSelectionFrame
     *
     * @param nodes - Array of nodes to select
     * @param addToSelection - If true, adds to existing selection instead of replacing it
     *
     * @example
     * ```ts
     * // Select a single node
     * slate.selectNodes([node]);
     * // Add to existing selection
     * slate.selectNodes([node2, node3], true);
     * ```
     */
    selectNodes(nodes: Node[], addToSelection?: boolean): void;
    /** Re-evaluate which nodes should have resize/rotate handles based on current selection. */
    private _decoRefreshQueued;
    /**
     * Coalesce decoration-refresh storms (group rotate, collab bursts, paste +
     * rotate) into ONE overlay rebuild per animation frame. Idempotent and
     * cheap: the rebuild disables/re-enables handles for the whole selection,
     * so per-node calls must not each trigger a full pipeline pass.
     */
    queueSelectionDecorationRefresh(): void;
    updateSelectionResizeRotate(): void;
    /** Request resize/rotate enable for a specific node (checked against selection). */
    enableNodeResizeRotate(node: Node): void;
    /** Disable resize/rotate for a specific node. */
    disableNodeResizeRotate(node: Node): void;
    private disableGroupResizeRotate;
    private createGroupResizeRotate;
    private calculateGroupBoundingBox;
    /**
     * A note's box as you see it (turned about its middle), not its un-rotated option box: what alignment, the group outline
     * and the selection frame go by.
     */
    private boxOf;
    /** The notes' rotation-aware box, together. */
    private extentOf;
    /** Select a single node (convenience wrapper for selectNodes). */
    selectNode(node: Node): void;
    /**
     * Hear about changes to the selection. The listener is called with the notes now
     * selected, once per turn of the event loop in which the selection changed (a
     * click that replaces one selection with another is one call, not two). Returns a
     * function that stops listening.
     */
    onSelectionChange(listener: (selected: Node[]) => void): () => void;
    /** The selection changed; tell the listeners once the change has settled. */
    private selectionChanged;
    /**
     * Delete the selected notes, as the Delete key does: not for a viewer, not a
     * note the host governs, and a comment only where comments may be removed.
     */
    deleteSelection(): void;
    /** Duplicate the selected notes, as the right-click menu does, and select the copies. */
    duplicateSelection(): void;
    /** True when the host draws the context toolbar and the engine draws no pill. */
    hostDrawsToolbar(): boolean;
    /**
     * What is selected and where it is on screen now (see `onSelectionFrame`).
     * `moving` is true while a drag, resize, rotate, pan or zoom is under way.
     */
    getSelectionFrame(): SelectionFrame;
    /** The line selected on the canvas, with its association, or null. */
    getSelectedLine(): {
        node: Node;
        association: any;
    } | null;
    /**
     * Remove the selected line, the same way the engine's own pill does (the change
     * is broadcast, saved and undoable like any removed connection). False when no
     * line is selected or the line may not be removed.
     */
    removeSelectedLine(): boolean;
    /**
     * Select a line, as clicking it does: its end handles show (each marking
     * whether it follows its note, is pinned or is free) and the host hears of it
     * through onSelectionFrame. False when the note holds no such line.
     */
    selectLine(nodeId: string, associationId: string): boolean;
    /**
     * Where an end of a line is on its note now, as a normalized anchor {x, y}
     * (pinning it there keeps it exactly where it is), or null for a free end.
     */
    lineEndAnchor(nodeId: string, associationId: string, which: LineEnd): EndAnchor | null;
    /** Whether an end of a line follows its note, is pinned to a spot on its edge, or is free. */
    lineEndState(nodeId: string, associationId: string, which: LineEnd): EndState | null;
    /**
     * Pin an end of a line where it is now ("pinned"), at a spot on its note's
     * edge ({x, y}), or let it follow its note ("follow"). Saved, shared and
     * undoable. False for a free end, or when the slate cannot be edited.
     */
    setLineEnd(nodeId: string, associationId: string, which: LineEnd, mode: "follow" | "pinned" | EndAnchor): boolean;
    /**
     * The line tool: a line follows the pointer from the note; a click or tap on
     * another note connects to it, on empty canvas leaves its end free there;
     * Escape cancels. Resolves with what happened (see LineTool.ts).
     */
    startLineFrom(node: Node | string): Promise<LineToolResult>;
    /** Stop the line tool, if it is drawing. */
    cancelLineTool(): void;
    /** True while the line tool is drawing a line. */
    isDrawingLine(): boolean;
    /** Called by the connector when a line is selected on the canvas. */
    setSelectedLine(node: Node, associationId: string, childId: string, connectable: any): void;
    /** A gesture of the selection started (drag, resize, rotate, pan). See onSelectionFrame. */
    frameGestureStart(key: string): void;
    /** That gesture ended: once nothing else is moving, the frame is sent again, still. */
    frameGestureEnd(key: string): void;
    /**
     * The view changed (a pan or zoom step, or the canvas was resized). Each step
     * restarts a short wait; the frame is still again once the steps stop.
     */
    frameViewChanged(): void;
    /** A note's place or size changed outside a gesture: the frame may have moved. */
    nodeGeometryChanged(node: Node): void;
    private sendMovingFrame;
    private settleFrameSoon;
    /** Send the frame once the current change has settled (coalesced, and only when it changed). */
    private scheduleSelectionFrame;
    /**
     * A light dashed outline round the entered group's members, so it reads that they are being edited one by
     * one (Escape steps out). Its line stays 1.5 screen px at every zoom; hidden while something moves.
     */
    private outlineEnteredGroup;
    private emitSelectionFrame;
    /** The notes' (rotated) boxes, together, on screen. */
    private screenRectOfNodes;
    /**
     * Room above the frame taken by the engine's handles: the top connect dot and
     * the rotate handle of one note, or the group's rotate knob. Read from what is
     * drawn when it is there, otherwise from the handles' known offsets.
     */
    private measureTopClearance;
    /** Deselect a single node. */
    deselectNode(node: Node): void;
    /**
     * A note's outline, handles, plugs and cog live outside the note, in an overlay
     * the selection pass reaches only through the notes still on the slate. A note
     * leaving the selection (deselected, removed, or replaced by an undo) puts them
     * away itself, or they stay round empty canvas. NodesManager.clear() calls it for a
     * selected note a whole-slate replace takes away (the selection itself is dropped by
     * notifyNotesReplaced, once hosts have read it).
     * @internal
     */
    putAwaySelectionUi(node: Node): void;
    /** Deselect all currently selected nodes. */
    /** Remove the active line cog + endpoint handles (M1/L1), if any. */
    clearLineCog(): void;
    clearSelection(): void;
    /** @returns Array of currently selected nodes. */
    getSelectedNodes(): Node[];
    /** @returns The first selected node, or null if none selected. */
    getSelectedNode(): Node | null;
    /**
     * Align the selected (or given) nodes to their shared bounding box (Miro-style).
     * mode: left | centerH | right | top | middle | bottom. Broadcasts onNodesMove
     * so the change persists + syncs to collab. No-op for < 2 nodes.
     */
    alignNodes(mode: string, nodes?: Node[]): void;
    /**
     * Evenly distribute the selected (or given) nodes along an axis so the gaps
     * between them are equal; the outermost two stay put. axis: horizontal |
     * vertical. Broadcasts onNodesMove. No-op for < 3 nodes.
     */
    distributeNodes(axis: string, nodes?: Node[]): void;
    private layoutBoxOf;
    private moveToPositions;
    /** All nodes belonging to the given groupId (empty if none/falsy). */
    getGroupMembers(groupId: string | null | undefined): Node[];
    /** The groupId of a node, or null if it isn't grouped. */
    getGroupIdOf(node: Node): string | null;
    /** True if the node is a member of any group. */
    isGrouped(node: Node): boolean;
    /** The groupId currently entered for member editing, or null. */
    getEnteredGroupId(): string | null;
    /**
     * Expand a node list to include every group-mate of any grouped node in it
     * (deduped, order-stable). Used so lock/rotate/etc. apply to whole groups.
     */
    private expandToGroups;
    /**
     * Group the selected (or given) nodes into ONE group so they select/move/rotate/
     * lock as a unit. Assigns a fresh groupId to every member (flattening any prior
     * groups in the selection into the new one, Miro-style). Persists via onNodesMove
     * and re-selects the whole new group. No-op for < 2 nodes.
     * @returns the new groupId, or null if nothing was grouped.
     */
    groupNodes(nodes?: Node[]): string | null;
    /**
     * Ungroup: dissolve every group represented in the selected (or given) nodes by
     * clearing each member's groupId. Persists and keeps the nodes multi-selected.
     */
    ungroupNodes(nodes?: Node[]): void;
    /**
     * Lock the selected (or given) nodes — and, for any grouped node, its whole
     * group — disabling drag/resize. Persists via onNodesMove.
     */
    lockNodes(nodes?: Node[]): void;
    /** Unlock the selected (or given) nodes and their groups. */
    unlockNodes(nodes?: Node[]): void;
    private setLocked;
    /** True if every given (or selected) node is locked. */
    isSelectionLocked(nodes?: Node[]): boolean;
    /**
     * Enter a group for individual-member editing (Miro double-click-into-group).
     * Selects `member` if given, else the first member. While entered, clicking a
     * member selects just that member instead of the whole group.
     */
    enterGroup(groupId: string, member?: Node): void;
    /** Exit the currently-entered group and re-select it as a whole. */
    exitGroup(): void;
    /**
     * Register a host policy for some notes (see {@link DragPolicy}). The policy says
     * which notes it governs and what a person may do to each; it is asked before a
     * governed note is dragged, while it moves, and when it is released.
     *
     * @returns a function that removes the policy and returns its notes to ordinary behaviour.
     */
    setDragPolicy(policy: DragPolicy): () => void;
    /**
     * Whether `node` may be dragged although the slate is view-only: a governed note whose policy says so
     * (viewOnlyMove), such as a learner's answer chip on a knowledge check. Never an ordinary note.
     */
    movesWhileViewOnly(node: Node | null | undefined): boolean;
    /**
     * A small, transient effect on one note, by id: a ripple as an answer lands, a pulse on its lane, a glow on a right
     * answer, a gentle shake on one that is not (core/effects). Never saved. Answers whether anything was drawn. The
     * legacy Raphael shape has no effect() at all: hosts call it as slate.effect?.(...) and get nothing there.
     * flow, travel and sweep play across notes (core/pathEffects): a connector's id (or a note's with options.to), a path.
     */
    effect(nodeId: string, kind: NodeEffectKind, options?: NodeEffectOptions): boolean;
    /** Fetch the effects module ahead of the first effect (a host that is about to give feedback calls this). */
    preloadEffects(): Promise<void>;
    /**
     * Whether `node`'s text may be edited in place although the slate is view-only: a governed note whose policy says so
     * (viewOnlyEdit with canEditText), such as a learner's written answer. Never an ordinary note.
     */
    editsWhileViewOnly(node: Node | null | undefined): boolean;
    /** Whether the note an element of the canvas belongs to may be written in on a view-only slate (editsWhileViewOnly). */
    viewOnlyEditorAt(target: EventTarget | null | undefined): boolean;
    /**
     * Whether a finger pressed on this element of the canvas pans the slate as empty canvas does: the element
     * is part of a note that never moves (locked, or drawn with allowDrag off, so no drag is attached to it)
     * and takes no other gesture there (words a person writes in, a note a policy lets move, a plug dot, a
     * handle, a host's own control drawn in the note). A course stop is art baked in as such notes, so a
     * finger on a phone nearly always lands on one: the slate did not move under it, though the player
     * paused its path for the pan it saw.
     */
    fingerPansAt(target: EventTarget | null | undefined): boolean;
    /** Whether the note an element of the canvas belongs to (its [data-node-id] group) may be dragged on a view-only slate. */
    viewOnlyMoverAt(target: EventTarget | null | undefined): boolean;
    /** The policy governing `node` and the note's capabilities, or null for an ordinary note. */
    governanceOf(node: Node | null | undefined): NodeGovernance | null;
    /**
     * What may be done to `node` right now. Ordinary notes can do everything; so can
     * governed notes while their host is changing them (withPolicyAuthority).
     */
    capabilitiesOf(node: Node | null | undefined): Readonly<NodeCapabilities>;
    /**
     * Whether a person may delete `node` (the Delete key, the menus, the toolbar): not a locked note,
     * nor one a policy keeps, nor one its host answers canDelete false for (events.nodeCapabilities).
     * The host's answer stops a person only: capabilitiesOf leaves removal alone, so the host's own
     * code (and slate.removeNode) can still take the note away.
     */
    mayDelete(node: Node | null | undefined): boolean;
    /**
     * Whether a person may move `node` by hand (a drag, a group drag, a nudge, tidy): not a locked
     * note, nor one its host or a policy holds still (canMove false).
     */
    mayMove(node: Node | null | undefined): boolean;
    /** True when the host's events.nodeCapabilities takes something away from `node`. */
    isHostNarrowed(node: Node | null | undefined): boolean;
    /** What the host's events.nodeCapabilities takes away from `node` (only false values), or null. */
    private hostCapabilities;
    /** True for a governed note that is a drawing of host state (left out of saves and undo). */
    isDerivedNode(node: Node | null | undefined): boolean;
    /** The notes among `nodes` (default: all) that no policy governs. */
    freeNodes(nodes?: Node[]): Node[];
    /**
     * Run `fn` as the host that owns the governed notes: capability checks pass
     * (the host may remove or connect its own notes) and nothing is broadcast.
     */
    withPolicyAuthority<T>(fn: () => T): T;
    /** End a governed drag in progress as a refusal. Returns whether there was one. */
    cancelGovernedDrag(reason?: DragCancelReason): boolean;
    /**
     * Re-apply what governance shows on each note (cursor, focusability, pointer
     * input). Call it after a policy starts or stops claiming notes.
     */
    refreshGovernance(): void;
    /**
     * Take the inline edit in progress, if any, before a load replaces every note
     * (loadJSON, or an undo or redo, this person's or someone else's): the load
     * destroys the note being edited and its editor with it. Give the result to
     * {@link resumeInlineDraft} once the load has finished.
     */
    takeInlineDraft(): {
        id: string;
        draft: InlineDraft;
    } | null;
    /**
     * Open the edit taken by {@link takeInlineDraft} again on the note's new copy,
     * with the text typed so far and the caret where it was, so the person goes on
     * typing as if nothing had happened. Nothing is opened when the note is gone,
     * or when an edit is already open elsewhere.
     */
    resumeInlineDraft(saved: {
        id: string;
        draft: InlineDraft;
    } | null): boolean;
    /**
     * Show the policies an ordinary note on the move (see DragPolicy.onFreeMove). Only a
     * single ordinary note is offered; a group drag and a governed note are not.
     */
    offerFreeMove(node: Node, point: WorldPoint): void;
    /**
     * Offer a dropped ordinary note to the policies (see DragPolicy.onFreeDrop). The first
     * that takes or refuses it decides; with none, the drop is an ordinary move.
     */
    offerFreeDrop(node: Node, point: WorldPoint, from: WorldPoint): "taken" | "refused" | null;
    /**
     * Offer several ordinary notes dropped together to the policies (see
     * DragPolicy.onFreeGroupDrop). The first that takes or refuses them decides; with none,
     * the drop is an ordinary move.
     */
    offerFreeGroupDrop(nodes: Node[], point: WorldPoint, from?: WorldPoint[]): "taken" | "refused" | null;
    /** Tell the policies an ordinary note's words were committed (see DragPolicy.onFreeTextCommit). */
    offerFreeTextCommit(node: Node): void;
    /** What each policy keeps with an undo record (see DragPolicy.undoState). Null when none keeps anything. */
    undoHostState(): Map<DragPolicy, unknown> | null;
    /** This person's undo or redo went back to a record: hand each policy what it kept with it. */
    restoreUndoHostState(state: unknown, notes: {
        added: string[];
        removed: string[];
    }): void;
    /**
     * A host is about to change its own state and the drawing together as one step (a
     * note becoming one of its governed notes, or the other way round). Records any edit
     * still waiting to be recorded as its own step, and brings what the host keeps with
     * the current record up to date, so an undo goes back to exactly this moment.
     */
    beginHostStep(): void;
    /** Record the step begun with {@link beginHostStep} once its changes are made. */
    endHostStep(): void;
    /** Tell each policy that loadJSON / undo / redo replaced the slate's notes. */
    notifyNotesReplaced(): void;
    /**
     * loadJSON, undo and redo replace every note by a new one, even where the id
     * stays the same. A selection kept across that holds notes that are no longer
     * on the slate: nothing shows as selected, yet Delete still acts on them, and
     * the next selection change tries to draw connectors for a note that is gone
     * ("Cannot read properties of null (reading 'screenCTM')"). Notes that were
     * replaced leave the selection.
     */
    private dropReplacedFromSelection;
    /**
     * Remove governed notes from a change package, or return null when nothing is
     * left of it. Used for packages leaving this slate (broadcast) and arriving from
     * collaborators, so a governed note is changed only by its host.
     */
    screenGovernedPackage(type: string, data: Record<string, any> | any[] | undefined): any;
    /** A note arrived and is drawn: each policy hears of it (DragPolicy.onNodeAdded). */
    nodeAdded(node: Node): void;
    /** Hand a line change that touches a governed note to the policy that governs it (once per policy). */
    private offerGovernedLine;
    /** Keep governed and decoration notes out of selections they may not join. */
    private screenSelection;
    /** Convert a point on screen (clientX/clientY) to world coordinates. */
    clientToWorld(point: {
        x: number;
        y: number;
    }): WorldPoint;
    /** Convert a world point to screen (client) coordinates, through the current pan and zoom. */
    worldToClient(point: WorldPoint): {
        x: number;
        y: number;
    };
    /**
     * The topmost note under a world point, by each note's (rotated) box.
     *
     * @param point  world coordinates (see clientToWorld)
     * @param nodes  the notes to consider; defaults to every note on the slate
     * @param options.padding  extra world units around each box that still count
     * @param options.exclude  a note to ignore (for example the one being dragged)
     */
    hitTestNodes(point: WorldPoint, nodes?: Node[], options?: {
        padding?: number;
        exclude?: Node | null;
    }): Node | null;
    /**
     * Whether something in this slate's element lies over the drawing (zoom buttons, a host's bar): not in the drawing, and
     * not what holds it. A press there is its own. (A part the press itself took off the page counts as the drawing's.)
     */
    liesOver(target?: any): boolean;
    /**
     * Export the slate to a JSON string in v1-compatible format.
     *
     * @param nodes - Optional subset of nodes to include
     * @param asPresentation - If true, includes presentation ordering
     * @returns JSON string
     */
    exportJSON(nodes?: Node[], asPresentation?: boolean): string;
    /**
     * Load a v1-compatible JSON string or object into this slate.
     *
     * @param json - JSON string or SlateJSON object
     * @param preserve - If true, merge with existing nodes instead of replacing
     * @param skipZoom - If true, don't adjust zoom/pan after load
     * @param useMainCanvas - Reserved for future use
     * @param load - `partial`: one piece of a load taken in slices (a still, boards/still.ts). The passes a load ends
     *   with (paint order, view culling, the room's baseline, the undo baseline) are left for settleLoad, called once
     *   after the last piece, so k pieces cost one load rather than k passes over every note made so far.
     *   `linesOnly`: the piece only draws lines between notes an earlier piece made (they are not re-placed).
     *   `history: false`: no undo baseline (a read-only canvas keeps no history).
     */
    loadJSON(json: string | SlateJSON, preserve?: boolean, skipZoom?: boolean, useMainCanvas?: boolean, load?: {
        partial?: boolean;
        linesOnly?: boolean;
        history?: boolean;
    }): Promise<void>;
    /**
     * Finish a load taken in pieces (loadJSON with `partial`): the paint order, view culling, the room's baseline and
     * (unless `history` is false) the undo baseline, each once for the whole document.
     */
    settleLoad({ history }?: {
        history?: boolean;
    }): void;
    /** What every load ends with, once its notes and the paint order are in place. */
    private loaded;
    /**
     * Take a snapshot of the current slate state.
     * Used by undo/redo system.
     *
     * @returns SlateJSON object (not stringified)
     */
    snapshot(): SlateJSON;
    /**
     * Export the slate as an SVG string.
     */
    svg(opts?: ExportOptions, callback?: (svg: string) => void): string;
    /**
     * Export the slate as a PNG (async).
     */
    png(opts?: ExportOptions, callback?: (result: string | Blob) => void): Promise<string | Blob>;
    /**
     * Synchronous-style PNG export (returns a Promise).
     * Alias for png() for v1 compatibility.
     */
    pngSync(opts?: ExportOptions): Promise<string | Blob>;
    /** Remove overlapping nodes by pushing them apart */
    /** Optimize Layout: the shared tidy layout over the slate's notes, saved as one move. */
    removeLayoutOverlaps(gap?: number): void;
    /** Apply pre-computed layout moves */
    applyLayout(moves: LayoutMove[], cb?: () => void, noAnimation?: boolean): void;
    /** Package current node positions for layout transfer */
    packageLayout(): LayoutMove[];
    /** Show lock icons on all locked nodes */
    displayLocks(): void;
    /** Hide all lock icons */
    hideLocks(): void;
    /** Load all fonts used by nodes in this slate */
    loadAllFonts(): Promise<void>;
}
