import type { Workshop } from './model';
export type TallyShow = 'after-answer' | 'always' | 'host';
export declare const tallyShows: readonly TallyShow[];
/**
 * What a host passes for a tally: the class's counts by column id (never who), and `viewer: 'host'` when the person
 * looking is the host (a course's owner, a meeting's facilitator), who sees the shares under show 'host'. Without
 * counts the columns count the cards they hold. Derived for one screen: never saved with the board (native.ts).
 */
export interface WorkshopTally {
    counts?: Record<string, number>;
    viewer?: 'host';
}
export declare function readTallyShow(value: unknown): TallyShow;
export declare function readTally(input: unknown, laneIds: string[]): WorkshopTally;
export declare function tallyRuleSentence(rule: {
    show: TallyShow;
}): string;
/** The board's tally rule when it is on, or null. */
export declare function tallyRule(board: Pick<Workshop, 'behaviour'>): {
    show: TallyShow;
} | null;
/**
 * Whether this person has answered: every question of the board has a chip out of the tray (a board with no quiz: yes).
 * The board is the one this person sees (a learner's own placements, applyPlacements), so it is their answer.
 */
export declare function tallyAnswered(board: Pick<Workshop, 'quiz' | 'cards'>): boolean;
/** Each answer column's count and the total: the host's class counts, else the cards each column holds. */
export declare function tallyCounts(board: Pick<Workshop, 'lanes' | 'cards' | 'quiz' | 'tally'>): {
    counts: Record<string, number>;
    total: number;
};
/**
 * A column's counter on a tallied board ("42% · 12"), '' while it is not shown yet, or null when the board has no
 * tally showing here (the counter says what it always says). The tray keeps its plain count.
 */
export declare function tallyCaption(board: Workshop, laneId: string, spoken: boolean): string | null;
