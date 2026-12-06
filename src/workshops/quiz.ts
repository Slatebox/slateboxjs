// Knowledge checks (Slatebox Learn): a board of plain columns whose cards are answer chips.
//
// A knowledge check is an ordinary board of columns with two things more, both data:
//   - `quiz` on the board: its questions, one per stage. Each stage names the columns that are its choices (A to D,
//     True and False), its ordered slots (1 to n) or its match targets, what each of those columns says on this
//     stage, and the cards that are its answer chips. One column is the tray: a chip there is not answered yet.
//   - one `answer` rule in its rulebook (behaviour.ts): how each question is graded (single, multi, true/false,
//     order, match or sort), an explanation, and keyRef, the name its answer is kept under. Never the answer itself.
//
// The answers live apart from the board, in the app's key store: a board is read by everyone who can open the slate
// (the live document, exports, the library, versions), so it never holds a correct column. Grading compares ids
// only (which card is in which column), never a card's words. A learner's placements are their own: the server keeps
// them and the board as everyone sees it is never moved by an attempt (applyPlacements draws the learner's view).
//
// Round 2 (the answer contract): a board can be answered by more than chips in columns. A learner's answer is a
// QuizResponse, a tagged union (placements, values on an axis, ranges, an order, parents in a tree, and wave B's
// edges, points, flags and routes), read against the board by readResponse and graded by gradeResponse. Bare
// placements (QuizPlacement[]) still read as { t: 'placements' }, so every stored answer and board keeps working.
import type { Workshop, WorkshopCard } from './model'
import { learnModel } from './learnHooks'

/** The classic types: chips in columns (a board of plain columns with a quiz). */
export type ClassicQuestionType = 'single' | 'multi' | 'truefalse' | 'order' | 'match' | 'sort'
/** Wave A of round 2: a timeline's chips (place), a number or range (estimate), a ranking, a tree's parents, a flow's slots. */
export type ResponseQuestionType = 'place' | 'estimate' | 'rank' | 'tree' | 'slot'
/** Wave B: declared so the contract is complete, refused until their boards land (chain, riskmap, spot, dial, scenario). */
export type LaterQuestionType = 'connect' | 'quadrant' | 'spot' | 'band' | 'route'
export type QuizQuestionType = ClassicQuestionType | ResponseQuestionType | LaterQuestionType
export const quizQuestionTypes: readonly ClassicQuestionType[] = ['single', 'multi', 'truefalse', 'order', 'match', 'sort']
export const responseQuestionTypes: readonly ResponseQuestionType[] = ['place', 'estimate', 'rank', 'tree', 'slot']
export const laterQuestionTypes: readonly LaterQuestionType[] = ['connect', 'quadrant', 'spot', 'band', 'route']
export const isClassic = (type: QuizQuestionType): type is ClassicQuestionType => (quizQuestionTypes as readonly string[]).includes(type)
export const isResponse = (type: QuizQuestionType): type is ResponseQuestionType => (responseQuestionTypes as readonly string[]).includes(type)

/** One question as the board shows it (its stage): the question, its columns with what each says here, and its answer chips. */
export interface QuizStage {
  qid: string
  prompt: string
  /** The columns that are this question's choices, slots (in order), targets or groups: 2 to 5, never the tray. */
  lanes: string[]
  /** What each of those columns says on this stage ("Ada Lovelace", "True", "1st"), in the same order. */
  labels?: string[]
  /** Its answer chips: one for single and true/false, one per column for multi and order, 1 to 6 for match, 2 to 8 for sort. */
  cards: string[]
}

export interface WorkshopQuiz {
  /** practice: the board may warn while a chip is placed; graded: it says nothing until the attempt is submitted. */
  mode: 'practice' | 'graded'
  /** The column chips start in: a chip there is not answered yet. */
  tray: string
  questions: QuizStage[]
}

/** A question's grading on the board's answer rule: its type, an explanation, and the name its answer is kept under. */
export interface AnswerQuestion { qid: string; type: QuizQuestionType; keyRef: string; explain?: string }

/**
 * One question's answer, as the key store keeps it (never on the board). A sort's is each chip's group, by card id
 * ({ lanes: { chip: column } }); a choose-all's is the columns to choose ({ lanes: [column] }).
 */
export type QuizKeyEntry = { lane: string } | { lanes: string[] } | { order: string[] } | { pairs: Record<string, string> } | { lanes: Record<string, string> }
  // Round 2: a timeline's true values per chip (and how near counts), an estimate's number (and how near), a tree's
  // parent per card, a flow's card per slot. A ranking's is { order } as an order question's.
  | PlaceKey | EstimateKey | { parent: Record<string, string | null> } | { slot: Record<string, string>; captions?: Record<string, string> }
/** A timeline's key: each chip's true value; within `full` of it earns the chip a point, within `half` half a point. */
export interface PlaceKey { at: Record<string, number>; tolerance?: { full: number; half: number } }
/**
 * An estimate's key: the true number, and how near counts. `abs` measures in the axis's unit; `ratio` relatively (on a
 * log axis the factor between them less 1, so 0.25 is "within a quarter either way"). A point within `full` earns 1,
 * within `half` 0.5. A range earns 1 when it holds the truth and is no wider than `full`, 0.5 when it holds it but is
 * wider, 0 when it misses.
 */
export interface EstimateKey { value: number; tolerance?: { kind: 'ratio' | 'abs'; full: number; half: number } }
/** A board's answers, by keyRef. */
export type QuizKey = Record<string, QuizKeyEntry>
/** Where a learner put one chip: its column, and its place in that column. */
export interface QuizPlacement { cardId: string; laneId: string; index: number }

export interface QuizQuestionResult {
  qid: string
  type: QuizQuestionType
  correct: boolean
  points: number
  max: number
  sentence: string
  /** Each placed chip of this question: right (true) or not (false). A chip left in the tray has no mark. */
  marks: Record<string, boolean>
  /** Round 2: the share of the question's points earned, 0 to 1 (a chip half a year off, a ranking two swaps away). */
  partial?: number
  /**
   * Round 2: what a reveal with truth draws for this learner once graded (the true spots, the right order, the expert
   * tree). The host sends it as release.truth; it is never on the board.
   */
  truth?: QuizTruth
}

/** How near a value came: within the key's full mark, its half mark, or off. */
export type QuizCloseness = 'full' | 'half' | 'off'
/** A graded question's truth, for the reveal's overlay (axis.ts draws `values`; the other boards draw theirs). */
export type QuizTruth =
  | { t: 'values'; at: Record<string, number>; close: Record<string, QuizCloseness> }
  | { t: 'order'; order: string[] }
  | { t: 'parents'; parent: Record<string, string | null> }
  | { t: 'slots'; slot: Record<string, string>; captions?: Record<string, string> }

/**
 * A learner's answer to a board, as one tagged union. Placements are the columns' (and a flow's slots, laneId = the
 * slot's station); values an axis's (a chip's year, an estimate's `guess`, a spectrum's `me`); ranges an estimate's in
 * range mode; order a ranking's; parents a tree's. Edges, points, flags and route are wave B's (chain, riskmap, spot,
 * scenario): declared here and refused until their boards land.
 */
export type QuizResponse =
  | { t: 'placements'; placements: QuizPlacement[] }
  | { t: 'values'; at: Record<string, number> }
  | { t: 'ranges'; at: Record<string, [number, number]> }
  | { t: 'order'; order: string[] }
  | { t: 'parents'; parent: Record<string, string | null> }
  | { t: 'edges'; edges: [string, string][] }
  | { t: 'points'; at: Record<string, { x: number; y: number }> }
  | { t: 'flags'; at: Record<string, string | null> }
  | { t: 'route'; path: string[] }
export const quizResponseTags: readonly QuizResponse['t'][] = ['placements', 'values', 'ranges', 'order', 'parents', 'edges', 'points', 'flags', 'route']
export interface QuizGrade { score: number; max: number; perQuestion: QuizQuestionResult[] }

export const quizLimits = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 })

const slug = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/
export const fail = (sentence: string): never => { throw new Error(sentence) }
export const rec = (value: unknown, sentence: string) => (value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : fail(sentence))
export const idOf = (value: unknown, sentence: string) => (typeof value === 'string' && slug.test(value) ? value : fail(sentence))
export function words(value: unknown, limit: number, what: string): string {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > limit) return fail(what + ' has 1 to ' + limit + ' characters.')
  if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(value)) return fail('Use plain text without control characters.')
  return value.trim()
}
export const only = (raw: Record<string, unknown>, keys: string[], what: string) => {
  const extra = Object.keys(raw).find(key => !keys.includes(key))
  if (extra) fail(what + ' does not take ' + extra + '.')
}

/**
 * A board's questions, read: every column and card they name is on the board, each chip answers one question, and
 * a question's columns are 2 to 5 of the board's, never the tray. Throws the sentence a person is given.
 */
export function readQuiz(input: unknown, laneIds: string[], cardIds: string[]): WorkshopQuiz {
  const raw = rec(input, 'A knowledge check’s questions are an object.')
  only(raw, ['mode', 'tray', 'questions'], 'A knowledge check')
  if (raw.mode !== 'practice' && raw.mode !== 'graded') fail('A knowledge check is for practice or graded.')
  const tray = idOf(raw.tray, 'Name the column answer chips start in.')
  if (!laneIds.includes(tray)) fail('The column answer chips start in is not on the board.')
  if (!Array.isArray(raw.questions) || raw.questions.length < 1 || raw.questions.length > quizLimits.questions) fail('A knowledge check has 1 to ' + quizLimits.questions + ' questions.')
  const chips = new Set<string>()
  const qids = new Set<string>()
  const questions = (raw.questions as unknown[]).map((item, n) => {
    const q = rec(item, 'A question is an object.')
    only(q, ['qid', 'prompt', 'lanes', 'labels', 'cards'], 'A question')
    const qid = idOf(q.qid, 'Question IDs are short alphanumeric slugs.')
    if (qids.has(qid)) fail('Each question has its own ID.')
    qids.add(qid)
    const prompt = words(q.prompt, quizLimits.prompt, 'Question ' + (n + 1))
    // One column is a ranking's (its ordered column) or a tree's (the tree): model.ts holds every other board to 2 or more.
    if (!Array.isArray(q.lanes) || q.lanes.length < 1 || q.lanes.length > quizLimits.columns) fail('Question ' + (n + 1) + ' has 2 to ' + quizLimits.columns + ' columns to answer in.')
    const lanes = (q.lanes as unknown[]).map(lane => idOf(lane, 'Name a question’s columns by their IDs.'))
    if (new Set(lanes).size !== lanes.length) fail('Question ' + (n + 1) + ' names each column once.')
    if (lanes.some(lane => !laneIds.includes(lane))) fail('Question ' + (n + 1) + ' names a column that is not on the board.')
    if (lanes.includes(tray)) fail('Answer chips start in ' + tray + ', so it is not a choice.')
    const stage: QuizStage = { qid, prompt, lanes, cards: [] }
    if (q.labels !== undefined) {
      if (!Array.isArray(q.labels) || q.labels.length !== lanes.length) fail('Question ' + (n + 1) + ' says what each of its columns says, one each.')
      stage.labels = (q.labels as unknown[]).map(label => words(label, quizLimits.label, 'A choice'))
    }
    // A sort takes the most chips (sortCards); readAnswerQuestions holds every other type to its own number.
    if (!Array.isArray(q.cards) || q.cards.length < 1 || q.cards.length > quizLimits.sortCards) fail('Question ' + (n + 1) + ' has 1 to ' + quizLimits.sortCards + ' answer chips.')
    stage.cards = (q.cards as unknown[]).map(card => {
      const cardId = idOf(card, 'Name a question’s answer chips by their IDs.')
      if (!cardIds.includes(cardId)) fail('Question ' + (n + 1) + ' names an answer chip that is not on the board.')
      if (chips.has(cardId)) fail('Each answer chip answers one question.')
      chips.add(cardId)
      return cardId
    })
    return stage
  })
  return { mode: raw.mode as WorkshopQuiz['mode'], tray, questions }
}

/** The answer rule's questions, read against the board's stages (quizResponse.ts, loaded with the rulebook). */
export const readAnswerQuestions = (input: unknown, board: AnyBoard): AnswerQuestion[] => learnModel().readAnswerQuestions(input, board)

/** One question's answer, checked against its stage (quizResponse.ts, loaded with the rulebook). Throws the sentence. */
export const readQuizKeyEntry = (stage: QuizStage, type: ClassicQuestionType, input: unknown): QuizKeyEntry => learnModel().readQuizKeyEntry(stage, type, input)

/** The board's answer rule, or null. */
export function quizAnswerRule(board: Pick<Workshop, 'behaviour'>): { id: string; questions: AnswerQuestion[] } | null {
  const rule = board.behaviour?.rules.find(item => item.kind === 'answer') as unknown as { id: string; questions: AnswerQuestion[] } | undefined
  return rule ?? null
}

/** A whole key, checked against the board (quizResponse.ts, loaded with the rulebook). Missing answers are left out. */
export const readQuizKey = (board: Workshop, input: unknown): QuizKey => learnModel().readQuizKey(board, input)

/**
 * A learner's placements, read against the board: each chip of a question, once, in the tray or one of that
 * question's own columns, at a whole place. Throws the sentence.
 */
export function readPlacements(board: Workshop, input: unknown): QuizPlacement[] {
  const quiz = board.quiz ?? fail('This board is not a knowledge check.')
  if (!Array.isArray(input) || input.length > 24) fail('Send up to 24 placements.')
  const seen = new Set<string>()
  return (input as unknown[]).map(item => {
    const raw = rec(item, 'A placement is an object.')
    only(raw, ['cardId', 'laneId', 'index'], 'A placement')
    const cardId = idOf(raw.cardId, 'A placement names a chip by its ID.')
    const laneId = idOf(raw.laneId, 'A placement names a column by its ID.')
    const stage = quiz.questions.find(q => q.cards.includes(cardId)) ?? fail('That chip is not an answer on this board.')
    if (seen.has(cardId)) fail('Place each chip once.')
    seen.add(cardId)
    if (laneId !== quiz.tray && !stage.lanes.includes(laneId)) fail('That chip answers question ' + (quiz.questions.indexOf(stage) + 1) + ': put it in one of its columns.')
    const index = raw.index === undefined ? 0 : raw.index
    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index > 24) fail('A placement’s place is a whole number from 0 to 24.')
    return { cardId, laneId, index: index as number }
  })
}

/**
 * The board as one learner sees it: their chips where they put them (in their order within a column), every other
 * card where the board has it. Pure: the board itself is never changed, and it is the board everyone else sees.
 */
export function applyPlacements(board: Workshop, placements: QuizPlacement[]): Workshop {
  const read = readPlacements(board, placements)
  const at = new Map(read.map(item => [item.cardId, item]))
  const moved = board.cards.map(card => (at.has(card.id) ? { ...card, laneId: at.get(card.id)!.laneId } : { ...card }))
  // Placed chips take their places in their columns; the rest keep the board's order.
  const rank = (card: WorkshopCard, i: number) => (at.has(card.id) ? at.get(card.id)!.index : 25 + i)
  const order = moved.map((card, i) => ({ card, i, r: rank(card, i) }))
  const cards = board.lanes.flatMap(lane => order.filter(item => item.card.laneId === lane.id).sort((a, b) => a.r - b.r || a.i - b.i).map(item => item.card))
  return { ...board, cards }
}

/** One question's stage, as a board to draw: its prompt as the title, its columns as this stage names them, its own chips. */
export function quizStageBoard(board: Workshop, qid: string): Workshop {
  const quiz = board.quiz ?? fail('This board is not a knowledge check.')
  const stage = quiz.questions.find(q => q.qid === qid) ?? fail('There is no question ' + qid + ' on this board.')
  const keep = new Set([quiz.tray, ...stage.lanes])
  const lanes = board.lanes.filter(lane => keep.has(lane.id)).map(lane => {
    const at = stage.lanes.indexOf(lane.id)
    return at >= 0 && stage.labels ? { ...lane, label: stage.labels[at] } : { ...lane }
  })
  const chips = new Set(stage.cards)
  // A board of its own, as validateWorkshop reads it: its quiz and its answer rule hold this question alone (the other
  // questions name columns and chips this board leaves out).
  const rule = quizAnswerRule(board)
  const behaviour = board.behaviour && rule
    ? { ...board.behaviour, rules: board.behaviour.rules.map(item => (item.id === rule.id ? { ...item, questions: rule.questions.filter(question => question.qid === qid) } : item)) }
    : board.behaviour
  return {
    ...board,
    title: stage.prompt.slice(0, 120),
    lanes,
    cards: board.cards.filter(card => chips.has(card.id)).map(card => ({ ...card })),
    quiz: { ...quiz, questions: [{ ...stage }] },
    ...(behaviour && { behaviour }),
  } as Workshop
}

export const count = (n: number, one: string, many = one + 's') => n + ' ' + (n === 1 ? one : many)

/**
 * Grade a learner's placements against the key. Ids only: which chip is in which column (and, for order, which slot).
 * Each question is worth its own points: single and true/false 1, multi one per choice judged (chosen or left), order
 * one per chip in its slot, match one per chip on its target, sort one per chip in its group. A question is correct when it earns all of them. The
 * sentence is made from the rule and its explanation; it never names the right answer, so trying again still teaches.
 */
export function gradeQuiz(board: Workshop, placements: QuizPlacement[], key: QuizKey): QuizGrade {
  return learnModel().gradeResponse(board, { t: 'placements', placements }, key)
}

/** "3 of 4": a grade as the board's control says it. */
export function quizScoreText(grade: Pick<QuizGrade, 'score' | 'max'>): string {
  return grade.score + ' of ' + grade.max
}

/** The result marks, drawn: a right chip gets a green ring and a check, a wrong one a red ring and a cross. */
export const quizMarkLook = Object.freeze({ right: { borderColor: '#2e7d32', borderWidth: 3, icon: '✓' }, wrong: { borderColor: '#c62828', borderWidth: 3, icon: '✗' } })

/**
 * A card's own name, without the result mark markQuizResults drew on it (its icon before the words, with its ring).
 * The mark is one learner's graded view, never the card's name: a chip picked up again after a grade is said as
 * "My guess moved to Not by itself", never "✗ My guess moved to …". A card whose words merely begin with the icon,
 * without the mark's ring, keeps them.
 */
export function unmarkedLabel(card: { label: string; look?: { borderColor?: string; borderWidth?: number } }): string {
  const label = card.label ?? ''
  for (const mark of [quizMarkLook.right, quizMarkLook.wrong]) {
    if (label.startsWith(mark.icon + ' ') && card.look?.borderColor === mark.borderColor && card.look?.borderWidth === mark.borderWidth) return label.slice(mark.icon.length + 1)
  }
  return label
}

/**
 * The learner's board with each placed chip's result: a ring color and an icon, through the card look every board
 * draws (card.look). Derived only, for the learner's own view: never saved.
 */
export function markQuizResults(board: Workshop, grade: QuizGrade): Workshop {
  const marks = new Map<string, boolean>()
  for (const question of grade.perQuestion) for (const [card, right] of Object.entries(question.marks)) marks.set(card, right)
  return {
    ...board,
    cards: board.cards.map(card => {
      if (!marks.has(card.id)) return card
      const mark = marks.get(card.id) ? quizMarkLook.right : quizMarkLook.wrong
      return { ...card, label: (mark.icon + ' ' + card.label).slice(0, 80), look: { ...card.look, borderColor: mark.borderColor, borderWidth: mark.borderWidth } }
    }),
  }
}

/** The rulebook's line for the answer rule, and its check of one move (quizResponse.ts, loaded with the rulebook). */
export const answerRuleSentence = (rule: { questions: AnswerQuestion[] }): string => learnModel().answerRuleSentence(rule)
export const answerRuleCheck = (before: Workshop, after: Workshop, move: { card: WorkshopCard; to: string }): { sentence: string } | null => learnModel().answerRuleCheck(before, after, move)

// ─── Round 2: the answer contract ──────────────────────────────────────────────────────────────────────────────────
// Its reading and grading are quizResponse.ts, which loads with the rulebook (learnHooks.ts), as the classic grading does:
// a plain slate's model carries only the names.

export type AnyBoard = Pick<Workshop, 'quiz'> & Partial<Pick<Workshop, 'kind' | 'axis' | 'nest' | 'lanes' | 'cards' | 'behaviour'>>
/** The cards an axis question places: every card but a locked anchor (axis.ts reuses the locked rule for those). */
export function axisAnswerCards(board: AnyBoard): string[] {
  const locked = new Set(board.behaviour?.rules.filter(rule => rule.kind === 'locked' && rule.on).flatMap(rule => (rule as unknown as { cards: string[] }).cards) ?? [])
  return (board.cards ?? []).map(card => card.id).filter(id => !locked.has(id))
}

/** A round 2 question's answer, checked against its board: only its own cards, slots and values on its axis (quizResponse.ts). */
export function readResponseKeyEntry(board: AnyBoard, question: AnswerQuestion, input: unknown): QuizKeyEntry {
  return learnModel().readResponseKeyEntry(board, question, input)
}

/** A learner's answer, read against the board (quizResponse.ts readResponse). Throws the sentence a person is given. */
export function readResponse(board: Workshop, input: unknown): QuizResponse {
  return learnModel().readResponse(board, input)
}

/** Grade a learner's answer against the key, ids and numbers only (quizResponse.ts, loaded with the rulebook). */
export function gradeResponse(board: Workshop, response: QuizResponse | QuizPlacement[], key: QuizKey): QuizGrade {
  return learnModel().gradeResponse(board, response, key)
}
