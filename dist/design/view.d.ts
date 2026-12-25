import { type Rules } from "./rules";
export declare class SlatePages {
    private slate;
    private changed;
    private cuts;
    private picked;
    private raised;
    /** What a person is dragging: the note under the pointer, and those in tow. */
    private hand;
    private zoom;
    private view;
    private editing;
    constructor(slate: any);
    /**
     * What a slate does another way once it has a page. It is put on the slate here, where only a slate with a page has it,
     * and not written into the slate's own methods, which every page on the web that shows a slate loads.
     */
    private changeWays;
    private get notes();
    /** The page a note is on. */
    private on;
    /** A note moved, changed, came or went: it and the notes on it are drawn again once the change is done, before the next frame. */
    moved(node: any): void;
    flush(): void;
    private edits;
    private viewed;
    /** Clip a note where its page's edge cuts it; picked, its hidden part shows faintly instead. */
    private cut;
    private uncut;
    /**
     * For an export: call it before the canvas is copied, and what it returns with the copy, once the notes it leaves out
     * are gone. Notes are cut as anyone else sees them, also the ones picked here; one whose page is not in the picture is
     * whole. It gives the ids of the ones that are cut.
     */
    picture(): (copy: Element) => Set<string>;
    /** These notes and the ones on the pages among them (not a note a host governs), in the order they are stacked in. */
    withParts(nodes: any[]): any[];
    /** Notes are about to be given new places, pages among them: call what this returns once they have them, for the places of the notes that go along. */
    private follow;
    private along;
    /** A drag begins to move: the notes on a dragged page are in tow, locked ones too. */
    private take;
    /**
     * A note to take in tow, from where it is, or from where a glide is taking it (someone else has just moved it). `moved`:
     * its start is settled here, so the drag does not read it again from a note the glide had not brought there yet (Node.dragFrom).
     */
    private tow;
    private get towed();
    /** While a page is dragged, a note someone else puts on it comes along from there, and one they take off it stays where they put it. */
    private gather;
    /** Someone else moved notes. One that is in tow with its page here goes on from the place they gave it: it is not pulled out of the drag. */
    private takes;
    private send;
    /** Notes were put down (the ones just dragged): each joins the page it lies on, on top of what is there, or leaves the one it is off. */
    dropped(nodes?: any[]): void;
    /** The pages made just now: a note copied with its page stays on the copy, wherever it hangs. */
    private made;
    /** A note is about to be made: it is on the page it is made on. A copy keeps the page it came with; one that is loaded, whatever it says. */
    private place;
    /** A page was resized by hand: its size is that, in whole pixels or the like, and its note is exactly as large. */
    private resized;
    private lined;
    /** The alignment guides (core/alignGuides.ts, once it is here), with what pages add. */
    guides(from: any): any;
}
/** What lays out words and pictures (content.ts), once it is here. */
declare let content: () => {
    redraw(node: any, changed?: boolean): void;
} | undefined;
/** A note that is a page or on one was drawn, or became one. */
export declare function meet(node: any, part: Rules, contentNow: typeof content): void;
export {};
