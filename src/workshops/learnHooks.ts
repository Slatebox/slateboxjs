// The model's door to code that loads with the rulebook (learnModel.ts, its own chunk: slateboxjs/workshops/learn):
// the round 2 boards' (a ranking, a tree, a flow, an axis board), and the learning rules' readers and lines. Every such
// board has rules, and the gate reads no board with rules before the rulebook (and so this code) has loaded. A board made
// in the studio look (Workshop.look, studioLook.ts) is drawn by this code too, with or without rules.
import type { Workshop, WorkshopCard } from './model'

type LearnModel = typeof import('./learnBoards') & typeof import('./quizResponse') & typeof import('./learnTally') & Pick<typeof import('./layerAnim'), 'animateOnce'> &
  typeof import('./learnRuleBodies') & Pick<typeof import('./axisScale'), 'axisFraction'> & typeof import('./studioLook')
let code: LearnModel | null = null

/** Plug the code in (learnModel.ts does, once, as it loads). */
export function registerLearnModel(given: LearnModel): void {
  code = given
}

/** Whether it has loaded here. */
export const learnModelLoaded = (): boolean => code !== null

/** The code that loads with the rulebook. Throws while it has not loaded. */
export function learnModel(): LearnModel {
  if (!code) throw new Error('Load slateboxjs/workshops/behaviour first: this board needs its rules.')
  return code
}

export const pipelineLimits = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 })

/** Whether a board is a pipeline: a map that is a knowledge check (its stations are slots for its chips). */
export function isPipeline(board: Pick<Workshop, 'lanes' | 'quiz'>): boolean {
  return Boolean(board.quiz && board.lanes.some(lane => lane.station))
}

/** Whether a card is free of a map's paths: one made from a note, or a pipeline’s chip (its slots take it in any order). */
export function freeOfPaths(board: Pick<Workshop, 'lanes' | 'quiz'>, card: Pick<WorkshopCard, 'id' | 'free'>): boolean {
  return Boolean(card.free) || (isPipeline(board) && board.quiz!.questions.some(question => question.cards.includes(card.id)))
}
