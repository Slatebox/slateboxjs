import type { QuizTruth, Workshop, WorkshopCard, WorkshopLane } from './model';
import { freeOfPaths, isPipeline, pipelineLimits } from './learnHooks';
export { freeOfPaths, isPipeline, pipelineLimits };
/** A rank board's ordered column, and how many of its places count ("your top 3"). */
export interface WorkshopRank {
    lane: string;
    top?: number;
}
/**
 * What reveal draws for one learner, from the key, once graded (never on the board everyone shares): the grader's
 * truth (quiz.ts QuizTruth), a pipeline’s with its slot captions.
 */
export type WorkshopTruth = QuizTruth;
/**
 * `minClass`: the fewest answers a class order is drawn from. Fewer, and a learner could read another person's own order
 * off the board (a class of 2 is you and one other): the order and its count stay hidden until there are this many.
 */
export declare const rankLimits: Readonly<{
    items: 12;
    top: 12;
    minClass: 3;
}>;
/** A stored rank, read against the board's lanes (and its tray, when it is a knowledge check); `fancy` for any board but plain columns. */
export declare function readRank(input: unknown, laneIds: string[], tray?: string, fancy?: boolean): WorkshopRank;
/** A top n ranking's column holds n: its capacity rule (or its column's limit) says so. */
export declare function checkRankTop(board: Workshop): void;
/** A card's order key on a rank board, read. */
export declare function readRankKey(value: unknown): string;
/** The ranked column's cards, first to last: by their keys (then ids, so every copy agrees). */
export declare function rankOrder(board: Pick<Workshop, 'rank' | 'cards'>): string[];
/**
 * The board with card `cardId` at place `index` (0 first) of the ranked column: it takes a key between its new
 * neighbours' and no other card's key changes. Cards there that have no key yet (a board made by hand) are given
 * keys in the order they are drawn, once. The cards array keeps the ranked column in its order, so every drawing
 * that lays a column out by the array draws the ranking. A card leaving the ranking loses its key.
 */
export declare function rankPlace(board: Workshop, cardId: string, index: number): Workshop;
/** The board with card `cardId` moved out of the ranking to `laneId` (its key goes with the place it left). */
export declare function rankRemove(board: Workshop, cardId: string, laneId: string): Workshop;
/** Cards with the ranked column's cards in key order, after every other card (columns draw by the array). */
export declare function rankArranged(cards: WorkshopCard[], lane: string): WorkshopCard[];
/** The ranked column's place a drop at height `y` (board units, from the column's first card) means. */
export declare function rankIndexAt(y: number, row: number, count: number): number;
/** The keyboard's (and a phone's) reorder: the ranked card one place up (-1) or down (1), and what is said after its name. */
export declare function rankStep(board: Workshop, cardId: string, by: number): {
    board?: Workshop;
    at: number;
    said: string;
};
/**
 * A ranking's board (`into`: with the card in the ranked column) with the card at the place a drop at height `y` means
 * (board units from the column's first card, one `row` per card): the cards around it spring aside as the preview is
 * drawn, and only the held card's order key changes.
 */
export declare function rankDropped(board: Workshop, into: Workshop, cardId: string, y: number, row: number): Workshop;
/**
 * When a reveal's notes are due for a round 2 board or rule: when the host releases them, once every chip is placed,
 * or after this person answered (an axis board: every chip placed; any other: tally.ts tallyAnswered). On arrival (a
 * scenario's host sends a branch's text only then) they show as after an answer.
 */
export declare function revealDue(board: Workshop, after: string | undefined, released: boolean): boolean;
/**
 * A move_card edit with an index on a ranking (edits.ts): the place in the ranked column is the card's order key, so
 * only its key changes; a card from another column moves in (`moveTo`, with its rules) and takes that place.
 */
export declare function rankMove<Step extends {
    board: Workshop;
    said: string;
}>(input: Workshop, subject: WorkshopCard, destination: WorkshopLane, index: number, said: (text: string) => string, moveTo: () => Step, done: (next: Workshop, sentence: string, ids: {
    laneId?: string;
    cardId?: string;
}, changed: boolean) => Step): Step;
/** What a ranked card says on the board: its place in the gutter ("2  Faster search"), and how the class differs. */
export declare function rankCardText(board: Workshop, card: WorkshopCard, text: string): string;
/**
 * A ranking’s counters: the ranked column says how full it is ("2 / 3") and, once the class order shows, how many
 * answers it is from ("3 / 3 · class of 6"); the tray its plain count. Never a poll’s shares: a ranking is not a vote
 * per column. Null for a board that is not a ranking.
 */
export declare function rankLaneCaption(board: Workshop, laneId: string, limit: number | undefined, spoken: boolean): string | null;
/**
 * Where the class puts a card beside where you do: "Class: 1st (▲1)" when the class ranks it one place higher,
 * "Class: 3rd (same)". Only once the class order is handed in (Workshop.tally as 'rank') and the tally may show.
 */
export declare function rankVersus(board: Workshop, cardId: string, order?: string[]): string;
/**
 * The class's order, by Borda points (Workshop.tally as 'rank': aggregates only, never who), ties kept in the
 * board's own card order. Empty without a rank tally, or before the tally rule lets this person see it.
 */
export declare function rankClassOrder(board: Workshop): string[];
/**
 * Whether a learner has answered a ranking, for a class order shown after answering. One card placed is not an answer:
 * the order would show after the first move and could simply be copied. Practice: every place counts (a top n full, else
 * every item ranked). Graded: only once graded (the truth is in), so the class's order never stands in for the key.
 */
export declare function rankAnswered(board: Pick<Workshop, 'rank' | 'cards' | 'quiz' | 'truth'>): boolean;
/** A pipeline’s slots: every station a question names (the tray is a station with no arrows, never a slot). */
export declare function pipelineSlots(board: Pick<Workshop, 'lanes' | 'quiz'>): string[];
/**
 * A slot’s caption: what it really does ("Pre-train: learn from lots of text"), only once the truth has come back. A
 * slot holding the wrong piece (a decoy, or another slot's piece) first names the piece that belongs there.
 */
export declare function pipelineCaption(board: Pick<Workshop, 'truth' | 'lanes' | 'quiz' | 'cards'>, laneId: string): string;
/**
 * Once the truth has come back, each piece in a slot: true when it is that slot's own piece, false when it is not (a
 * decoy, or a piece of another slot). Nothing before the truth, and nothing for a piece still in the tray.
 */
export declare function pipelineMarks(board: Pick<Workshop, 'truth' | 'lanes' | 'quiz' | 'cards'>): Record<string, boolean>;
/** The truth a host hands in, read against the board: only its own cards and lanes, plain words. */
export declare function readTruth(input: unknown, board: Pick<Workshop, 'lanes' | 'cards'>): WorkshopTruth;
/** Whether a stored id is a slug (lane and card ids). */
export declare const isSlug: (value: unknown) => value is string;
/**
 * A ranking’s class tally, as a host hands it in (learnKinds.ts rankTally): Borda points by card and how many answered,
 * aggregates only, never who. Read beside tally.ts readTally, which reads a poll’s counts by column.
 */
export declare function readRankTally(input: Record<string, unknown>, cardIds: string[]): {
    as: 'rank';
    points: Record<string, number>;
    n: number;
    viewer?: 'host';
};
