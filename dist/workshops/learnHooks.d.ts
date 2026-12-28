import type { Workshop, WorkshopCard } from './model';
type LearnModel = typeof import('./learnBoards') & typeof import('./quizResponse') & typeof import('./learnTally') & Pick<typeof import('./layerAnim'), 'animateOnce'> & typeof import('./learnRuleBodies') & Pick<typeof import('./axisScale'), 'axisFraction'> & typeof import('./studioLook');
/** Plug the code in (learnModel.ts does, once, as it loads). */
export declare function registerLearnModel(given: LearnModel): void;
/** Whether it has loaded here. */
export declare const learnModelLoaded: () => boolean;
/** The code that loads with the rulebook. Throws while it has not loaded. */
export declare function learnModel(): LearnModel;
export declare const pipelineLimits: Readonly<{
    slots: 6;
    columns: 6;
    pieces: 10;
    caption: 160;
}>;
/** Whether a board is a pipeline: a map that is a knowledge check (its stations are slots for its chips). */
export declare function isPipeline(board: Pick<Workshop, 'lanes' | 'quiz'>): boolean;
/** Whether a card is free of a map's paths: one made from a note, or a pipeline’s chip (its slots take it in any order). */
export declare function freeOfPaths(board: Pick<Workshop, 'lanes' | 'quiz'>, card: Pick<WorkshopCard, 'id' | 'free'>): boolean;
export {};
