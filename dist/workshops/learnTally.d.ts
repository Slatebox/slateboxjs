import { type TallyAs, type TallyShow, type WorkshopDistributionTally } from './tally';
export declare function readDistribution(raw: Record<string, unknown>): WorkshopDistributionTally;
/**
 * A tally rule's body: when it shows, and what (counts, the default, or a distribution on an axis board). Rank, heat
 * and edges are named and refused until their boards land.
 */
export declare function readTallyBody(rule: Record<string, unknown>, family: 'lanes' | 'axis'): {
    show: TallyShow;
    as?: TallyAs;
};
export declare function tallyRuleSentence(rule: {
    show: TallyShow;
    as?: TallyAs;
}): string;
