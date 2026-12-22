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
  /** The replacement has what an older page's lacked, and so has a slate built on it (solidKeep.ts). */
  kept?: 1;
}

/**
 * How the key (`k`) of the marker starts that a host stores with an earlier version it put back: `restored_<t>`. One that
 * says no more than that names its restore by its time.
 */
export const RESTORED = "restored_";

/**
 * An earlier version a host put back (options.collabBaseline of the document it stored then). What the room held before
 * it is not drawn over it, whatever people's clocks say (collabRoom.beforeRestore).
 */
export interface Restored {
  /** Which one: a later one is higher. The host's clock, and later than the last whole-slate replacement it knew of. */
  all: number;
  /** How far the room went then, in its own stamps, as the pages' saves last said (Collab.roomTime). Absent: not known. */
  seen?: number;
}

export function compareStamps(a: Stamp, b: Stamp): number {
  if (a.t !== b.t) return a.t - b.t;
  if (a.c !== b.c) return a.c - b.c;
  const ak = a.k ?? "";
  const bk = b.k ?? "";
  return ak < bk ? -1 : ak > bk ? 1 : 0;
}

export const REPLACED = "onSlateReplaced";

/** Packages about the view or about who is present: they change nothing an undo could put back. */
export const VIEW_ONLY = new Set<string>([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onMouseMoved",
]);

export interface RoomEntry {
  key: string;
  pkg: SlatePackage;
}

/**
 * The room's record that it has been told of a note's trade: `data.trade` (the note), `data.r`
 * (the trade's revision), `data.as` (which way it went; missing in records written before 2026-11-21). One per note, never pruned with the note's packages: a room that holds
 * it for a revision holds what happened to the note from then on, so its packages apply as usual.
 */
export const TRADED = "onNoteTraded";

/**
 * The package without what it says about note `id`: unchanged when it says nothing about it,
 * null when it is only about it, else a copy with that note left out of its list. A whole-slate
 * replacement and a trade record are left alone, and so is a note added under parent `id`.
 */
export function withoutNote(pkg: SlatePackage, id: string): SlatePackage | null {
  if (!pkg || pkg.type === REPLACED || pkg.type === TRADED) return pkg;
  const data: any = pkg.data;
  if (!data || typeof data !== "object") return pkg;
  if (Array.isArray(data)) {
    const rest = data.filter((item: any) => item?.id !== id);
    if (rest.length === data.length) return pkg;
    return rest.length ? { ...pkg, data: rest as any } : null;
  }
  // A connected note added under a parent names the parent as data.id: that note is not this one.
  const parented = pkg.type === "onNodeAdded" && data.options && !data.nodeOptions;
  if (data.id === id && !parented) return null;
  let next: any = data;
  for (const field of ["nodeOptions", "nodes"]) {
    const list = next[field];
    if (Array.isArray(list)) {
      const rest = list.filter((item: any) => item?.id !== id);
      if (rest.length !== list.length) next = { ...next, [field]: rest };
    } else if (list && typeof list === "object" && list.id === id) {
      next = { ...next, [field]: [] };
    }
  }
  if (next === data) return pkg;
  const empty = ["nodeOptions", "nodes"].every((field) => !Array.isArray(next[field]) || next[field].length === 0);
  return empty && !parented ? null : { ...pkg, data: next };
}

/**
 * A WebSocket class for y-websocket that hands Yjs only binary frames. The relay
 * sends one text frame ("Unauthenticated") when it refuses a connection; y-websocket
 * reads every frame as a Yjs message, so a text frame throws "Unexpected end of
 * array" inside its message handler. Text goes to `onText` instead. Null where the
 * environment has no WebSocket (the provider's default is then used, as before).
 */
export function relayTextGuard(onText: (text: string) => void): any {
  const Base: any = (globalThis as any).WebSocket;
  if (typeof Base !== "function") return null;
  return class RelaySocket extends Base {
    set onmessage(handler: ((event: MessageEvent) => void) | null) {
      super.onmessage = handler
        ? (event: MessageEvent) => {
            if (typeof event.data === "string") return onText(event.data);
            return handler.call(this, event);
          }
        : null;
    }
    get onmessage(): any {
      return super.onmessage;
    }
  };
}

/** Packages that change the z-order (the note list's order). */
export const Z_ORDER_PACKAGES = new Set(["onNodeToFront", "onNodeToBack"]);
