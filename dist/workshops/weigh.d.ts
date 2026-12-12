import type { Workshop, WorkshopCard } from './model';
/** The most a card weighs on a board that weighs two columns (pros and cons). */
export declare const maxCardWeight = 5;
/** What a card weighs on a board that weighs two columns: its weight, or 1. */
export declare const workshopCardWeight: (card: Pick<WorkshopCard, 'points'>) => number;
/** What a column weighs: the weights of its cards (a card with none counts 1). */
export declare function workshopLaneWeight(board: Pick<Workshop, 'cards'>, laneId: string): number;
/** Which way a board that weighs two columns leans, and by how much; null on any other board. */
export interface WorkshopLean {
    for: {
        laneId: string;
        label: string;
        weight: number;
    };
    against: {
        laneId: string;
        label: string;
        weight: number;
    };
    /** The column that weighs more, or 'even'. */
    leans: 'for' | 'against' | 'even';
    /** For: weight for minus weight against. */
    score: number;
    /** The board's few words: "Leans Pros, 7 to 4", "Even, 4 to 4", "Nothing weighed yet". */
    words: string;
}
export declare function workshopLean(board: Workshop): WorkshopLean | null;
/**
 * The weight written at the end of a note's words on a board that weighs ("Faster to launch · weight 3", "Costs more
 * (weight 2)"): the words without it, and the weight. Words with none come back as they are.
 */
export declare function workshopWeightOf(words: string): {
    label: string;
    weight?: number;
};
