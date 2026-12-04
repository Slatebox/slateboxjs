import type { Workshop } from './model';
export interface RevealRuleBody {
    after: 'answer';
    notes: string[];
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
export declare function readRevealBody(rule: Record<string, unknown>): RevealRuleBody;
export declare function readWriteBody(rule: Record<string, unknown>, board: Pick<Workshop, 'cards' | 'quiz'>): WriteRuleBody;
export declare function revealRuleSentence(rule: RevealRuleBody): string;
export declare function writeRuleSentence(rule: WriteRuleBody, board: Pick<Workshop, 'cards' | 'lanes'>): string;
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
