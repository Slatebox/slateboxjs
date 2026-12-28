// slateboxjs/workshops/learn: the round 2 boards' code (a ranking, a tree, a flow; a timeline, an estimate, a spectrum):
// the answer contract's reading and grading (quizResponse.ts), the ranking's and the flow's model (learnBoards.ts), an
// axis board's class spread (learnTally.ts), an axis's scale (axisScale.ts), the moments of motion their layers play
// (layerAnim.ts), and the learning rules' readers and lines (learnRuleBodies.ts, quizResponse.ts, learnTally.ts). Its own chunk,
// loaded with the rulebook (slateboxjs/workshops/behaviour), the rules and the axis boards, so a plain slate never
// downloads it; loading it plugs it into the model (learnHooks.ts), which reaches it only for one of these boards.
// It plugs into the one model a page loads (./workshop-model.mjs), so what the two share stays there, not in a chunk of its own.
import './model'
import { registerLearnModel } from './learnHooks'
import * as boards from './learnBoards'
import * as responses from './quizResponse'
import * as tallies from './learnTally'
import { animateOnce } from './layerAnim'
import * as ruleBodies from './learnRuleBodies'
import { axisFraction } from './axisScale'
import * as look from './studioLook'

export * from './learnBoards'
export * from './quizResponse'
export * from './learnTally'
export * from './layerAnim'
export * from './learnRuleBodies'
export * from './axisScale'

// (and the studio look, which every board made in it is drawn with: Workshop.look)
registerLearnModel({ ...boards, ...responses, ...tallies, ...ruleBodies, ...look, animateOnce, axisFraction })
