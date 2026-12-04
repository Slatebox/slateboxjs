import type { Workshop } from './model';
/**
 * When a reveal shows (round 2): after this person answers (today's), as a token arrives at a station (a scenario's
 * branch, sent by the host only then), once every chip is placed, or when the host says. `notes` are slate notes it
 * shows; `truth` draws the key's overlay for this person once graded (true spots, the right order, the expert tree),
 * from the host's release (release.truth), never from the board.
 */
export type RevealAfter = 'answer' | 'arrive' | 'all-placed' | 'host';
export declare const revealAfters: readonly RevealAfter[];
export interface RevealRuleBody {
    after: RevealAfter;
    notes?: string[];
    truth?: boolean;
}
export interface WriteRuleBody {
    card: string;
    maxChars: number;
    private: boolean;
}
export declare const learnRuleLimits: Readonly<{
    revealNotes: 8;
    writeMin: 20;
    writeMax: 2000;
    cardLabel: 80;
}>;
export declare const readRevealBody: (rule: Record<string, unknown>) => RevealRuleBody;
export declare const readWriteBody: (rule: Record<string, unknown>, board: Pick<Workshop, "cards" | "quiz">) => WriteRuleBody;
export declare const revealRuleSentence: (rule: RevealRuleBody) => string;
export declare const writeRuleSentence: (rule: WriteRuleBody, board: Pick<Workshop, "cards" | "lanes">) => string;
/** The board's reveal rule when it is on, or null. */
export declare function revealRule(board: Pick<Workshop, 'behaviour'>): (RevealRuleBody & {
    id: string;
}) | null;
/** The board's write rules that are on, by card id. */
export declare function writeRules(board: Pick<Workshop, 'behaviour'>): Map<string, WriteRuleBody & {
    id: string;
}>;
/**
 * The words a person wrote, as the board keeps them: one line of plain text (no control characters), cut to the rule's
 * room. A private answer keeps up to maxChars; on the board itself (not private) a card's 80 at most.
 */
export declare function writtenText(rule: WriteRuleBody, text: string): string;
