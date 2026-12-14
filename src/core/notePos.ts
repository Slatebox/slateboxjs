/**
 * Where a note sits: its x and y as the canvas draws it (compat.ts v1NodeToV2), read the same way by every
 * reader that is not the canvas (pure, no DOM, safe on a server; exported from slateboxjs/operations and
 * from the compat layer).
 *
 * A note may hold both the live x/y and the stored v1 xPos/yPos. The canvas draws x/y when they are there,
 * so they win: a live canvas's options after a move hold the fresh place in x/y and a stale v1 copy in xPos.
 * Readers that took xPos first (the ink origin, the agents' ghost notes, the `x` key, collab moves; the app's
 * deck bakes and attestation boxes) put such a note somewhere other than where its lines attached
 * (slateLines.ts reads x first). Writers that set one key clear the other (operations/keys/node.ts).
 *
 * `fallback`: what a missing or non-numeric place reads as. Left out, it reads as NaN, so a reader can still
 * tell a note with no place from one at 0.
 */
export function notePos(options: any, fallback = NaN): { x: number; y: number } {
  const read = (live: unknown, stored: unknown): number => {
    const value = Number(live ?? stored ?? NaN);
    return Number.isFinite(value) ? value : fallback;
  };
  return { x: read(options?.x, options?.xPos), y: read(options?.y, options?.yPos) };
}
