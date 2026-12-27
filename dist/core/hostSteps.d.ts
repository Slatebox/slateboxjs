/**
 * hostSteps.ts: an undo or redo of a step the host made in its own state (UndoRedo.recordHostStep): the host is asked, and a step
 * it could not take back (or do again) leaves the history or, refused for now, waits beneath the next one that was not refused.
 * Fetched when a host asks for it (UndoRedo.hostSteps) or with the first undo of one: a slate without a board never needs it.
 */
import type { HostStep, UndoRedoOutcome } from "./UndoRedo";
/** What this reads of the history (UndoRedo): its two sides, and the steps refused since this person's last change. */
export interface HostStepHistory {
    lists(side: "undo" | "redo"): any[][];
    refused: Map<HostStep, "undo" | "redo">;
    /** `moved`: the record, host state, step and number that went to the other side. */
    keepStep(moved: any[], action: "undo" | "redo"): void;
}
export declare function askHost(history: HostStepHistory, moved: any[], outcome: UndoRedoOutcome): Promise<UndoRedoOutcome>;
