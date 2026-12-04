import type { Workshop } from './model';
import { type RevealRuleBody, type WriteRuleBody } from './learnRules';
export declare function readRevealBody(rule: Record<string, unknown>): RevealRuleBody;
export declare function readWriteBody(rule: Record<string, unknown>, board: Pick<Workshop, 'cards' | 'quiz'>): WriteRuleBody;
export declare function revealRuleSentence(rule: RevealRuleBody): string;
export declare function writeRuleSentence(rule: WriteRuleBody, board: Pick<Workshop, 'cards' | 'lanes'>): string;
