/**
 * The contract as data: describeOperations for an instance description and
 * tool generators, slateOperationPlanSchema (JSON Schema) for OpenAPI and
 * model tools, and the applySlateOperations tool the app gives its model.
 */
import { type ContractOptions } from "./contract";
export declare function describeOperations(options?: ContractOptions): {
    version: number;
    kinds: {
        [k: string]: {
            fields: string[];
        };
    };
    noteKeys: {
        [x: string]: {
            description: any;
        };
    };
    noteStyleKeys: string[];
    connectorKeys: {
        [k: string]: {
            description: any;
        };
    };
    connectorStyleKeys: string[];
    slateKeys: {
        [k: string]: {
            description: string | undefined;
        };
    };
    selector: Record<string, any>;
    layouts: ("align-bottom" | "align-center" | "align-left" | "align-middle" | "align-right" | "align-top" | "circle" | "column" | "distribute-horizontal" | "distribute-vertical" | "grid" | "row" | "tidy" | "tree")[];
    presets: ("sticky" | "text")[];
    limits: import("./contract").Limits;
    shapes: string[];
    fonts: string[];
    animations: string[];
    effects: string[];
    errors: {
        invalid_operation_plan: string;
        ambiguous_selector: string;
        no_match: string;
        note_limit: string;
        connector_limit: string;
        id_taken: string;
    };
};
/**
 * The plan's JSON Schema. A shape is a name or a custom shape object (oneOf);
 * `{modelTool: true}` lists names only, so the schema stays free of
 * combinators for every model provider (a model gets custom shapes through
 * the host's shape tools, not by writing paths).
 */
export declare function slateOperationPlanSchema(options?: ContractOptions, form?: {
    modelTool?: boolean;
}): Record<string, any>;
/** "add_nodes: count, shape, …; connect_nodes: from, to, ids, style; …": the fields each kind takes. */
export declare function operationFieldsByKind(): string;
/**
 * What the operations list says: each kind's fields, what is required, and one example of each
 * common kind, so a model writing a plan from the schema (or from declarations rendered from it)
 * never has to guess that add_nodes needs count or that connect_nodes names new connectors with ids.
 */
export declare function operationsDescription(notesPerAdd?: number): string;
export declare const SLATE_OPERATION_TOOL: Readonly<{
    name: "applySlateOperations";
    description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.";
    /**
     * Made when it is first read, not as this module loads: the words for each key and the keys of a design are put in the
     * tables after them (index.ts). Kept once they are all there.
     */
    readonly parameters: Record<string, any>;
}>;
export declare function operationPlanRetryPrompt(errors: string[]): string;
