/** The most facts one note cites. */
export declare const CITE_MAX_FACTS = 12;
/** What a note cites: { facts: [{ id, display, status, text?, value?, source? }] }. */
export interface NoteCite {
    facts: Array<{
        id: string;
        display: string;
        status: string;
        text?: string;
        value?: number;
        source?: Record<string, any>;
    }>;
}
/** The error sentence for a cite value (null takes it off), or null. */
export declare function checkCite(value: unknown, label: string): string | null;
/** True when a stored cite is one the engine keeps (the Invoker's check for a room's package). */
export declare const isNoteCite: (value: unknown) => value is NoteCite;
/** A cite as stored (a deep copy: nothing outside holds it). */
export declare const copyCite: (value: NoteCite) => NoteCite;
