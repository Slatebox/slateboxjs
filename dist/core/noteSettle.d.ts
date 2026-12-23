/**
 * noteSettle.ts: what happens after a note is drawn (Slate.noteDrawn), fetched the first time a note is drawn so a
 * page's first load never carries it (it only runs after the slate is drawn).
 *
 * - A note the canvas grew to fit its words as it drew it (Node.fitHeightToText) is told to the host once the current
 *   batch of drawing is done (events.onNotesSettled), each note once per batch with the size it was first drawn from.
 *   Only a host that listens is told; nothing is broadcast, sent to the room or recorded for undo.
 * - Words drawn before their web font loaded were wrapped and measured in a fallback face: they are wrapped and fitted
 *   again once the face has loaded (one wait per face, only for such notes).
 * - A note grown as it was drawn is fitted once more when the page's fonts are ready and laid out (a local app measured
 *   97 on the first load, 99 on the next); its lines follow the new size, as on a resize.
 *
 * Node.draw calls noteDrawn. The state lives on the slate (_settled, _settledTimer, _fontWaits, _recheck, _recheckQueued), made on first use;
 * every wait checks the slate is not destroyed before it acts.
 */
import type { Node } from "./Node";
/**
 * A note was drawn from `height`: when it grew to fit its words as it was drawn (Node.fitHeightToText, which keeps its
 * width), the host is told the size it was drawn from. `drawn`: the height it had once drawn.
 */
export declare function noteDrawn(node: Node, height?: number, drawn?: number): void;
