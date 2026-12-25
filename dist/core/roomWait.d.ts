/**
 * roomWait.ts: when a page has its room, where the provider has no word for it.
 *
 * Until the room's first answer a page holds what its person changes (heldEdits.ts): only then can it be judged against what
 * the room holds. y-websocket tells of that answer (`sync`, and `synced` on the provider), and its "not yet" is believed
 * however long it lasts, since the room may hold newer words than this page. A provider a host wrote itself may tell of
 * neither. Then the page held everything for as long as it was open, and nobody else saw it.
 *
 * Such a provider is taken at what it brings. Once something has come from the room, and WAIT_MS more for the rest of it, the
 * page has the room: what came is drawn by then, and the person's own is judged against it (layHeld) as after a `sync`.
 * While nothing comes, nothing is known of the room, and the page goes on holding. (Its host has every change in its saves.)
 *
 * Two pages could wait for each other like that, where the room is empty and the provider says nothing of an empty room. So
 * each says once that it is here, in a map of its own that no slate is drawn from: when it has heard someone, or when nothing
 * came for WAIT_MS. Who may only read says nothing.
 *
 * Fetched by collabRoom.joinRoom for such a provider only.
 */
export declare const WAIT_MS = 5000;
export declare function awaitRoom(collab: any): void;
