import type { Workshop } from './model';
import type { WorkshopBoardKind, WorkshopEditKindName } from './edits';
import type { RuleKindId } from './behaviour';
export declare const catalogVersion = "1.0";
export type CatalogGroup = 'plan' | 'decide' | 'meetings' | 'track' | 'map' | 'make' | 'learn';
export declare const catalogGroups: {
    id: CatalogGroup | 'all';
    label: string;
}[];
/** One thing a board does, the edit that does it, and how to say it. */
export interface CatalogMove {
    edit: WorkshopEditKindName;
    words: string;
    say: string;
    rule?: RuleKindId;
}
export interface CatalogEntry {
    /** Stable: /new#add=<id>, exec, analytics. */
    id: string;
    group: CatalogGroup;
    name: string;
    /** One line under the name. */
    line: string;
    /** The job it does, in the words people search with. */
    synonyms: string[];
    build: {
        kind: WorkshopBoardKind;
        sample?: CatalogSample;
    };
    /** What a person says to add it: the first is the Add button's message. */
    addSay: string[];
    /** The workshop_edits this board offers, joined to the engine's edit table (not copied): each has a move with a phrase. */
    edits: WorkshopEditKindName[];
    /** The rule kinds a person can give it by chat (behaviour.ts). */
    rules: RuleKindId[];
    /**
     * What a person can do with it, each with the phrase that does it ("Say it like this"). Slots the app
     * fills from the live board and checks against its parser: {card}, {lane}, {other} (another lane),
     * {busy} (a lane with cards), {ruled} (a lane with a limit rule); on a plan {later} (a date after its
     * line), {dates} (a few days inside it), {month} (a month ahead) and {band} (a role band); on a nested
     * board {pile} and {other pile} (cards at the top), {item} (a card with nothing under it), {parent} (a
     * card with cards under it) and {opportunity}; on a 2 by 2 {scored} (a card on the square) and {waiting} (one in the tray); on an
     * org chart {person}, {manager} and {open} (an open role); with owners {kr} (a key result) and {owner} (a team).
     */
    moves: CatalogMove[];
    limits: string[];
    /** A looping picture of its signature drag; the caption is the rule's own sentence. */
    loop: {
        src: string;
        alt: string;
        caption: string;
        steps: string[];
    };
    /** A slate holds several boards side by side (up to maxBoardsPerSlate), this one among them. */
    multiPerSlate: true;
    /**
     * Round 2 (courses): what it shows that sorting chips into columns cannot, in a sentence: the reason a course or a
     * builder picks it for a concept (the "better than a column" rule).
     */
    teaches?: string;
    /** How a team uses it on its own slate, after any course: the "useful after the course" rule. */
    teamUse?: string;
    /** What add_component takes for it (chat, MCP, exec), field by field, when it takes more than a topic. */
    add?: {
        kind: string;
        fields: Record<string, string>;
    };
    /**
     * What a team uses it for on its own slate, past a course (round 2's standing rule: every interaction is useful after
     * the course): "Prioritization, a retro's what to fix first, forced-order voting".
     */
    teams?: string;
}
/**
 * A board with a reveal rule naming slate notes (learnRules.ts): the notes beside a prediction that show what really
 * happened once the guess is in. The host adds the notes; this names them. A board that has a reveal adds them to it.
 */
export declare function withRevealNotes(board: Workshop, noteIds: string[], by?: string): Workshop;
export declare const catalog: readonly CatalogEntry[];
export declare function catalogEntry(id: string): CatalogEntry | undefined;
/** The entries of a group (or all), in catalogue order. */
export declare function catalogList(group?: CatalogGroup | 'all'): CatalogEntry[];
/** The samples a business entry adds: from slateboxjs/workshops/samples (catalogSamples), so this chunk keeps no rules. */
export type CatalogSample = 'launch-plan' | 'go-live' | 'hiring-plan' | 'pipeline' | 'budget' | 'sort-evidence' | 'discovery-tree' | 'break-down' | 'incident-review' | 'sort-tree' | 'impact-effort' | 'reorg' | 'goals' | 'worksheet' | 'bingo' | 'flashcards' | 'timeline' | 'estimate' | 'spectrum';
export type CatalogSamples = Partial<Record<CatalogSample, () => Workshop>>;
/** The board an entry adds, as data, named after the topic when one is given. A business board needs its sample. */
export declare function catalogPreset(id: string, topic?: string, samples?: CatalogSamples): Workshop;
/**
 * "Add a retro", "Add a retro about the Q3 launch", "Add pros and cons for hiring": which entry, and
 * the topic. Null for anything else (a card called Retro, a workshop described in lanes).
 */
export declare function catalogAddRequest(message: string): {
    id: string;
    topic?: string;
} | null;
/**
 * The local answer to a question about the library: "what can I add?" (all), or a job ("something to
 * track deals") ranked by name and synonyms. Null when the message is not about adding (the chat
 * goes on as before).
 */
export declare function catalogMatch(message: string): {
    all: boolean;
    entries: string[];
} | null;
/** The most boards one slate holds, for now (owner 2026-11-22). */
export declare const maxBoardsPerSlate = 8;
/**
 * Whether an entry can be added to this slate, and if not, the honest sentence (the control is never disabled).
 * `many`: the host puts several boards on one slate, so an entry fits beside the boards there (`boards`, how
 * many it holds; 1 when it only says it has one) up to maxBoardsPerSlate. Without it a slate holds one board.
 */
export declare function catalogFits(id: string, slate: {
    hasBoard: boolean;
    many?: boolean;
    boards?: number;
}): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
