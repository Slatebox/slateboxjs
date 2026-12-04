import type { QuizTruth, Workshop, WorkshopCard } from './model';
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
export declare const pipelineLimits: Readonly<{
    slots: 6;
    columns: 6;
    pieces: 10;
    caption: 160;
}>;
/** A stored rank, read against the board's lanes (and its tray, when it is a knowledge check). */
export declare function readRank(input: unknown, laneIds: string[], tray?: string): WorkshopRank;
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
/** Whether a board is a pipeline: a map that is a knowledge check (its stations are slots for its chips). */
export declare function isPipeline(board: Pick<Workshop, 'lanes' | 'quiz'>): boolean;
/** A pipeline’s slots: every station a question names (the tray is a station with no arrows, never a slot). */
export declare function pipelineSlots(board: Pick<Workshop, 'lanes' | 'quiz'>): string[];
/**
 * Whether a card is free of a map's paths: a card made from a note, or a pipeline’s chip (its stations are slots it
 * may go to in any order; the arrows are the flow it is learning, not a path it walks).
 */
export declare function freeOfPaths(board: Pick<Workshop, 'lanes' | 'quiz'>, card: Pick<WorkshopCard, 'id' | 'free'>): boolean;
/** A slot’s caption: what it really does ("Pre-train: learn from lots of text"), only once the truth has come back. */
export declare function pipelineCaption(board: Pick<Workshop, 'truth' | 'lanes' | 'quiz'>, laneId: string): string;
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
