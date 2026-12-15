/**
 * What Collab (Collab.ts) and the room's half of it (collabRoom.ts) share: the order of the room's packages, the kinds
 * of package both read, and the relay's text guard. In the canvas entry this module is in the first load with Collab,
 * while collabRoom.ts waits for a room to join.
 */
import type { SlatePackage } from "./SlatePackage";
/**
 * Where a package stands in the order its room was written in: the writer's
 * clock (never behind any package the writer had seen), then the writer, then
 * the package's key.
 */
export interface Stamp {
    t: number;
    c: number;
    k?: string;
}
export declare function compareStamps(a: Stamp, b: Stamp): number;
export declare const REPLACED = "onSlateReplaced";
/** Packages about the view or about who is present: they change nothing an undo could put back. */
export declare const VIEW_ONLY: Set<string>;
export interface RoomEntry {
    key: string;
    pkg: SlatePackage;
}
/**
 * The room's record that it has been told of a note's trade: `data.trade` (the note), `data.r`
 * (the trade's revision), `data.as` (which way it went; missing in records written before 2026-11-21). One per note, never pruned with the note's packages: a room that holds
 * it for a revision holds what happened to the note from then on, so its packages apply as usual.
 */
export declare const TRADED = "onNoteTraded";
/**
 * The package without what it says about note `id`: unchanged when it says nothing about it,
 * null when it is only about it, else a copy with that note left out of its list. A whole-slate
 * replacement and a trade record are left alone, and so is a note added under parent `id`.
 */
export declare function withoutNote(pkg: SlatePackage, id: string): SlatePackage | null;
/**
 * A WebSocket class for y-websocket that hands Yjs only binary frames. The relay
 * sends one text frame ("Unauthenticated") when it refuses a connection; y-websocket
 * reads every frame as a Yjs message, so a text frame throws "Unexpected end of
 * array" inside its message handler. Text goes to `onText` instead. Null where the
 * environment has no WebSocket (the provider's default is then used, as before).
 */
export declare function relayTextGuard(onText: (text: string) => void): any;
/** Packages that change the z-order (the note list's order). */
export declare const Z_ORDER_PACKAGES: Set<string>;
