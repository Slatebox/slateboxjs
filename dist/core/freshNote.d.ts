/**
 * freshNote.ts: a note just made for an edit, left with Escape and nothing in it, goes away and leaves no undo step.
 * A chunk of its own, fetched as such a note opens (Editor.startInline): a page that only shows slates never loads it.
 */
import type { InlineStart } from "./Editor";
import type { Node } from "./Node";
/**
 * The lines the new note was made with. When this code took more than a second to come, a line may be someone else's
 * already: none is taken for its own then, and a note with a line stays.
 */
export declare function openedFresh(node: Node, since: InlineStart): void;
/**
 * Escape on the empty note, just now: it goes, unless someone else has written in it or drawn a line to it meanwhile.
 * The note it was made from is selected again, and a keyboard user is back on it (on the canvas, when there was none).
 */
export declare function leftFresh(node: Node, since: InlineStart, returnFocus: boolean): void;
/**
 * A note was made and taken away again unused: neither is a step, so undo goes to what this person did before.
 * Steps are only forgotten when nothing else changed meanwhile. `undoRedo`: the slate's UndoRedo.
 */
export declare function forgetUnused(undoRedo: any, id: string): void;
