export interface PanZoomOptions {
    enabled?: boolean;
    panning?: boolean;
    pinchZoom?: boolean;
    wheelZoom?: boolean;
    panButton?: number;
    oneFingerPan?: boolean;
    margins?: {
        top?: number;
        left?: number;
        right?: number;
        bottom?: number;
    } | false;
    zoomFactor?: number;
    zoomMin?: number;
    zoomMax?: number;
    wheelZoomDeltaModeLinePixels?: number;
    wheelZoomDeltaModeScreenPixels?: number;
    momentum?: boolean;
    momentumSlowdown?: number;
    showControls?: boolean;
    controlsPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    onPan?: (event: any) => void;
    onZoom?: (event: any) => void;
    onPanStart?: (event: any) => void;
    onPanEnd?: (event: any) => void;
}
/**
 * Past this many shadowed shapes (a large board's cards, a slate of sticky notes), the shadows are set aside while the
 * view moves (a pan, a wheel or pinch zoom) and come back once it rests: a CSS drop-shadow on every shape makes each
 * frame of a pan repaint them all (measured 2026-11-30 in Chromium, 400 shadowed cards: 95th-percentile frame 17ms
 * against 9ms without; a shared SVG <filter> by url was slower still, 25ms). A slate with fewer keeps them throughout.
 */
export declare const SHADOWS_REST_FROM = 40;
export declare class PanZoom {
    private _shadowsBack;
    private canvas;
    private slate;
    private options;
    private isEnabled;
    private controlsContainer;
    /**
     * Creates the pan/zoom handler. Enables panning and zooming on the canvas.
     *
     * @param slate   - The parent Slate instance
     * @param options - Pan/zoom configuration (zoom factor, min/max, controls, etc.)
     */
    constructor(slate: any, options?: PanZoomOptions);
    private init;
    private _moved;
    /**
     * The view is moving: on a slate with many shadowed shapes (SHADOWS_REST_FROM), mark the canvas as moving until it has
     * rested for 180ms; slateboxjs.css sets the shadows aside on a moving canvas (a CSS rule outranks the shapes' filter
     * attribute). A host without slateboxjs.css keeps them.
     */
    viewMoving(): void;
    private _wheelHandler;
    private _touchPan;
    private _viewOnlyMouse;
    /** Whether a finger on empty canvas pans it (so it does not start a selection rectangle). */
    pansByTouch(): boolean;
    /**
     * One finger on empty canvas pans it, as a finger scrolls any page: on a phone
     * that is how a person reaches what is below the screen. Two fingers still pinch
     * and pan (the plugin), a finger on a note still moves the note, and a mouse on
     * empty canvas still draws the selection rectangle. Hosts hear the same
     * panStart / panning / panEnd events a mouse pan sends. On a view-only slate
     * (slate.isReadOnly()) no note moves, so a finger pans wherever it starts; on
     * any slate it pans from a note that never moves (slate.fingerPansAt).
     */
    private attachTouchPan;
    /**
     * On a view-only slate the main mouse button pans too: there is no selection
     * rectangle to draw (MultiSelection) and no note to move. A click that barely
     * moves stays a click (a note's link, its selection).
     */
    private attachViewOnlyMousePan;
    /** Move the view by a pointer's move of dx, dy screen px, told as 'panning' first (a handler may stop it). */
    private panByScreen;
    private detachTouchPan;
    /**
     * Miro-style wheel behavior on the canvas:
     *  - two-finger trackpad scroll (plain wheel) → PAN
     *  - ctrl/⌘ + wheel (pinch on trackpads, or modifier + wheel) → ZOOM at
     *    the cursor
     * Works directly on the viewBox so it's consistent with the infinite
     * canvas and independent of the plugin's wheel logic.
     */
    private attachWheelHandler;
    private createZoomControls;
    private removeZoomControls;
    enable(): void;
    disable(): void;
    enablePan(): void;
    disablePan(): void;
    enableZoom(): void;
    disableZoom(): void;
    pan(point: {
        x: number;
        y: number;
    }): void;
    panBy(delta: {
        x: number;
        y: number;
    }): void;
    zoom(level: number, point?: {
        x: number;
        y: number;
    }): void;
    zoomBy(factor: number): void;
    /** Zoom in one step. */
    zoomIn(): void;
    /** Zoom out one step. */
    zoomOut(): void;
    zoomAtPoint(level: number, point: {
        x: number;
        y: number;
    }): void;
    reset(): void;
    /** Container pixel size (the infinite canvas fills its element). */
    getViewportSize(): {
        w: number;
        h: number;
    };
    resetZoom(): void;
    resetPan(): void;
    fit(): void;
    /**
     * Show a region of the world at the largest scale at which its whole width is
     * visible, up to `maxZoom` (100% unless the host allows more, as a phone does to
     * fill its width with one lane), with `padding` world units of room at each side.
     * A region shorter than the canvas is centred in it; a taller one starts at the
     * top and the rest is reached by panning.
     */
    fitWidth(region: {
        x: number;
        y: number;
        width: number;
        height: number;
    }, padding?: number, maxZoom?: number): void;
    center(): void;
    private noteBoxes;
    private centerOn;
    /** @returns Current zoom level (1 = 100%). */
    getZoom(): number;
    /** @returns Current pan position as { x, y }. */
    getPan(): {
        x: number;
        y: number;
    };
    resize(): void;
    destroy(): void;
    /** @returns Whether pan/zoom is initialized and enabled. */
    isInitialized(): boolean;
    private getAllOptions;
}
