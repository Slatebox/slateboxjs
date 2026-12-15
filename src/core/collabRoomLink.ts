/**
 * collabRoomLink.ts: how Collab gets the room's methods (collabRoom.ts) in the main entry and the unit tests: they are
 * part of this module, put on the class as it is defined (roomNow), so init() has nothing to wait for (roomReady says
 * null). slateboxjs/canvas swaps in collabRoomLinkLazy.ts (vite.canvas.config.ts), which fetches them on the first
 * init(): a page that only draws slates never joins a room.
 */
import { installRoom, roomMethods } from "./collabRoom";

export function roomNow(target: { prototype: object }): void {
  installRoom(target, roomMethods);
}

export function roomReady(target: { prototype: object }): Promise<void> | null {
  installRoom(target, roomMethods);
  return null;
}
