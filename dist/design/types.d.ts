/**
 * The types every part of src/design is built against (the design studio's contract). Types only: no code, no imports at
 * run time.
 *
 * A PAGE IS A NOTE. A design is notes on the slate: one note is the page, and the notes on it name it (`pageId`). They
 * keep the slate's own coordinates, so an older page, an export and a program that knows nothing of pages still read
 * every note where it is.
 *
 * WHAT IS STORED is flat on the note, one option per fact, because undo and other people's changes merge one option at a
 * time (DesignFields). A record (`page`, `look`, `imageCrop`, `textSet`, `styleRefs`) is one option and is always written
 * whole. Absent means "not said".
 *
 * WHAT IS SENT is two plan keys, `page` and `design` (PageChange, DesignChange): a field left out stays as it is, null
 * takes it off, and null in place of the whole takes them all off. A read gives only the fields that are set, or null.
 *
 * LENGTHS. A px page has 1 slate unit to the pixel; an in or mm page has 96 units to the inch. A page note's width and
 * height always come from `page`. `bleed` and `margin` are in the page's own unit.
 */
export type PageUnit = "px" | "in" | "mm";
/** note.options.page: what makes a note a page. */
export interface PageSize {
    v: 1;
    unit: PageUnit;
    /** The finished size, in `unit`. */
    w: number;
    h: number;
    /** The sharpness its pictures are checked against when it is printed. Absent: 300 for in and mm; a px page is not printed. */
    dpi?: number;
    /** How far the picture runs past the finished edge on every side, to be trimmed. */
    bleed?: number;
    /** The quiet edge kept inside the page on every side. */
    margin?: number;
    /** The id of a set of safe lines (size.ts SAFE_LINES): what the place it is posted in covers. */
    safe?: string;
}
/** note.options.set: what makes a note a set, the card that holds pages together. Its name is its text. */
export interface PageSet {
    v: 1;
    /** What the set is for, in a person's words. */
    purpose?: string;
}
export type ColorToken = "paper" | "ink" | "accent" | "accent2" | "soft";
export type FontToken = "headFont" | "textFont";
/** Colors are #rrggbb. Fonts are names from the contract's list. `corner` is a radius in slate units. */
export interface LookTokens extends Partial<Record<ColorToken | FontToken, string>> {
    corner?: number;
}
/** note.options.look, on a set note: the colors and fonts its pages wear. */
export interface Look {
    v: 1;
    name: string;
    tokens: LookTokens;
}
/** A part that is meant to be filled. */
export type SlotKind = "words" | "picture" | "logo";
/**
 * note.options.imageCrop: which part of the picture the note shows, in fractions of the picture (0,0 its top left, 1,1
 * its bottom right), as the picture is stored: before it is turned or flipped. That part is stretched over the note's box,
 * so whoever writes it keeps w and h in the box's proportions.
 */
export interface ImageCrop {
    x: number;
    y: number;
    w: number;
    h: number;
    /** Degrees clockwise about the middle of the part shown. */
    rotate?: number;
    flipX?: boolean;
    flipY?: boolean;
}
/** grow: the note grows with its words (as every note does today). shrink: the words get smaller to fit. fill: they grow or shrink to fill the box. fixed: neither moves. */
export type TextFit = "grow" | "shrink" | "fill" | "fixed";
/**
 * note.options.textSet: the words as they were last laid out, so they break in the same places everywhere. Written by the
 * editor or the server in the same step as the edit, never by a plan and never on opening a slate. While `k` equals
 * wordsKey(options) (wordsKey.ts) it is drawn as it is and nothing is measured; otherwise it is out of date and ignored.
 */
export interface TextSet {
    k: string;
    /** The size the words are drawn at. A paragraph with a size of its own (textLines) is drawn larger or smaller with it, in proportion to fontSize. */
    size: number;
    /**
     * The words as stored (before textTransform), a string per drawn line. A line ends with "\n" where the words
     * themselves break, so the lines of each paragraph (options.textLines) can be told apart; a wrapped one does not.
     */
    lines: string[];
}
/** note.options.styleRefs: which of the look's tokens the note wears. The plain value is always stored beside it. */
export interface StyleRefs {
    fill?: ColorToken;
    text?: ColorToken;
    border?: ColorToken;
    font?: FontToken;
}
/** Everything this part of the engine stores on a note. fields.ts checks each one; a test holds the two lists equal. */
export interface DesignFields {
    /** On a page note. */
    page?: PageSize;
    pageName?: string;
    /** Its place among the pages of its set. Any number: a page dropped between two others takes the middle. */
    pageIndex?: number;
    /** The id of its set note. */
    pageSet?: string;
    /** On a set note. */
    set?: PageSet;
    look?: Look;
    /** On any note: the id of the page it is on. One that names no page is an ordinary note. */
    pageId?: string;
    /** What a person calls this part: "Headline", "Vase". */
    partName?: string;
    slot?: SlotKind;
    imageCrop?: ImageCrop;
    textFit?: TextFit;
    textSet?: TextSet;
    styleRefs?: StyleRefs;
}
type Change<T> = {
    [K in keyof T]?: T[K] | null;
};
/** Plan key `page`. */
export type PageChange = Change<Omit<PageSize, "v">> & {
    name?: string | null;
    index?: number | null;
    /** On a page: the id of its set note. {purpose?}: this note is itself a set. A read gives whichever the note has. */
    set?: string | Omit<PageSet, "v"> | null;
    /** Written whole. */
    look?: Omit<Look, "v"> | null;
};
/** Plan key `design`. */
export interface DesignChange {
    /** pageId. */
    page?: string | null;
    /** partName. */
    part?: string | null;
    slot?: SlotKind | null;
    /** imageCrop, written whole. */
    crop?: ImageCrop | null;
    /** textFit. */
    fit?: TextFit | null;
    /** styleRefs, written whole. A token named here gives the note its value too, unless the same change gives one. */
    wears?: StyleRefs | null;
}
/** What a check can find. A new kind is added at the end; a reader shows `message` for one it does not know. */
export type DesignIssueCode = 
/** Words with another part over them, or two parts' words on each other. Parts of one group (groupId) overlap on purpose. */
"overlap"
/** Words that do not fit their box at the smallest size they may have. */
 | "words_too_long"
/** Words too close in color to what is behind them. */
 | "contrast"
/** Words or a logo past the page's margin or its safe lines. */
 | "past_safe"
/** A part that is still waiting to be filled: a words slot with no words, a picture or logo slot with no picture. */
 | "empty_slot"
/** A picture with too few pixels for the size it is shown or printed at. */
 | "not_sharp"
/** Words or a logo that the page's edge cuts. */
 | "cut_off";
export interface DesignIssue {
    code: DesignIssueCode;
    /** stop: do not hand it to a printer like this. warn: worth a look. Neither blocks an ordinary download. */
    level: "stop" | "warn";
    noteIds: string[];
    /** One plain sentence that names the part and what is wrong. */
    message: string;
    /** What to do about it. `operations`, when there are any, do it: they are ordinary plan operations. */
    fix?: {
        label: string;
        operations: import("../operations/contract").SlateOperation[];
    };
    /** The one number behind the sentence, for a reader that wants it: a ratio, dpi or slate units. */
    measured?: {
        value: number;
        least: number;
        unit: "ratio" | "dpi" | "units";
    };
}
/** The shape every check answers in, so one panel shows them all. */
export interface DesignCheck {
    /** No issue is a stop. */
    ok: boolean;
    pageId: string;
    /** The finished size, and the size in slate units. */
    size: {
        w: number;
        h: number;
        unit: PageUnit;
        width: number;
        height: number;
    };
    issues: DesignIssue[];
    /**
     * What could not be looked at, and why: never silence. words: there was nothing to measure them with. contrast: they
     * lie on a picture or a drawing whose colors are not known here. picture: its size in pixels is not stored.
     */
    unchecked: Array<{
        noteId: string;
        what: "words" | "contrast" | "picture";
        why: string;
    }>;
}
/** How wide a line of words is in slate units, in this note's own font, weight and spacing, at this size. */
export type MeasureWords = (line: string, options: Record<string, any>, size: number) => number;
export interface CheckOptions {
    /** Measures words whose stored layout is out of date. Absent, they are listed in `unchecked`. */
    measure?: MeasureWords;
    /** The smallest size words may shrink to, in slate units. Default: 28 on a 1080-wide px page and in proportion on others; 8 points on an in or mm page. */
    smallestWords?: number;
}
export {};
