import type { Workshop, WorkshopCard } from './model';
/** The classic types: chips in columns (a board of plain columns with a quiz). */
export type ClassicQuestionType = 'single' | 'multi' | 'truefalse' | 'order' | 'match' | 'sort';
/** Wave A of round 2: a timeline's chips (place), a number or range (estimate), a ranking, a tree's parents, a flow's slots. */
export type ResponseQuestionType = 'place' | 'estimate' | 'rank' | 'tree' | 'slot';
/** Wave B: declared so the contract is complete, refused until their boards land (chain, riskmap, spot, dial, scenario). */
export type LaterQuestionType = 'connect' | 'quadrant' | 'spot' | 'band' | 'route';
export type QuizQuestionType = ClassicQuestionType | ResponseQuestionType | LaterQuestionType;
export declare const quizQuestionTypes: readonly ClassicQuestionType[];
export declare const responseQuestionTypes: readonly ResponseQuestionType[];
export declare const laterQuestionTypes: readonly LaterQuestionType[];
/** One question as the board shows it (its stage): the question, its columns with what each says here, and its answer chips. */
export interface QuizStage {
    qid: string;
    prompt: string;
    /** The columns that are this question's choices, slots (in order), targets or groups: 2 to 5, never the tray. */
    lanes: string[];
    /** What each of those columns says on this stage ("Ada Lovelace", "True", "1st"), in the same order. */
    labels?: string[];
    /** Its answer chips: one for single and true/false, one per column for multi and order, 1 to 6 for match, 2 to 8 for sort. */
    cards: string[];
}
export interface WorkshopQuiz {
    /** practice: the board may warn while a chip is placed; graded: it says nothing until the attempt is submitted. */
    mode: 'practice' | 'graded';
    /** The column chips start in: a chip there is not answered yet. */
    tray: string;
    questions: QuizStage[];
}
/** A question's grading on the board's answer rule: its type, an explanation, and the name its answer is kept under. */
export interface AnswerQuestion {
    qid: string;
    type: QuizQuestionType;
    keyRef: string;
    explain?: string;
}
/**
 * One question's answer, as the key store keeps it (never on the board). A sort's is each chip's group, by card id
 * ({ lanes: { chip: column } }); a choose-all's is the columns to choose ({ lanes: [column] }).
 */
export type QuizKeyEntry = {
    lane: string;
} | {
    lanes: string[];
} | {
    order: string[];
} | {
    pairs: Record<string, string>;
} | {
    lanes: Record<string, string>;
} | PlaceKey | EstimateKey | {
    parent: Record<string, string | null>;
} | {
    slot: Record<string, string>;
    captions?: Record<string, string>;
};
/** A timeline's key: each chip's true value; within `full` of it earns the chip a point, within `half` half a point. */
export interface PlaceKey {
    at: Record<string, number>;
    tolerance?: {
        full: number;
        half: number;
    };
}
/**
 * An estimate's key: the true number, and how near counts. `abs` measures in the axis's unit; `ratio` relatively (on a
 * log axis the factor between them less 1, so 0.25 is "within a quarter either way"). A point within `full` earns 1,
 * within `half` 0.5. A range earns 1 when it holds the truth and is no wider than `full`, 0.5 when it holds it but is
 * wider, 0 when it misses.
 */
export interface EstimateKey {
    value: number;
    tolerance?: {
        kind: 'ratio' | 'abs';
        full: number;
        half: number;
    };
}
/** A board's answers, by keyRef. */
export type QuizKey = Record<string, QuizKeyEntry>;
/** Where a learner put one chip: its column, and its place in that column. */
export interface QuizPlacement {
    cardId: string;
    laneId: string;
    index: number;
}
export interface QuizQuestionResult {
    qid: string;
    type: QuizQuestionType;
    correct: boolean;
    points: number;
    max: number;
    sentence: string;
    /** Each placed chip of this question: right (true) or not (false). A chip left in the tray has no mark. */
    marks: Record<string, boolean>;
    /** Round 2: the share of the question's points earned, 0 to 1 (a chip half a year off, a ranking two swaps away). */
    partial?: number;
    /**
     * Round 2: what a reveal with truth draws for this learner once graded (the true spots, the right order, the expert
     * tree). The host sends it as release.truth; it is never on the board.
     */
    truth?: QuizTruth;
}
/** How near a value came: within the key's full mark, its half mark, or off. */
export type QuizCloseness = 'full' | 'half' | 'off';
/** A graded question's truth, for the reveal's overlay (axis.ts draws `values`; the other boards draw theirs). */
export type QuizTruth = {
    t: 'values';
    at: Record<string, number>;
    close: Record<string, QuizCloseness>;
} | {
    t: 'order';
    order: string[];
} | {
    t: 'parents';
    parent: Record<string, string | null>;
} | {
    t: 'slots';
    slot: Record<string, string>;
    captions?: Record<string, string>;
};
/**
 * A learner's answer to a board, as one tagged union. Placements are the columns' (and a flow's slots, laneId = the
 * slot's station); values an axis's (a chip's year, an estimate's `guess`, a spectrum's `me`); ranges an estimate's in
 * range mode; order a ranking's; parents a tree's. Edges, points, flags and route are wave B's (chain, riskmap, spot,
 * scenario): declared here and refused until their boards land.
 */
export type QuizResponse = {
    t: 'placements';
    placements: QuizPlacement[];
} | {
    t: 'values';
    at: Record<string, number>;
} | {
    t: 'ranges';
    at: Record<string, [number, number]>;
} | {
    t: 'order';
    order: string[];
} | {
    t: 'parents';
    parent: Record<string, string | null>;
} | {
    t: 'edges';
    edges: [string, string][];
} | {
    t: 'points';
    at: Record<string, {
        x: number;
        y: number;
    }>;
} | {
    t: 'flags';
    at: Record<string, string | null>;
} | {
    t: 'route';
    path: string[];
};
export declare const quizResponseTags: readonly QuizResponse['t'][];
export interface QuizGrade {
    score: number;
    max: number;
    perQuestion: QuizQuestionResult[];
}
export declare const quizLimits: Readonly<{
    questions: 12;
    prompt: 300;
    explain: 300;
    label: 60;
    matchCards: 6;
    sortCards: 8;
    columns: 5;
}>;
/**
 * A board's questions, read: every column and card they name is on the board, each chip answers one question, and
 * a question's columns are 2 to 5 of the board's, never the tray. Throws the sentence a person is given.
 */
export declare function readQuiz(input: unknown, laneIds: string[], cardIds: string[]): WorkshopQuiz;
/** The answer rule's questions, read against the board's stages (behaviour.ts calls it for an `answer` rule). */
export declare function readAnswerQuestions(input: unknown, board: Pick<Workshop, 'quiz'> & Partial<Pick<Workshop, 'kind' | 'axis' | 'nest' | 'lanes' | 'cards'>>): AnswerQuestion[];
/** One question's answer, checked against its stage: only its own columns and chips. Throws the sentence. */
export declare function readQuizKeyEntry(stage: QuizStage, type: ClassicQuestionType, input: unknown): QuizKeyEntry;
/** The board's answer rule, or null. */
export declare function quizAnswerRule(board: Pick<Workshop, 'behaviour'>): {
    id: string;
    questions: AnswerQuestion[];
} | null;
/** A whole key, checked against the board: every answer under a keyRef the answer rule names. Missing ones are left out. */
export declare function readQuizKey(board: Workshop, input: unknown): QuizKey;
/**
 * A learner's placements, read against the board: each chip of a question, once, in the tray or one of that
 * question's own columns, at a whole place. Throws the sentence.
 */
export declare function readPlacements(board: Workshop, input: unknown): QuizPlacement[];
/**
 * The board as one learner sees it: their chips where they put them (in their order within a column), every other
 * card where the board has it. Pure: the board itself is never changed, and it is the board everyone else sees.
 */
export declare function applyPlacements(board: Workshop, placements: QuizPlacement[]): Workshop;
/** One question's stage, as a board to draw: its prompt as the title, its columns as this stage names them, its own chips. */
export declare function quizStageBoard(board: Workshop, qid: string): Workshop;
/**
 * Grade a learner's placements against the key. Ids only: which chip is in which column (and, for order, which slot).
 * Each question is worth its own points: single and true/false 1, multi one per choice judged (chosen or left), order
 * one per chip in its slot, match one per chip on its target, sort one per chip in its group. A question is correct when it earns all of them. The
 * sentence is made from the rule and its explanation; it never names the right answer, so trying again still teaches.
 */
export declare function gradeQuiz(board: Workshop, placements: QuizPlacement[], key: QuizKey): QuizGrade;
/** "3 of 4": a grade as the board's control says it. */
export declare function quizScoreText(grade: Pick<QuizGrade, 'score' | 'max'>): string;
/** The result marks, drawn: a right chip gets a green ring and a check, a wrong one a red ring and a cross. */
export declare const quizMarkLook: Readonly<{
    right: {
        borderColor: string;
        borderWidth: number;
        icon: string;
    };
    wrong: {
        borderColor: string;
        borderWidth: number;
        icon: string;
    };
}>;
/**
 * The learner's board with each placed chip's result: a ring color and an icon, through the card look every board
 * draws (card.look). Derived only, for the learner's own view: never saved.
 */
export declare function markQuizResults(board: Workshop, grade: QuizGrade): Workshop;
/** The rulebook's line for the answer rule: what it grades, never the answers. */
export declare function answerRuleSentence(rule: {
    questions: AnswerQuestion[];
}): string;
/**
 * The answer rule's check of one move: while practicing, a warning when a chip goes to a column that is not one of
 * its question's own, or to an order or match slot another chip of that question already holds. Graded: nothing.
 * It never refuses (its severity is always warn).
 */
export declare function answerRuleCheck(before: Workshop, after: Workshop, move: {
    card: WorkshopCard;
    to: string;
}): {
    sentence: string;
} | null;
type AnyBoard = Pick<Workshop, 'quiz'> & Partial<Pick<Workshop, 'kind' | 'axis' | 'nest' | 'lanes' | 'cards' | 'behaviour'>>;
/** The cards an axis question places: every card but a locked anchor (axis.ts reuses the locked rule for those). */
export declare function axisAnswerCards(board: AnyBoard): string[];
/** A round 2 question's answer, checked against its board: only its own cards, slots and values on its axis. */
export declare function readResponseKeyEntry(board: AnyBoard, question: AnswerQuestion, input: unknown): QuizKeyEntry;
/**
 * A learner's answer, read against the board: the ids it names are on the board, its numbers on the board's axis, a
 * range's ends in order and within the board's rangeWidth, a tree with no loops. A bare list of placements (the
 * stored shape before round 2) reads as { t: 'placements' }. Wave B's answers are refused until their boards land.
 * Throws the sentence a person is given.
 */
export declare function readResponse(board: Workshop, input: unknown): QuizResponse;
/**
 * Grade a learner's answer against the key. Ids and numbers only, never words. Placements on a quiz are graded as
 * they always were (gradeQuiz). Round 2's questions each earn partial credit: a timeline 1 per chip within the full
 * mark and 0.5 within the half mark; an estimate 1, 0.5 or 0 (a range by whether it holds the truth and how wide it
 * is); a ranking n less its Kendall-tau distance in share of pairs; a tree 1 per card under its parent and 0.5 under
 * the right grandparent; a flow 1 per slot. Each result carries `partial` (0..1) and `truth` (for the reveal). The
 * sentence never names the right answer.
 */
export declare function gradeResponse(board: Workshop, response: QuizResponse | QuizPlacement[], key: QuizKey): QuizGrade;
/** Kendall-tau distance: the pairs of `truth` the learner put the other way round (a card they left out loses its pairs). */
export declare function kendallTauDistance(order: string[], truth: string[]): number;
export {};
