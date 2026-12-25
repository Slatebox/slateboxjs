/**
 * solidKeep.ts: what a whole-slate replacement from the room would lose, kept.
 *
 * An undo sends the room the whole slate (UndoRedo.restore). What its page does not know of is missing from that slate, and
 * must not go for everyone else. There are three such things:
 *
 * - Fields. A page from before 3D does not take the packages that set it. Every replacement says which fields its page knows
 *   (data.solid, a number, collabRoom.writeToRoom: 3D is 1, the bodies of a presentation 2, designs 3, a page from before
 *   3D says nothing), and a clear someone means always comes from a page that knows the field. For the others this page's own values stand, for the slate, for every note
 *   on both, and for a note that was here until it was deleted.
 * - Sizes. Such a page draws a note under 20 units at 20 (a saved run is stored for it that way).
 * - Notes. A run an agent saved is drawn by every page itself and is never in the room, so a page may lack notes of one. A
 *   replacement whose list of the notes that are gone is whole (data.removedInFull, heldEdits.nameGone) takes away only
 *   those, and what the room was told of. Without that mark nobody can tell, and the note goes from this screen.
 *
 * A replacement from an older page is then written to the room again with those values and this page's number, under the same
 * key and stamp: a page that joins later starts from it, and every page that has applied it takes only what it did not have
 * (takeKept). `kept` says so, with the ids of the notes put back, and a document that has them says so too
 * (options.collabBaseline.kept).
 *
 * A page that is only now joining has just opened the stored slate: it keeps the fields and sizes on its own screen, and
 * neither writes to the room nor has its host save. (Which notes of the stored slate stay is heldEdits.keepUnknown's to say.)
 * Fetched as the room is joined (collabRoom.joinRoom).
 */
import type { SlatePackage } from "./SlatePackage";
import { type RoomEntry, type Stamp } from "./collabShared";
/**
 * The fields each number added, 1 first: options of a note, and options of the slate. To add fields, add an entry here
 * and raise KNOWN_FIELDS in collabRoom.ts to the length of this list (a test holds the two equal).
 */
export declare const KEPT_OPTIONS: ReadonlyArray<{
    note: string[];
    slate: string[];
}>;
type Entry = RoomEntry & {
    stamp: Stamp;
};
/** A package arrived from the room, and is about to be applied: remember which notes came and went, and what they were. */
export declare function hear(collab: any, pkg: SlatePackage): void;
/**
 * Put what the replacement in `entry` would lose in it, here and, from an older page, in the room. `joining`: this page has
 * only now opened the stored slate. True when the older page may have saved the slate without it, so this page's host is to
 * save it again.
 */
export declare function keepSolid(collab: any, entry: Entry, joining: boolean): boolean;
/**
 * The room's copy of the replacement this page is built on says more than this page has: another page put back what an older
 * one lost (`kept`), after this page applied it or before it opened a document the older page saved, unless that document says
 * it has them. Or an older page's save left the real size out. Taken here, without a save. A page that keeps values of its
 * own takes only those of the notes it did not have, and puts its own beside them.
 */
export declare function takeKept(collab: any, entry: Entry, joining: boolean): Promise<void>;
export {};
