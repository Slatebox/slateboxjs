import type { Workshop, WorkshopCard } from './model';
import { type AnswerQuestion, type AnyBoard, type QuizGrade, type QuizKey, type QuizKeyEntry, type QuizPlacement, type QuizResponse, type ClassicQuestionType, type QuizStage } from './quiz';
/** The answer rule's questions, read against the board's stages (behaviour.ts calls it for an `answer` rule). */
export declare function readAnswerQuestions(input: unknown, board: AnyBoard): AnswerQuestion[];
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
/**
 * An answer rule of round 2's types, read: one question (a timeline, an estimate, a ranking, a tree or a flow is one
 * question on its own board), a type the board can take, and its answer kept apart under keyRef. Wave B's types are
 * named and refused until their boards land.
 */
export declare function readResponseQuestions(input: unknown[], board: AnyBoard): AnswerQuestion[];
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
/** One question's answer, checked against its stage: only its own columns and chips. Throws the sentence. */
export declare function readQuizKeyEntry(stage: QuizStage, type: ClassicQuestionType, input: unknown): QuizKeyEntry;
/** A whole key, checked against the board: every answer under a keyRef the answer rule names. Missing ones are left out. */
export declare function readQuizKey(board: Workshop, input: unknown): QuizKey;
/** The classic grading of chips in columns (gradeQuiz's): gradeResponse calls it for placements on a quiz. */
export declare function gradePlacements(board: Workshop, placements: QuizPlacement[], key: QuizKey): QuizGrade;
