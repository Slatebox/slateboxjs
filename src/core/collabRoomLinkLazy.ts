/**
 * collabRoomLinkLazy.ts: the canvas entry's stand-in for collabRoomLink.ts (vite.canvas.config.ts swaps it in for
 * Collab's "./collabRoomLink" import). The room's methods (joining a room, writing to it, what it sends back, renewing
 * the relay's token: collabRoom.ts) are a chunk of their own, fetched by the first init(). Everything else Collab does
 * (handing changes to the host, trades, remote cursors drawn by the host) needs no room and is here from the start.
 * Keeps the homepage first load within its budget (tests/unit/canvas-first-load.test.ts).
 */
let loading: Promise<void> | null = null;
let here = false;

/** Nothing now: the room's code waits for the first init(). */
export function roomNow(_target: { prototype: object }): void {}

/** null once the room's methods are on the class; else the fetch that puts them there (again after a failed try). */
export function roomReady(target: { prototype: object }): Promise<void> | null {
  if (here) return null;
  loading ??= import("./collabRoom").then(
    ({ installRoom, roomMethods }) => {
      installRoom(target, roomMethods);
      here = true;
    },
    (error) => {
      loading = null;
      throw error;
    },
  );
  return loading;
}
