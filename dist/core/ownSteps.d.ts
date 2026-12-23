/**
 * ownSteps.ts: what a whole-slate replacement changed itself, out of all the slate it holds.
 *
 * An undo, a redo or a style sends the room its page's whole slate, and the replacement names what that step changed
 * (`did`, SlateChanges; the values are in its snapshot). Two readers go by it:
 *
 * - The host, for whom the step is its person's own change to just those notes.
 * - A page whose slate is built on a version someone put back. A replacement from a page that was open before that never takes
 *   the version's place (collabRoom.beforeRestore), but what the step changed is that person's own change since, as their
 *   typing is, and their host stores it. So just that is drawn, and everyone who has the version sees what is stored.
 *
 * These are methods of a page's Collab, put on it as the room is joined (collabRoom.joinRoom).
 */
import type { SlateJSON } from "./Serialization";
import type { SlateDelta } from "./SlateDelta";
import type { SlatePackage } from "./SlatePackage";
/** What changed, by name. */
export interface SlateChanges {
    /** Notes that came, or came back. */
    added: string[];
    removed: string[];
    /** Options of a note, and its lines (SlateDelta.linkKey). */
    changed: {
        id: string;
        keys: string[];
        lines: string[];
    }[];
    /** Options of the slate. */
    options: string[];
    /** The notes stand in another order. */
    order?: 1;
}
type Fields = Record<string, any>;
/** The names of what `delta` (SlateDelta.diffSlates of the two; null when that says nothing) changes. */
export declare function nameChanges(delta: SlateDelta | null, before: SlateJSON, after: SlateJSON): SlateChanges;
/** `slate` with just what the replacement `data` changed, as its snapshot has it. */
export declare function withStep(slate: SlateJSON, data: Fields): SlateJSON;
export declare const stepMethods: {
    setupCursorTracking(this: any): void;
    renderCursor(this: any, user: import("./Collab").CollabUser): void;
    nameChanges: typeof nameChanges;
    /**
     * Whether of this package, which the slate is never rebuilt from (beforeRestore), what its step changed is drawn: made since
     * the version was put back, as any other change's stamp tells. Not by a page that joins with a document that has it
     * already, as its marker says: an agent may have changed the same since, which the room does not know.
     */
    onlyItsStep(this: any, key: string, pkg: any, joining: boolean): boolean;
    /** Draw it. */
    drawStep(this: any, { data }: SlatePackage): Promise<void>;
    /** The room is about to be lost: what this page changes until it is back is told from the slate as it is now (see awayStep). */
    keepAway(this: any): void;
    /**
     * A replacement made away from the room takes the place of all this page wrote before it, which nobody has had yet: it says
     * all that changed here since the room was lost, not only its own step.
     */
    awayStep(this: any): {
        did: SlateChanges;
    } | false;
    /**
     * How far the room goes, in its own stamps: the latest of what this page has had from it and sent to it. The host says
     * it in every save, so that it knows, when it puts an earlier version back, what the room held before. Undefined until
     * this page has the room.
     */
    roomTime(this: any): number | undefined;
};
export {};
