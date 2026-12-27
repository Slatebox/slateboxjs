/**
 * hostSteps.ts: an undo or redo of a step the host made in its own state (UndoRedo.recordHostStep): the host is asked, and a step
 * it could not take back (or do again) leaves the history or, refused for now, waits beneath the next one that was not refused.
 * Fetched when a host asks for it (UndoRedo.hostSteps) or with the first undo of one: a slate without a board never needs it.
 */
import type { HostStep, HostStepOutcome, UndoRedoOutcome } from "./UndoRedo";

/** What this reads of the history (UndoRedo): its two sides, and the steps refused since this person's last change. */
export interface HostStepHistory {
  lists(side: "undo" | "redo"): any[][];
  refused?: Set<HostStep | null> | null;
}

export async function askHost(history: HostStepHistory, step: HostStep, outcome: UndoRedoOutcome): Promise<UndoRedoOutcome> {
  let result: HostStepOutcome;
  try {
    result = await step[outcome.action]();
  } catch (e) {
    console.warn("UNDO: not carried out", e);
    result = { ok: false };
  }
  const ok = result === undefined || result === true || (typeof result === "object" && result?.ok !== false && result !== null);
  const said = (result as any)?.message;
  const undoing = outcome.action === "undo";
  // (the step went to the other side as it was asked for)
  const taken = history.lists(undoing ? "redo" : "undo");
  if (ok) history.refused?.delete(step);
  else if ((result as any)?.keep) keepStep(step, taken, history.lists(outcome.action), (history.refused ??= new Set()), undoing);
  else dropStep(step, taken, undoing);
  return {
    ...outcome,
    done: ok || outcome.done, // (whether the drawing went back)
    message: typeof said === "string" ? said : ok || outcome.skipped ? outcome.message : null,
  };
}

/** A host step that did nothing is not offered the other way round. */
function dropStep(step: HostStep, taken: any[][], undoing: boolean): void {
  // (a redo that did nothing: the slate stays where it was before the redo)
  const at = taken[2].lastIndexOf(step);
  if (at < (undoing ? 0 : 1) || at !== taken[0].length - 1) return;
  taken.forEach((list) => list.pop());
}

/**
 * A host step refused for now goes back to the side it came from, beneath the next step that was not refused, with any
 * refused ones above that: the next undo (or redo) takes that step, and the refused ones come after it. A host step
 * leaves the drawing as it is, so its record is the one of the step it now follows.
 */
function keepStep(step: HostStep, taken: any[][], back: any[][], refused: Set<HostStep | null>, undoing: boolean): void {
  const at = taken[2].lastIndexOf(step);
  if (at < (undoing ? 0 : 1)) return;
  // (the step's number goes with it: Collab.send finds by it what an undo takes back)
  const number = taken.map((list) => list.splice(at, 1)[0])[3];
  refused.add(step);
  const first = undoing ? 1 : 0; // (the first record of the undo side is where the history starts)
  let to = back[2].length;
  while (to > first && refused.has(back[2][to - 1])) to--;
  const waiting = [[step, number], ...back[2].slice(to).map((one, i) => [one, back[3][to + i]])];
  back.forEach((list) => list.splice(to));
  if (to > first) to--;
  const newest = taken[0].length - 1;
  const [record, host] = undoing ? [back[0][to - 1], back[1][to - 1]] : [back[0][to] ?? taken[0][newest], back[1][to] ?? taken[1][newest]];
  // (two steps may hold one record: a record is replaced, never changed)
  waiting.forEach((one, i) => [record, host, ...one].forEach((value, list) => back[list].splice(to + i, 0, value)));
}
