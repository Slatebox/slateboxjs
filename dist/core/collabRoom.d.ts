import type { CollabUser, RefreshWebsocketParams, RelayRefreshReason } from "./Collab";
import type { SlatePackage } from "./SlatePackage";
import { type RoomEntry, type Stamp } from "./collabShared";
/** Put the room's methods on the class, as its own methods are (not enumerable). Once is enough. */
export declare function installRoom(target: {
    prototype: object;
}, methods: Record<string, unknown>): void;
export type RoomMethods = typeof roomMethods;
export declare const byStamp: (a: RoomEntry, b: RoomEntry) => number;
/** Which fields this engine knows, by number: every replacement it sends says so (solidKeep.ts KEPT_OPTIONS). */
export declare const KNOWN_FIELDS = 2;
export declare const roomMethods: {
    /** The room itself (init's second half, once the room's code is here): yjs, the host's details, the provider and presence. */
    joinRoom(this: any): Promise<void>;
    /**
     * The relay answered with words instead of a Yjs message. It does so only when it
     * refuses the connection ("Unauthenticated": the room's sign-in was missing, wrong
     * or too old), and it then never syncs this socket. Say so once, stop this provider
     * from waiting on (or reconnecting to) a socket that will never sync, and report
     * the status, instead of the collaboration library throwing "Unexpected end of
     * array" for every such frame.
     */
    relayRefused(this: any, text: string): void;
    giveUpOnRelay(this: any, text: string): void;
    /** Write one package to the room under this key (send(), or held packages once the role turns write). */
    writeToRoom(this: any, pkg: SlatePackage, key: string): void;
    /**
     * Packages arrived from the room: one edit from a person on the slate, or the
     * whole room when this client joins.
     *
     * They are applied in the order they were written, one after the other, each
     * waiting until the notes before it are drawn. Yjs hands them over grouped by
     * the client that wrote them, not by time, and a note is built a moment after
     * it is added: applied as they came, in one go, a rename reached a note that
     * was not drawn yet and was lost, and a replacement written by one client
     * could land on top of later work by another.
     */
    applyRemoteChanges(this: any, keys: Iterable<string>, joining?: boolean): void;
    /**
     * Whether this package is from before the version put back that this slate is built on, so it is not drawn over it. People's
     * clocks differ, so a stamp is not held against the time of the restore where the room's own order can tell instead:
     *
     * - A whole-slate replacement says which version put back its slate is built on. One built on an earlier one, or on none,
     *   would take the restored slate away, whenever it was sent: a page may have been open since before. (One from an engine
     *   that does not say so goes by its stamp.) What such a page's step changed itself is still drawn (ownSteps.ts).
     * - Any other change is from before when its stamp is within what the room held then (`seen`): every page that had the
     *   room writes later ones from then on, whatever its clock. One written `away` from the room may be from either side: it is
     *   taken when it arrives, as the host's store takes that page's save, and not when joining, when the store has it.
     * - Where the host does not know how far the room went, only what the room holds as this page joins goes by the time of the
     *   restore. What arrives after that is new: the document this page opened is later than the restore.
     */
    beforeRestore(this: any, { type, data, timestamp, away }: any, joining: boolean): boolean;
    /**
     * Whether the package is drawn on the slate as it stands. A record that the room was told of a trade changes nothing on the
     * canvas, and a whole slate is what the slate is built from, not on top of it.
     */
    goesOnTop(this: any, key: string, pkg: SlatePackage, joining: boolean): boolean;
    latestLabels(this: any, labelIds: Set<string>): Map<string, string>;
    /** Apply packages in the order they were written (see applyInOrder). */
    applySorted(this: any, entries: RoomEntry[]): Promise<void> | void;
    /**
     * Apply packages in the given order. Returns nothing when all of them could be
     * applied at once, or a promise when one had to wait for notes to be drawn or
     * for a document load to finish.
     */
    applyInOrder(this: any, entries: RoomEntry[], latestLabel: Map<string, string>, from?: number, waitedAt?: number): Promise<void> | void;
    /**
     * Rebuild the slate from a whole-slate replacement in the room, then apply
     * everything else the room holds, in the order it was written. Those packages
     * were written by people who had not seen the replacement yet, or after it, so
     * they belong on top of it: this client may have applied some of them before,
     * and the replacement has just removed what they did.
     */
    rebuildFrom(this: any, replacement: RoomEntry & {
        stamp: Stamp;
    }, joining?: boolean): Promise<void>;
    /** The room has been synced with (or lost). */
    roomSynced(this: any, synced: boolean): void;
    /**
     * An add or remove of a line from the room that is older than the latest one this
     * screen has made or applied for that line: someone else's move of the line's end
     * that lost to a later one. True means skip it; otherwise it becomes the latest.
     */
    staleLineChange(this: any, key: string, pkg: SlatePackage): boolean;
    /** The latest whole-slate replacement the room holds, of those this slate may take (see beforeRestore). */
    newestReplacement(this: any): (RoomEntry & {
        stamp: Stamp;
    }) | null;
    /** Where a replacement stands to the one this slate is built on: later (over 0), the same (0) or earlier. */
    toBaseline(this: any, stamp: Stamp): number;
    /** Take replacements that lost to a later one out of the room. */
    dropOlderReplacements(this: any, keep: {
        key: string;
    } | null): void;
    /** Several writes to the room as one step for everyone else. */
    inOneStep(this: any, write: () => void): void;
    /** Take the packages out of the room that `which` picks, in one step. (An empty entry has no type: a whole slate takes it along.) */
    dropFromRoom(this: any, which: (pkg: any, key: string) => unknown): void;
    storeNodeOrder(this: any, entry: SlatePackage): void;
    storeNodeText(this: any, key: string, entry: SlatePackage): void;
    /**
     * Remove a node's accumulated packages (onNodeAdded + onNodeXXXChanged) from
     * the shared collab doc so a reload/sync replay can't recreate a deleted node.
     * Keeps onNodeDeleted tombstones (harmless no-ops on replay). Node packages
     * carry data.id; move/batch packages use array data and are left alone.
     */
    pruneNodePackages(this: any, nodeId: string): void;
    /** Remove the mutation replay log before installing a full-state baseline. */
    pruneBeforeSlateReplacement(this: any): void;
    /**
     * Remove earlier onLinePropertiesChanged packages that target the SAME
     * property on the SAME association, so a reload/sync replay applies only the
     * latest value. Matches on (node id, associationId, prop). Guards the "the
     * Absolute/Relative (and Bezier/Orthogonal) toggle reverts after reload" bug:
     * the doc kept both the old and new value and replay order — not recency —
     * decided the winner.
     */
    pruneSupersededLineProperty(this: any, data: any): void;
    /** Remove every rendered remote cursor (drops/reconnects, disconnect). */
    clearRemoteCursors(this: any): void;
    /**
     * Render (or update) remote collaborators' cursors and remove cursors for
     * clients that have left. Called on every awareness change.
     */
    renderRemoteCursors(this: any, users: CollabUser[]): void;
    refreshFn(this: any): RefreshWebsocketParams | null;
    /** Take these credentials as the ones in hand. True when the role changed. */
    useCredentials(this: any, wsParams: Record<string, any> | null | undefined): boolean;
    /** Milliseconds until the token in hand runs out (Infinity when it does not). */
    msLeft(this: any): number;
    /**
     * Ask for a new token a little before this one runs out, so any reconnect has a good one.
     * The relay closes a socket (4401) when the token it opened with runs out; the reconnect
     * then carries the token renewed here.
     */
    scheduleRenewal(this: any, delayMs?: number): void;
    /** Ask the host for new credentials. Null when it gave none (no access); throws on failure. */
    askHost(this: any, reason: RelayRefreshReason): Promise<Record<string, any> | null>;
    /** The timer's renewal (or accessChanged): new params for the next reconnect, the socket left as it is unless the role changed. */
    renewInPlace(this: any, reason?: RelayRefreshReason): Promise<void>;
    /** The socket closed: renew first when the relay refused it or the token is about to run out. */
    connectionClosed(this: any, event: any): void;
    /** Close and open the provider's socket again with the params in hand. */
    reconnect(this: any, provider: any): void;
    /**
     * Stop the provider's own retry (it would send the same refused token), ask the host for
     * a new token, and connect with it.
     */
    renewAndReconnect(this: any, reason: RelayRefreshReason): void;
};
