/**
 * collabRoomLinkPrefetched.ts: the main entry's stand-in for collabRoomLink.ts (vite.config.ts swaps it in for
 * Collab's "./collabRoomLink" import). The room's methods (collabRoom.ts) are a chunk of their own, as in
 * slateboxjs/canvas (collabRoomLinkLazy.ts), but fetched once the page has painted and gone idle, so a slate that joins
 * its room soon after it is drawn finds them here; an init() sooner waits for them. The unit tests import
 * collabRoomLink.ts itself.
 */
// @ts-ignore: plain JS vendor module
import { schedulePrefetch } from "../vendor/svg-connectable/utils/linePartsPrefetch.js";
import { roomReady } from "./collabRoomLinkLazy";

export { roomReady };

/** As the class is defined: fetch the room's methods once the page is idle. */
export function roomNow(target: { prototype: object }): void {
  schedulePrefetch(globalThis, () => void roomReady(target)?.catch(() => {}));
}
