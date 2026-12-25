/** A refusal with the HTTP status and code a server answers with. In a module of its own, so src/design needs no key tables for it. */
export declare class OperationPlanError extends Error {
    status: number;
    code: string;
    details?: Record<string, any>;
    constructor(code: string, status: number, message: string, details?: Record<string, any>);
}
