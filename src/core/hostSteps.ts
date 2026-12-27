/**
 * hostSteps.ts: an undo or redo of a step the host made in its own state (UndoRedo.recordHostStep): the host is asked, and a step
 * it could not take back (or do again) leaves the history or, refused for now, waits beneath the next one that was not refused.
 * Fetched when a host asks for it (UndoRedo.hostSteps) or with the first undo of one: a slate without a board never needs it.
 */
import type { HostStep, HostStepOutcome, UndoRedoOutcome } from "./UndoRedo";

/** What this reads of the history (UndoRedo): its two sides, and the steps refused since this person's last change. */
export interface HostStepHistory {
  lists(side: "undo" | "redo"): any[][];
  refused?: HostStep[];
  /** `moved`: the record, host state, step and number that went to the other side. */
  keepStep(moved: any[], action: "undo" | "redo"): void;
}

export async function askHost(history: HostStepHistory, moved: any[], outcome: UndoRedoOutcome): Promise<UndoRedoOutcome> {
  const step: HostStep = moved[2];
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
  if (ok) history.refused = history.refused?.filter((one) => one !== step);
  else if ((result as any)?.keep) history.keepStep(moved, outcome.action);
  // (the step went to the other side as it was asked for)
  else dropStep(step, history.lists(undoing ? "redo" : "undo"), undoing);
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
