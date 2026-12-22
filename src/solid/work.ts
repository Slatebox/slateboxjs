/**
 * How much work one call may take, so that a slate is refused with a reason and never stalls. Work is counted in sides
 * looked at and not in time (30 to 100 million go in a second), so the same slate gets the same answer on every machine.
 */

/** Thrown inside only: this would take too long. */
export const TOO_MUCH = Symbol("too much");
export const work = { left: Infinity };
export function spend(sides: number): void {
  if ((work.left -= sides) < 0) throw TOO_MUCH;
}
/** What `task` gives with a fresh allowance, or null when that is not enough. */
export function within<T>(most: number, task: () => T): T | null {
  const outer = work.left;
  work.left = most;
  try { return task(); } catch (error) { if (error === TOO_MUCH) return null; throw error; } finally { work.left = outer; }
}
/** The same, with at most half of what is left: no one shape takes what the others need. */
export function sharing<T>(task: () => T): T | null {
  const all = work.left;
  let used = 0;
  const out = within(all / 2, () => { try { return task(); } finally { used = all / 2 - Math.max(0, work.left); } });
  if (used) work.left = all - used;
  return out;
}
