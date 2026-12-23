/**
 * heldEdits.ts: what a person changes while their page does not have the room yet, or may only read it.
 *
 * A slate can be edited as soon as it is drawn. The room is there a moment later, on a slow connection much later, and it
 * often holds a whole slate (someone's undo, or access given back) that the page is drawn from again. Collab.send keeps
 * those changes (heldForRoom), and here they go back on top of what the room brings, and into the room, once.
 *
 * The other side of the same: a note whose page closed before it had the room is in the store, and the room never heard of
 * it. Whoever opens the slate next must not lose it to a whole slate in the room that was written without it (nameGone,
 * keepUnknown).
 *
 * These are methods of a page's Collab, put on it as the room is joined (collabRoom.joinRoom).
 */
import type { SlatePackage } from "./SlatePackage";
import { type RoomEntry } from "./collabShared";
export declare const heldMethods: {
    /**
     * The role in hand has settled after a renewal. Turned write: the packages held while it was read go to the
     * room in the order they were made, each under the key it was given when held, and a key the room already
     * has is not written again (a second settle, or a flush racing a reconnect, writes nothing twice). The
     * host's save already has them, and a note the room adds that a screen already has is not drawn twice.
     * `dropIfRead`: the answer to a join (accessChanged) came back without write, so what was held is let go.
     * A renewal before the room's first answer writes nothing: what the room holds is not known, nor judged, yet (layHeld).
     */
    settleHeld(this: any, dropIfRead?: boolean): void;
    /** What came with the room's first answer is drawn, with what was held on top: the room is told of that now. */
    roomIsHere(this: any): void;
    /** Nothing waits for the room any more. */
    letGoOfHeld(this: any): void;
    /**
     * What is held, less what later held changes made of no use: the earlier of two values of the same thing, whatever was
     * done to a note deleted since, and all of it once an undo or redo before the room was there put back the whole slate
     * (that one stays between this page and its host, as the page was before it had the room). So a page that waits long for
     * its room holds about as much as it changed, not every step on the way.
     *
     * What this person had seen is kept of them all (`had`): of each note whose words they changed, or which they deleted, every
     * words it had in their history, and their own; and a deleted note as it was.
     */
    foldHeld(this: any): RoomEntry[];
    /**
     * The room's changes have just been drawn over what this person changed before the page had the room: theirs goes back on
     * top, for this page, its host and (settleHeld) everyone else. But not over a teammate:
     *
     * - a note someone deleted stays deleted;
     * - words someone else put on a note stay, also where this person deleted that note, unless this person had seen them. Told
     *   by the words, never by comparing two machines' clocks: they are what the note once said in this person's history
     *   (foldHeld), or the host knows this person had them before (events.onWordsSeen: after work offline the store is ahead of
     *   the room, whose words are then the old ones). With nothing to tell by, the room's words stay.
     *
     * Nothing is handed to the host again for what it already has, and no words of the room's are: a store that is ahead of the
     * room keeps its own until the next save, as for any page. It is told once when a teammate's deletion won.
     */
    layHeld(this: any, rebuilt: boolean, joining: boolean): Promise<void>;
    /**
     * A whole slate about to go to the room, with the notes that are gone in `removed`: those the host says it takes away, every
     * note this page had in its history, this person took away before (onTakenAway) or the room says was deleted, and those the
     * whole slate before it named, that this one does not hold. It takes the place of the room's deletions, so nothing else would
     * tell a note someone took away from one its writer never had.
     *
     * `removedInFull` says the list is whole. It is not when the one before was not (an older page wrote it, or a host that names
     * one step only), it would be too long, an earlier version was put back and the host does not say what that takes away, or this
     * page has not heard the room yet. Whoever reads that does not guess (keepUnknown), and neither do the ones after it.
     */
    nameGone(this: any, data: any): any;
    /**
     * The slate has just been drawn from a whole slate in the room, as this page joins it. A note the server handed over a moment
     * ago, which that whole slate neither holds nor names as gone, and nobody deleted since, is one its writer never had: its page
     * closed before it had the room. It goes back with its lines, here and (settleHeld) to everyone else, under a name of its
     * own, so two pages that do this at once put it there once.
     *
     * Only as the host says what the server handed over (events.onStoredNotes): a copy kept on a device may be days old, and hold
     * what was deleted since. Without that, or without a whole list, it is as it was: the note goes.
     * So it does for who may only read: held until they may write, it could come back long after someone deleted it.
     */
    keepUnknown(this: any, before: any, data: any): void;
    /** Draw these on this page. The host is not told of them as someone else's: they are its person's own, or it has them. */
    drawHere(this: any, packages: SlatePackage[]): Promise<void>;
};
