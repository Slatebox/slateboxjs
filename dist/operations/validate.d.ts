/**
 * validatePlan: checks a plan's shape against the contract without a slate.
 * When the caller passes the slate's note and connector ids, references to
 * ids that are neither in the slate nor made earlier in the plan are refused.
 */
import { type ContractOptions, type SlateOperationValidation } from "./contract";
export declare const DESTRUCTIVE_INTENT: RegExp;
export interface ValidateOptions extends ContractOptions {
    userMessage?: string;
    existingNodeIds?: string[];
    existingConnectionIds?: string[];
    /**
     * An undo (the app's slates.undo): update_connections may take a line's label position or size off again
     * (null for a CONNECTOR_UNSET_KEYS key), as the line was before the edit it takes back set one.
     */
    unset?: boolean;
    /**
     * A plan the server already carried out, applied again (ApplyOptions.replay): what it took off stays off. It can be
     * from a newer version than this page's, so a kind, a field, a key or a field of a key's value that is not known here
     * is no error: it is taken out of `plan`, which this changes, and the rest is applied.
     */
    replay?: boolean;
}
export declare function validatePlan(plan: any, options?: ValidateOptions): SlateOperationValidation;
