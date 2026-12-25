/**
 * The live applier. A plan is decided by the same function the server uses
 * (operations/applyPlanToJSON) on a stored copy of the live slate, so every
 * rule (ids made earlier in a plan, exact text, locked notes, connectors by
 * their two notes, the stored shape of rotation and background) holds here
 * exactly as it does for a saved slate. The carried-out plan is then sent to
 * the canvas and the room as collaboration packages.
 */
import { type ContractOptions, type SlateOperation, type SlateOperationPlan, type SlateOperationReport, type StoredSlate } from "../operations/light";
export { designReady } from "../design/planKeys";
export { describeOperations } from "../operations/light";
/** Collaboration packages that carry a materialized operation from `before` to `after`. */
export declare function packagesForOperation(operation: SlateOperation, before: StoredSlate, after: StoredSlate): any[];
export declare function applySlateOperations(slate: any, plan: SlateOperationPlan, { userMessage, replay, send, as, ...contract }?: {
    userMessage?: string;
    replay?: boolean;
    /**
     * Whose step the plan is in the undo history of the person at this canvas. "others": a run
     * someone else saved, taken into their history so that no undo of theirs takes it away (the
     * default when `send` is false). "own": a change of this person's own that the server already
     * holds (a Keep, an import), one undo step. Unset with `send`: this person's own edit, one step too.
     */
    as?: "own" | "others";
    /**
     * false: draw the plan on this canvas only. Nothing goes to the room or to the host's save
     * path (emitSlateChange): for a screen that watches a run someone saved, such as a visitor
     * with no account, whose canvas must not save or rebroadcast what the server already holds.
     */
    send?: boolean;
} & ContractOptions): {
    message: string;
    report: SlateOperationReport;
    materializedPlan: SlateOperationPlan;
    applied: Promise<void>;
};
