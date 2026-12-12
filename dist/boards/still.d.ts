import type { Workshop, WorkshopNoteStyle, AttachedWorkshop } from '../workshops/model';
type Box = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type Point = {
    x: number;
    y: number;
};
/** The boards drawn by a kit of their own (slateboxjs/boards); a nested board's kit is a chunk of its own too. */
export declare const KIT_KINDS: string[];
export declare const workshopNoteStyle: {
    fontFamily: string;
    fontSize: number;
    laneFontSize: number;
    captionFontSize: number;
    textColor: string;
    borderColor: string;
    borderWidth: number;
    cornerRadius: number;
};
/**
 * How many lanes sit side by side on a canvas this wide. One to a row on a phone, so card text stays at its full size;
 * on a wider canvas as many as fit at 70% or more. A map keeps its stations where its author put them.
 */
export declare function lanesPerRow(width: number, workshop: any): number | undefined;
/**
 * Where a slate's first board sits when the slate has not recorded a place for it: to the right of the slate's own
 * notes, level with their top, or near the corner of an empty slate. The same rule attachWorkshop applies on the canvas.
 */
export declare function workshopOrigin(options: any, nodes: any[] | undefined): Point;
type ModelModule = typeof import('../workshops/model');
type ModelParts = Pick<ModelModule, 'attachWorkshop' | 'rulebookLoaded' | 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>> & {
    boardChromeStyles?: string;
};
type KitsModule = {
    kitFor(kind: string): unknown;
    boardLayoutFor(width: number): any;
};
/** What the renderer is given by its host: a loader for each part of the engine it draws with. */
export interface StillModules {
    /** slateboxjs/workshops/model */
    model: () => Promise<ModelParts>;
    /** slateboxjs/boards (the business boards' kits) */
    boards: () => Promise<KitsModule>;
    /** slateboxjs/boards/nest (the nested boards' kit; registers itself with the kits) */
    nest: () => Promise<unknown>;
    /** slateboxjs/boards/grid (the grid sheet's kit; registers itself with the kits). Needed only to draw a grid sheet. */
    grid?: () => Promise<unknown>;
    /** slateboxjs/boards/axis (a timeline's, estimate's or spectrum's kit; registers itself with the kits). Needed only to draw an axis board. */
    axis?: () => Promise<unknown>;
    /** slateboxjs/workshops/behaviour (the rulebook; registers itself with the model) */
    behaviour: () => Promise<unknown>;
    /** slateboxjs (or slateboxjs/canvas): the canvas class renderStill draws on */
    Slate?: () => Promise<any>;
    /** The host's type for lanes and captions (a page without Manrope passes its own family, e.g. 'Arial, sans-serif'). */
    noteStyle?: Partial<typeof workshopNoteStyle>;
}
/**
 * What a card looks like on this slate: the slate's own first note with words on it, so a card and a note side by side
 * are the same kind of thing. A slate with no notes yet draws its cards in the card look (DEFAULT_CARD_LOOK: the sticky
 * paper, a deeper edge, rounded corners, a soft shadow), unless `plainCards` (a board made before the card look) says to
 * draw them as the plain engine note it drew then. A note's shadow (its shape effect) is the cards' too. Accepts stored
 * notes (xPos, foregroundColor, vectorPath, filters) and live ones (x, fontColor, shape, filters).
 */
export declare function workshopCardLook(nodes: any[] | undefined, model: Pick<ModelModule, 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>>, base?: typeof workshopNoteStyle, { plainCards }?: {
    plainCards?: boolean;
}): any;
/**
 * The style a board is drawn in on a slate holding `nodes`: the lanes in the lane style, the cards as the slate's own
 * notes. `plainCards`: the board was made before the card look, and its cards are drawn as they were.
 */
export declare function workshopStyle(nodes: any[] | undefined, model: Pick<ModelModule, 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>>, base?: typeof workshopNoteStyle, { plainCards }?: {
    plainCards?: boolean;
}): WorkshopNoteStyle;
export interface StillBoard {
    id: string;
    workshop: Workshop;
    origin: Point | null;
}
/**
 * Every board a saved slate holds, first board first. The first board (creative) sits at options.workshopOrigin, or
 * beside the slate's notes when none is stored; each further board (boards.<id>, b2, b3, … in the order they were
 * added) at its own origin, null when not recorded.
 */
export declare function slateBoards(slate: any): StillBoard[];
/** Whether a saved slate holds a board (its first in creative, any further in boards). */
export declare const holdsBoards: (slate: any) => boolean;
/** A slate holding one board and nothing else: how a smart component (a library item's board) is drawn as a still. */
export declare function componentSlate(workshop: Workshop, name?: string): any;
/**
 * The box a slate's notes fill, in world units (stored notes: xPos, yPos, width, height). A note with no size, or one
 * drawn fully see-through (opacity 0), shows nothing, so it is left out: it cannot stretch the frame to an empty corner.
 */
export declare function notesBox(nodes: any[] | undefined): Box | null;
/**
 * The world box of everything drawn on the canvas in `host` (its first svg's user space), or null where the browser
 * cannot measure (no layout, or a DOM without SVG geometry, as in unit tests).
 */
export declare function drawnBox(host: Element): Box | null;
/** The viewbox that shows `frame` whole and centred in a host `w` by `h` pixels, with `pad` world units around it. */
export declare function fitViewbox(frame: Box, w: number, h: number, pad?: number): Box;
export interface BoardKit {
    kit?: unknown;
    layoutFor: (width: number) => any;
}
export interface DrawBoardOptions {
    /** 'still' (read-only, a card's picture) or 'draft' (dashed, see-through, view-only, scope pv). */
    how?: 'still' | 'draft';
    origin?: Point;
    scope?: string;
    /** The screen width the board is laid out for. */
    width?: number;
    style?: WorkshopNoteStyle;
}
export interface StillOptions {
    /** The world box to show; by default everything the slate holds (its notes and each board with its chrome). */
    frame?: Box;
    /** The screen width the boards are laid out for (1440: as a desktop canvas shows them). */
    width?: number;
    /** The slate's boards were made before the card look: their cards are drawn as they were (WorkshopNoteStyle.plainCards). */
    plainCards?: boolean;
    /**
     * Draw the slate in slices of this many notes, giving the page back between slices (and between boards, and before
     * the picture is measured), so a page that draws many cards never holds the main thread for one long task. 0 or
     * unset: the whole slate in one go, as before. The app's slate cards pass about 24.
     */
    slice?: number;
    /** How a slice gives the page back (yieldToPage by default: scheduler.yield where the browser has it, else a task). */
    yieldTo?: () => Promise<unknown>;
}
/** Give the page back for a moment: scheduler.yield() where the browser has it (the rest of the work keeps its place), else a new task. */
export declare function yieldToPage(): Promise<unknown>;
/**
 * A saved slate cut into slices of `size` notes to load one after another (loadJSON, the first replacing, the rest
 * merged in). Every note is made before any line: the first slices carry the notes without their lines, the last ones
 * the same notes again with their lines (a merge only re-places a note that is already there), so a line between two
 * slices always finds both ends. Only the first slice carries the slate's options. One slice when the slate is small.
 */
export declare function stillSlices(slateJson: any, size: number): any[];
export interface Still {
    /** The read-only canvas. */
    slate: any;
    /** The boards drawn on it. */
    boards: AttachedWorkshop[];
    /** The world box shown. */
    frame: Box;
    /** Fit the frame to the host again (a resize). */
    fit(): void;
    /** Take the picture away: the boards, the observer and the canvas. */
    destroy(): void;
}
export interface StillRenderer {
    loadBoardKit(workshop: any): Promise<BoardKit>;
    drawBoard(engine: any, workshop: Workshop, options?: DrawBoardOptions): Promise<AttachedWorkshop>;
    drawSlateBoards(engine: any, slate: any, options?: {
        width?: number;
        plainCards?: boolean;
        yieldTo?: () => Promise<unknown>;
    }): Promise<AttachedWorkshop[]>;
    renderStill(host: HTMLElement, slateJson: any, options?: StillOptions): Promise<Still>;
}
/** The one renderer, drawing with the engine modules its host loads (StillModules). */
export declare function createStillRenderer(modules: StillModules): StillRenderer;
export {};
