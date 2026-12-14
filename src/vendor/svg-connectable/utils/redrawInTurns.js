// Lines that waited for a lazy part of their own (the routing around notes, orthoRouteLazy.js; the end handles,
// handlesLazy.js) draw again a few per turn once it arrives, the page getting the thread back between turns, instead of
// all at once in one long task.

/**
 * How long lines that waited for a lazy part draw again before the page gets the thread back (ms). When a line's end
 * handles arrived (handlesLazy.js), every line that had asked drew again in one task, once per time it had asked: 0.58 s
 * of a phone's main thread (4x) on a 54-note public slate, the longest task of its start (boot TBT, 2026-12-14). One
 * routed line takes up to about 35 ms at 4x.
 */
export const REDRAW_TURN_MS = 12;

/** Give the page the thread back: scheduler.yield where the browser has it, else a message (never a timer: a tab in the background clamps them), else a timer. */
export function pageTurn() {
  const scheduler = globalThis.scheduler;
  if (typeof scheduler?.yield === "function") return scheduler.yield();
  if (typeof globalThis.MessageChannel === "function") {
    return new Promise((resolve) => {
      const channel = new globalThis.MessageChannel();
      channel.port1.onmessage = () => {
        channel.port1.close();
        resolve();
      };
      channel.port2.postMessage(null);
    });
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}

const clock = () => (typeof globalThis.performance?.now === "function" ? globalThis.performance.now() : Date.now());

/**
 * Runs `fns` in order, giving the page the thread back (`pause`) whenever a turn has run `budget` ms. A function that
 * throws is reported and the rest still run. Resolves with the number of turns taken.
 */
export async function redrawInTurns(fns, { pause = pageTurn, now = clock, budget = REDRAW_TURN_MS } = {}) {
  let since = now();
  let turns = 1;
  for (const fn of fns) {
    if (now() - since >= budget) {
      await pause();
      since = now();
      turns += 1;
    }
    try {
      fn();
    } catch (error) {
      console.warn("[slatebox] a line could not draw again after a part of it arrived", error);
    }
  }
  return turns;
}
