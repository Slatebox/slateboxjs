import type { Workshop } from './model';
import type { BusinessBoardRules, RuleFamily } from './kinds';
import type { BehaviourRule, BehaviourVerdict } from './behaviour';
import { type AxisScale, type AxisUnit } from './axisScale';
import { type QuizResponse } from './quiz';
import './learnModel';
export type AxisRuleKindId = 'axisSnap' | 'axisRows' | 'axisSpacing' | 'rangeWidth';
export declare const axisRuleKindIds: readonly string[];
export declare const axisLimits: Readonly<{
    chips: 12;
    rows: 6;
    anchors: 6;
    label: 40;
    cards: 16;
}>;
type Rule = BehaviourRule;
/** The line and the tray, by id (lanes[0] and lanes[1]). */
export declare function axisAreas(board: Pick<Workshop, 'lanes'>): {
    line: string;
    tray: string;
};
/** The step a value snaps to: the axisSnap rule's, else a whole year, month or day, a tenth of a tick, or two figures on a log line. */
export declare function axisStep(board: Pick<Workshop, 'axis' | 'behaviour'>): number;
/** The chips that are anchors: locked, never answered, never moved. */
export declare function axisLocked(board: Pick<Workshop, 'behaviour'>): Set<string>;
/** A value as the board writes it ("2012", "Feb 2019", "175 billion", "15.3%"). */
export declare const axisText: (board: Pick<Workshop, "axis">, value: number) => string;
/** The board's value for a chip, snapped to its step and kept on its line. */
export declare function axisSnap(board: Pick<Workshop, 'axis' | 'behaviour'>, value: number): number;
/** The axis board's structure: null when it holds, otherwise the sentence (validateWorkshop asks it after reading). */
export declare function validateAxis(board: Workshop): string | null;
/** What one rule says: the caption, the refusal, the note's line, the loop's caption. Generated, never stored. */
export declare function axisRuleSentence(rule: Rule, board: Workshop): string;
/**
 * Whether `after` keeps the rules of `before` for every chip that moved: an anchor stays put; a chip on its own row is
 * alone there; a value sits on the snap step; a range is within its width. Chips closer than axisSpacing land, with
 * a warning. One rule named per refusal; a rule that only warns lets the chip land and says its sentence.
 */
export declare function checkAxis(before: Workshop, after: Workshop): BehaviourVerdict;
export declare const axisFamily: RuleFamily;
/** The board with one chip placed at `at` (snapped, on its line and row), or back in the tray (at null). */
export declare function axisPlace(board: Workshop, cardId: string, at: number | null, row?: string): Workshop;
/** The board with a range chip's ends set (in order, snapped, on the line). */
export declare function axisSetRange(board: Workshop, cardId: string, lo: number, hi: number): Workshop;
/**
 * A learner's answer from the board they see: the chips they placed as values (a range board's as ranges), anchors
 * left out. What the host sends to learn.respond (QuizResponse).
 */
export declare function axisResponse(board: Workshop): QuizResponse;
/** Whether this person has placed every answer chip (a reveal after all-placed, a tally after an answer). */
export declare function axisAnswered(board: Workshop): boolean;
/** The axis board's part of the one gate (see kinds.ts). */
export declare const axisRules: BusinessBoardRules;
/** A timeline: era 1 of modern AI, six moments to place, one anchor. */
export declare function timelineSample(): Workshop;
/** An estimate on a log line: how big was GPT-3, with GPT-2's size as an anchor. */
export declare function estimateSample(): Workshop;
/** A spectrum: where do you stand, and where does the room stand. */
export declare function spectrumSample(): Workshop;
export declare const axisSamples: {
    timeline: typeof timelineSample;
    estimate: typeof estimateSample;
    spectrum: typeof spectrumSample;
};
/** What add_component takes for each axis kind (chat, MCP and exec). */
export type AxisComponentInput = {
    kind: 'timeline';
    title: string;
    range: [number, number];
    unit: 'year' | 'month' | 'day';
    chips?: string[];
    rows?: string[];
} | {
    kind: 'estimate';
    title: string;
    scale: AxisScale;
    min: number;
    max: number;
    unit: AxisUnit;
    range?: boolean;
    anchors?: {
        label: string;
        at: number;
    }[];
} | {
    kind: 'spectrum';
    title: string;
    labels: [string, string];
};
/**
 * An estimate line's tick and snap step. A linear line of plain numbers with whole ends, whose tenth is not whole, ticks
 * on a whole divisor of its span near a tenth of it and snaps to whole numbers (4 to 32 characters: a tick every 2, a
 * step of 1), so a whole answer such as 16 can be placed exactly; without it the step is a tenth of a 2.8 tick and 16
 * is out of reach (16.04 at best). Any other line ticks every tenth of its span (a log line every power of ten) and
 * keeps the default step (axisStep).
 */
export declare function estimateLine(axis: {
    scale: AxisScale;
    min: number;
    max: number;
    unit: AxisUnit;
}): {
    tick: number;
    step?: number;
};
/**
 * The board add_component makes for a timeline, an estimate or a spectrum, from what a person or an agent said: a
 * title, the line's range and unit, and the chips (a timeline), or the scale and anchors (an estimate), or the words
 * at each end (a spectrum). Checked by the one gate before it is returned. Lowercase prose only in what it seeds.
 */
export declare function buildAxisComponent(input: AxisComponentInput): Workshop;
/** Where a value sits along a line `width` wide that starts `pad` in, in board units. */
export declare function axisX(board: Pick<Workshop, 'axis'>, value: number, width: number, pad: number): number;
/** The value a board x means on a line `width` wide that starts `pad` in (before snapping). */
export declare function axisValueOfX(board: Pick<Workshop, 'axis'>, x: number, width: number, pad: number): number;
/** The ticks a line draws: values with their words. A log line marks each power of ten; a linear one every tick. */
export declare function axisTicks(board: Pick<Workshop, 'axis'>): {
    at: number;
    text: string;
    major: boolean;
}[];
/**
 * The class's spread, as a histogram the host passes (Workshop.tally as distribution): `bins` equal slices of the line
 * (in its own scale), their counts, and the median. Each bar's box along a line `width` wide, `height` tall at most.
 */
export declare function axisHistogram(board: Workshop, width: number, pad: number, height: number): {
    x: number;
    w: number;
    h: number;
    n: number;
}[];
/**
 * How near a guess came, as the drift line is colored: within the key's full mark, its half mark, or off. The board's
 * accept and refuse inks (the app's dark canvas lifts them), so the truth reads in light and dark mode alike; a board
 * on a designed slate takes its own from its palette (the kit's axisInk).
 */
export declare const closenessInk: Readonly<{
    full: "var(--slatebox-board-accept, #1f7a5c)";
    half: "var(--slatebox-board-half, #b45309)";
    off: "var(--slatebox-board-refuse, #c2410c)";
}>;
export {};
