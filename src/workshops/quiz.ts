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
import { axisDistance, type AxisNumbers } from './axisScale'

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
const isClassic = (type: QuizQuestionType): type is ClassicQuestionType => (quizQuestionTypes as readonly string[]).includes(type)
const isResponse = (type: QuizQuestionType): type is ResponseQuestionType => (responseQuestionTypes as readonly string[]).includes(type)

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
const fail = (sentence: string): never => { throw new Error(sentence) }
const rec = (value: unknown, sentence: string) => (value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : fail(sentence))
const idOf = (value: unknown, sentence: string) => (typeof value === 'string' && slug.test(value) ? value : fail(sentence))
function words(value: unknown, limit: number, what: string): string {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > limit) return fail(what + ' has 1 to ' + limit + ' characters.')
  if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(value)) return fail('Use plain text without control characters.')
  return value.trim()
}
const only = (raw: Record<string, unknown>, keys: string[], what: string) => {
  const extra = Object.keys(raw).find(key => !keys.includes(key))
  if (extra) fail(what + ' does not take ' + extra + '.')
}
const ordinal = (n: number) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th')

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

/** The answer rule's questions, read against the board's stages (behaviour.ts calls it for an `answer` rule). */
export function readAnswerQuestions(input: unknown, board: Pick<Workshop, 'quiz'> & Partial<Pick<Workshop, 'kind' | 'axis' | 'nest' | 'lanes' | 'cards'>>): AnswerQuestion[] {
  const named = Array.isArray(input) ? (input as unknown[]).map(item => (item && typeof item === 'object' ? (item as { type?: unknown }).type : undefined)) : []
  if (named.some(type => typeof type === 'string' && !isClassic(type as QuizQuestionType) && (isResponse(type as QuizQuestionType) || (laterQuestionTypes as readonly string[]).includes(type)))) {
    return readResponseQuestions(input as unknown[], board)
  }
  const quiz = board.quiz ?? fail('Make the board a knowledge check first: it needs its questions.')
  if (!Array.isArray(input) || input.length < 1 || input.length > quizLimits.questions) fail('An answer rule grades 1 to ' + quizLimits.questions + ' questions.')
  const qids = new Set<string>(), refs = new Set<string>()
  return (input as unknown[]).map(item => {
    const q = rec(item, 'A question is an object.')
    // The answer is never on the board: the app keeps it apart (its key store), under keyRef.
    if (['key', 'answer', 'answers', 'correct', 'lane', 'lanes', 'order', 'pairs'].some(key => key in q)) {
      fail('A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store.')
    }
    only(q, ['qid', 'type', 'keyRef', 'explain'], 'A question')
    const qid = idOf(q.qid, 'Question IDs are short alphanumeric slugs.')
    if (qids.has(qid)) fail('The answer rule grades each question once.')
    qids.add(qid)
    const stage = quiz.questions.find(item => item.qid === qid) ?? fail('There is no question ' + qid + ' on this board.')
    const n = quiz.questions.indexOf(stage) + 1
    if (!isClassic(q.type as QuizQuestionType)) fail('A question is single, multi, truefalse, order, match or sort, or place, estimate, rank, tree or slot.')
    const type = q.type as ClassicQuestionType
    const chips = stage.cards.length, columns = stage.lanes.length
    if (columns < 2) fail('Question ' + n + ' has 2 to ' + quizLimits.columns + ' columns to answer in.')
    if ((type === 'single' || type === 'truefalse') && chips !== 1) fail('Question ' + n + ' takes one answer, so it has one answer chip.')
    if (type === 'truefalse' && columns !== 2) fail('Question ' + n + ' is true or false, so it has two columns.')
    if ((type === 'multi' || type === 'order') && chips !== columns) fail('Question ' + n + ' has one answer chip for each of its ' + columns + ' columns.')
    if (type === 'match' && chips > quizLimits.matchCards) fail('Question ' + n + ' matches 1 to ' + quizLimits.matchCards + ' chips.')
    if (type === 'sort' && (chips < 2 || chips > quizLimits.sortCards)) fail('Question ' + n + ' sorts 2 to ' + quizLimits.sortCards + ' chips into its columns.')
    if (type !== 'sort' && type !== 'single' && type !== 'multi' && columns > 4) fail('Question ' + n + ' has 2 to 4 columns to answer in.')
    const keyRef = idOf(q.keyRef, 'Name where a question’s answer is kept with a short slug.')
    if (refs.has(keyRef)) fail('Each question keeps its answer under its own name.')
    refs.add(keyRef)
    const out: AnswerQuestion = { qid, type, keyRef }
    if (q.explain !== undefined) out.explain = words(q.explain, quizLimits.explain, 'An explanation')
    return out
  })
}

/** One question's answer, checked against its stage: only its own columns and chips. Throws the sentence. */
export function readQuizKeyEntry(stage: QuizStage, type: ClassicQuestionType, input: unknown): QuizKeyEntry {
  const raw = rec(input, 'An answer is an object.')
  const lane = (value: unknown) => (typeof value === 'string' && stage.lanes.includes(value) ? value : fail('An answer names one of the question’s own columns.'))
  const card = (value: unknown) => (typeof value === 'string' && stage.cards.includes(value) ? value : fail('An answer names the question’s own answer chips.'))
  if (type === 'single' || type === 'truefalse') {
    only(raw, ['lane'], 'This answer')
    return { lane: lane(raw.lane) }
  }
  if (type === 'multi') {
    only(raw, ['lanes'], 'This answer')
    if (!Array.isArray(raw.lanes) || raw.lanes.length < 1 || raw.lanes.length > stage.lanes.length) fail('A choose-all answer names 1 to ' + stage.lanes.length + ' columns.')
    const lanes = (raw.lanes as unknown[]).map(lane)
    if (new Set(lanes).size !== lanes.length) fail('Name each column once.')
    return { lanes }
  }
  if (type === 'order') {
    only(raw, ['order'], 'This answer')
    if (!Array.isArray(raw.order) || raw.order.length !== stage.cards.length) fail('An order answer lists every chip once, first to last.')
    const order = (raw.order as unknown[]).map(card)
    if (new Set(order).size !== order.length) fail('An order answer lists every chip once, first to last.')
    return { order }
  }
  if (type === 'sort') {
    only(raw, ['lanes'], 'This answer')
    const groups = rec(raw.lanes, 'A sort answer puts every chip in one of the question’s columns.')
    if (Object.keys(groups).length !== stage.cards.length) fail('A sort answer puts every chip in one of the question’s columns.')
    const out: Record<string, string> = {}
    for (const [cardId, laneId] of Object.entries(groups)) out[card(cardId)] = lane(laneId)
    return { lanes: out }
  }
  only(raw, ['pairs'], 'This answer')
  const pairs = rec(raw.pairs, 'A match answer pairs every chip with a column.')
  if (Object.keys(pairs).length !== stage.cards.length) fail('A match answer pairs every chip with a column.')
  const out: Record<string, string> = {}
  for (const [cardId, laneId] of Object.entries(pairs)) out[card(cardId)] = lane(laneId)
  return { pairs: out }
}

/** The board's answer rule, or null. */
export function quizAnswerRule(board: Pick<Workshop, 'behaviour'>): { id: string; questions: AnswerQuestion[] } | null {
  const rule = board.behaviour?.rules.find(item => item.kind === 'answer') as unknown as { id: string; questions: AnswerQuestion[] } | undefined
  return rule ?? null
}

/** A whole key, checked against the board: every answer under a keyRef the answer rule names. Missing ones are left out. */
export function readQuizKey(board: Workshop, input: unknown): QuizKey {
  const raw = rec(input, 'The answers are an object, by keyRef.')
  const rule = quizAnswerRule(board) ?? fail('This board is not a knowledge check: it has no answer rule.')
  const out: QuizKey = {}
  for (const [keyRef, entry] of Object.entries(raw)) {
    const question = rule.questions.find(item => item.keyRef === keyRef) ?? fail('No question on this board keeps its answer under ' + keyRef + '.')
    if (!isClassic(question.type)) { out[keyRef] = readResponseKeyEntry(board, question, entry); continue }
    const stage = board.quiz!.questions.find(item => item.qid === question.qid)!
    out[keyRef] = readQuizKeyEntry(stage, question.type, entry)
  }
  return out
}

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

const count = (n: number, one: string, many = one + 's') => n + ' ' + (n === 1 ? one : many)

/**
 * Grade a learner's placements against the key. Ids only: which chip is in which column (and, for order, which slot).
 * Each question is worth its own points: single and true/false 1, multi one per choice judged (chosen or left), order
 * one per chip in its slot, match one per chip on its target, sort one per chip in its group. A question is correct when it earns all of them. The
 * sentence is made from the rule and its explanation; it never names the right answer, so trying again still teaches.
 */
export function gradeQuiz(board: Workshop, placements: QuizPlacement[], key: QuizKey): QuizGrade {
  return gradeResponse(board, { t: 'placements', placements }, key)
}

/** The classic grading of chips in columns (gradeQuiz's, unchanged): gradeResponse calls it for placements on a quiz. */
function gradePlacements(board: Workshop, placements: QuizPlacement[], key: QuizKey): QuizGrade {
  const quiz = board.quiz ?? fail('This board is not a knowledge check.')
  const rule = quizAnswerRule(board) ?? fail('This board is not a knowledge check: it has no answer rule.')
  const read = readPlacements(board, placements)
  const where = new Map(read.filter(item => item.laneId !== quiz.tray).map(item => [item.cardId, item.laneId]))
  const perQuestion = rule.questions.map(question => {
    const stage = quiz.questions.find(item => item.qid === question.qid)!
    const n = quiz.questions.indexOf(stage) + 1
    const entry = key[question.keyRef] ?? fail('Question ' + n + ' has no answer kept yet. Ask an editor to set it.')
    if (!isClassic(question.type)) fail('Question ' + n + ' is answered on its own board, not with chips in columns.')
    const answer = readQuizKeyEntry(stage, question.type as ClassicQuestionType, entry)
    const marks: Record<string, boolean> = {}
    let points = 0, max = 1, note = ''
    const placed = stage.cards.filter(card => where.has(card))
    if (question.type === 'single' || question.type === 'truefalse') {
      const lane = (answer as { lane: string }).lane
      for (const card of placed) marks[card] = where.get(card) === lane
      points = placed.length && marks[placed[0]] ? 1 : 0
      if (!placed.length) note = 'No answer yet.'
    } else if (question.type === 'multi') {
      const right = new Set((answer as { lanes: string[] }).lanes)
      const chosen = new Set(placed.map(card => where.get(card)!))
      max = stage.lanes.length
      points = stage.lanes.filter(lane => chosen.has(lane) === right.has(lane)).length
      for (const card of placed) marks[card] = right.has(where.get(card)!)
      const missed = [...right].filter(lane => !chosen.has(lane)).length
      const wrong = [...chosen].filter(lane => !right.has(lane)).length
      if (points < max) note = [wrong && count(wrong, 'choice') + ' should not be chosen', missed && count(missed, 'more choice') + ' to choose'].filter(Boolean).join(', ') + '.'
    } else if (question.type === 'order') {
      const order = (answer as { order: string[] }).order
      max = order.length
      order.forEach((card, slot) => {
        if (!where.has(card)) return
        marks[card] = where.get(card) === stage.lanes[slot]
        if (marks[card]) points += 1
      })
      if (points < max) note = count(points, 'chip') + ' of ' + max + ' in the right place.'
    } else if (question.type === 'sort') {
      // One point per chip in its own group; several chips share a column.
      const groups = (answer as { lanes: Record<string, string> }).lanes
      max = stage.cards.length
      for (const card of stage.cards) {
        if (!where.has(card)) continue
        marks[card] = where.get(card) === groups[card]
        if (marks[card]) points += 1
      }
      if (points < max) note = count(points, 'chip') + ' of ' + max + ' sorted right.'
    } else {
      const pairs = (answer as { pairs: Record<string, string> }).pairs
      max = stage.cards.length
      for (const card of stage.cards) {
        if (!where.has(card)) continue
        marks[card] = where.get(card) === pairs[card]
        if (marks[card]) points += 1
      }
      if (points < max) note = count(points, 'match', 'matches') + ' of ' + max + ' right.'
    }
    const correct = points === max
    const sentence = [correct ? 'Question ' + n + ': right.' : 'Question ' + n + ': not quite. ' + note, question.explain ?? ''].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
    return { qid: question.qid, type: question.type, correct, points, max, sentence, marks }
  })
  return { score: perQuestion.reduce((sum, q) => sum + q.points, 0), max: perQuestion.reduce((sum, q) => sum + q.max, 0), perQuestion }
}

/** "3 of 4": a grade as the board's control says it. */
export function quizScoreText(grade: Pick<QuizGrade, 'score' | 'max'>): string {
  return grade.score + ' of ' + grade.max
}

/** The result marks, drawn: a right chip gets a green ring and a check, a wrong one a red ring and a cross. */
export const quizMarkLook = Object.freeze({ right: { borderColor: '#2e7d32', borderWidth: 3, icon: '✓' }, wrong: { borderColor: '#c62828', borderWidth: 3, icon: '✗' } })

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

/** The rulebook's line for the answer rule: what it grades, never the answers. */
export function answerRuleSentence(rule: { questions: AnswerQuestion[] }): string {
  return 'Grades ' + count(rule.questions.length, 'question') + '. The answers are kept apart from the board.'
}

/**
 * The answer rule's check of one move: while practicing, a warning when a chip goes to a column that is not one of
 * its question's own, or to an order or match slot another chip of that question already holds. Graded: nothing.
 * It never refuses (its severity is always warn).
 */
export function answerRuleCheck(before: Workshop, after: Workshop, move: { card: WorkshopCard; to: string }): { sentence: string } | null {
  const quiz = before.quiz
  if (!quiz || quiz.mode !== 'practice' || move.to === quiz.tray) return null
  const stage = quiz.questions.find(q => q.cards.includes(move.card.id))
  if (!stage) return null
  const n = quiz.questions.indexOf(stage) + 1
  const at = stage.lanes.indexOf(move.to)
  if (at < 0) return { sentence: 'That chip answers question ' + n + '. Put it in one of its own columns.' }
  const name = stage.labels?.[at] ?? before.lanes.find(lane => lane.id === move.to)?.label ?? ordinal(at + 1)
  const rule = quizAnswerRule(before)?.questions.find(q => q.qid === stage.qid)
  const shared = after.cards.filter(card => card.id !== move.card.id && card.laneId === move.to && stage.cards.includes(card.id))
  if (rule && (rule.type === 'order' || rule.type === 'single' || rule.type === 'truefalse') && shared.length) return { sentence: name + ' already holds an answer to question ' + n + '.' }
  return null
}

// ─── Round 2: the answer contract ─────────────────────────────────────────────────────────────────────────────────

type AnyBoard = Pick<Workshop, 'quiz'> & Partial<Pick<Workshop, 'kind' | 'axis' | 'nest' | 'lanes' | 'cards' | 'behaviour'>>
const typeNoun: Record<ResponseQuestionType | LaterQuestionType, string> = {
  place: 'A timeline question', estimate: 'An estimate', rank: 'A ranking', tree: 'A tree', slot: 'A flow',
  connect: 'Connecting cause and effect', quadrant: 'Placing on a 2 by 2', spot: 'Finding it in a picture', band: 'Drag and watch', route: 'Choosing a path',
}

/** What a question of this type is answered on, checked against the board; a sentence when the board can't take it. */
function boardTakes(board: AnyBoard, type: ResponseQuestionType): string | null {
  if (type === 'place') return board.axis?.mode === 'place' ? null : 'A timeline question is answered on a timeline: a board of kind axis that places chips.'
  if (type === 'estimate') return board.axis?.mode === 'estimate' ? null : 'An estimate is answered on an estimate board: a board of kind axis that takes a number.'
  if (type === 'tree') return board.kind === 'nest' && board.nest?.layout === 'tree' ? null : 'A tree question is answered on a nested board drawn as a tree.'
  if (type === 'slot') return board.lanes?.some(lane => lane.station) ? null : 'A flow is answered on a board of stations (its slots).'
  return (board.cards?.length ?? 0) >= 2 ? null : 'A ranking needs 2 or more cards to put in order.'
}

/**
 * An answer rule of round 2's types, read: one question (a timeline, an estimate, a ranking, a tree or a flow is one
 * question on its own board), a type the board can take, and its answer kept apart under keyRef. Wave B's types are
 * named and refused until their boards land.
 */
function readResponseQuestions(input: unknown[], board: AnyBoard): AnswerQuestion[] {
  if (input.length !== 1) fail('A timeline, estimate, ranking, tree or flow is one question on its own board.')
  const q = rec(input[0], 'A question is an object.')
  if (['key', 'answer', 'answers', 'correct', 'lane', 'lanes', 'order', 'pairs', 'at', 'value', 'parent', 'slot'].some(key => key in q)) {
    fail('A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store.')
  }
  only(q, ['qid', 'type', 'keyRef', 'explain'], 'A question')
  const type = q.type as QuizQuestionType
  if ((laterQuestionTypes as readonly string[]).includes(type)) fail(typeNoun[type as LaterQuestionType] + ' is not available yet.')
  const why = boardTakes(board, type as ResponseQuestionType)
  if (why) fail(why)
  const out: AnswerQuestion = { qid: idOf(q.qid, 'Question IDs are short alphanumeric slugs.'), type, keyRef: idOf(q.keyRef, 'Name where a question’s answer is kept with a short slug.') }
  if (q.explain !== undefined) out.explain = words(q.explain, quizLimits.explain, 'An explanation')
  return [out]
}

const finite = (value: unknown, sentence: string) => (typeof value === 'number' && Number.isFinite(value) ? value : fail(sentence))
const onAxis = (axis: AxisNumbers, value: unknown, what: string) => {
  const n = finite(value, what + ' is a number.')
  if (n < axis.min || n > axis.max || (axis.scale === 'log' && n <= 0)) fail(what + ' is on the axis, from ' + axis.min + ' to ' + axis.max + '.')
  return n
}
const cardIds = (board: AnyBoard) => new Set((board.cards ?? []).map(card => card.id))
/** The cards an axis question places: every card but a locked anchor (axis.ts reuses the locked rule for those). */
export function axisAnswerCards(board: AnyBoard): string[] {
  const locked = new Set(board.behaviour?.rules.filter(rule => rule.kind === 'locked' && rule.on).flatMap(rule => (rule as unknown as { cards: string[] }).cards) ?? [])
  return (board.cards ?? []).map(card => card.id).filter(id => !locked.has(id))
}

/** A round 2 question's answer, checked against its board: only its own cards, slots and values on its axis. */
export function readResponseKeyEntry(board: AnyBoard, question: AnswerQuestion, input: unknown): QuizKeyEntry {
  const raw = rec(input, 'An answer is an object.')
  const cards = cardIds(board)
  const card = (value: unknown) => (typeof value === 'string' && cards.has(value) ? value : fail('An answer names the board’s own cards.'))
  const tolerance = (value: unknown, kinds: boolean) => {
    const t = rec(value, 'A tolerance says how near counts: full and half.')
    only(t, kinds ? ['kind', 'full', 'half'] : ['full', 'half'], 'A tolerance')
    const full = finite(t.full, 'A tolerance’s full mark is a number.'), half = finite(t.half, 'A tolerance’s half mark is a number.')
    if (full < 0 || half < full) fail('A tolerance’s half mark is at least its full mark, and neither is below 0.')
    if (kinds && t.kind !== 'ratio' && t.kind !== 'abs') fail('A tolerance is ratio or abs.')
    return kinds ? { kind: t.kind as 'ratio' | 'abs', full, half } : { full, half }
  }
  if (question.type === 'place') {
    const axis = board.axis ?? fail('A timeline question needs its axis.')
    only(raw, ['at', 'tolerance'], 'This answer')
    const at = rec(raw.at, 'A timeline answer gives each chip its true value.')
    const chips = axisAnswerCards(board)
    if (Object.keys(at).length !== chips.length) fail('A timeline answer gives every chip its true value.')
    const out: PlaceKey = { at: {} }
    for (const [id, value] of Object.entries(at)) {
      if (!chips.includes(id)) fail('A timeline answer names the board’s own chips.')
      out.at[id] = onAxis(axis, value, 'A chip’s true value')
    }
    if (raw.tolerance !== undefined) out.tolerance = tolerance(raw.tolerance, false) as PlaceKey['tolerance']
    return out
  }
  if (question.type === 'estimate') {
    const axis = board.axis ?? fail('An estimate needs its axis.')
    only(raw, ['value', 'tolerance'], 'This answer')
    const out: EstimateKey = { value: onAxis(axis, raw.value, 'The true number') }
    if (raw.tolerance !== undefined) out.tolerance = tolerance(raw.tolerance, true) as EstimateKey['tolerance']
    return out
  }
  if (question.type === 'rank') {
    only(raw, ['order'], 'This answer')
    if (!Array.isArray(raw.order) || raw.order.length < 2 || raw.order.length > quizLimits.sortCards) fail('A ranking answer lists 2 to ' + quizLimits.sortCards + ' cards, first to last.')
    const order = (raw.order as unknown[]).map(card)
    if (new Set(order).size !== order.length) fail('A ranking answer lists each card once.')
    return { order }
  }
  if (question.type === 'tree') {
    only(raw, ['parent'], 'This answer')
    const parents = rec(raw.parent, 'A tree answer gives each card its parent.')
    if (!Object.keys(parents).length) fail('A tree answer gives each card its parent.')
    const out: Record<string, string | null> = {}
    for (const [id, parent] of Object.entries(parents)) {
      card(id)
      if (parent === id) fail('A card does not sit under itself.')
      out[id] = parent === null ? null : card(parent)
    }
    treeCycle(board, out) && fail('A tree answer has no loops: a card is never under its own branch.')
    return { parent: out }
  }
  // A flow's slot captions ("Pre-train: learn from lots of text") are kept with its answer and shown only after grading.
  only(raw, ['slot', 'captions'], 'This answer')
  const slots = rec(raw.slot, 'A flow answer gives each slot its card.')
  if (!Object.keys(slots).length) fail('A flow answer gives each slot its card.')
  const out: Record<string, string> = {}
  for (const [station, value] of Object.entries(slots)) {
    if (!board.lanes?.some(lane => lane.id === station && lane.station)) fail('A flow answer names the board’s own slots.')
    out[station] = card(value)
  }
  if (new Set(Object.values(out)).size !== Object.values(out).length) fail('A flow answer puts each card in one slot.')
  if (raw.captions === undefined) return { slot: out }
  const captions: Record<string, string> = {}
  for (const [station, text] of Object.entries(rec(raw.captions, 'A slot’s caption is plain words.'))) {
    if (!(station in out)) fail('A caption names one of the flow’s own slots.')
    captions[station] = words(text, 160, 'A slot’s caption')
  }
  return { slot: out, captions }
}

/** Whether the board's parents, with `parent` laid over them, make a loop. */
function treeCycle(board: AnyBoard, parent: Record<string, string | null>): boolean {
  const up = (id: string): string | null => (id in parent ? parent[id] : (board.cards ?? []).find(card => card.id === id)?.parentId ?? null)
  for (const start of Object.keys(parent)) {
    const seen = new Set<string>([start])
    for (let at = up(start); at; at = up(at)) {
      if (seen.has(at)) return true
      seen.add(at)
    }
  }
  return false
}

/** The board's rangeWidth rule (axis.ts) when it is on: the narrowest and widest a range may be, in axis distance. */
function rangeWidthOf(board: AnyBoard): { min?: number; max?: number } | null {
  const rule = board.behaviour?.rules.find(item => (item.kind as string) === 'rangeWidth' && item.on) as unknown as { min?: number; max?: number } | undefined
  return rule ?? null
}

/**
 * A learner's answer, read against the board: the ids it names are on the board, its numbers on the board's axis, a
 * range's ends in order and within the board's rangeWidth, a tree with no loops. A bare list of placements (the
 * stored shape before round 2) reads as { t: 'placements' }. Wave B's answers are refused until their boards land.
 * Throws the sentence a person is given.
 */
export function readResponse(board: Workshop, input: unknown): QuizResponse {
  if (Array.isArray(input)) return { t: 'placements', placements: readBoardPlacements(board, input) }
  const raw = rec(input, 'An answer is an object or a list of placements.')
  const t = raw.t as QuizResponse['t']
  if (!quizResponseTags.includes(t)) fail('An answer is placements, values, ranges, order or parents.')
  const cards = cardIds(board)
  const card = (value: unknown, what = 'An answer') => (typeof value === 'string' && cards.has(value) ? value : fail(what + ' names the board’s own cards.'))
  if (t === 'placements') {
    only(raw, ['t', 'placements'], 'This answer')
    return { t, placements: readBoardPlacements(board, raw.placements) }
  }
  if (t === 'values' || t === 'ranges') {
    only(raw, ['t', 'at'], 'This answer')
    const axis = board.axis ?? fail('This board has no axis to place values on.')
    if (t === 'values' && axis.range) fail('This estimate takes a range: a low and a high end.')
    if (t === 'ranges' && (!axis.range || axis.mode !== 'estimate')) fail('This board takes values, not ranges.')
    const at = rec(raw.at, 'Values are given by card.')
    if (Object.keys(at).length > 24) fail('Send up to 24 values.')
    const locked = new Set(axis ? (board.cards ?? []).map(c => c.id).filter(id => !axisAnswerCards(board).includes(id)) : [])
    if (t === 'values') {
      const out: Record<string, number> = {}
      for (const [id, value] of Object.entries(at)) {
        card(id)
        if (locked.has(id)) fail('That card is fixed on the axis.')
        out[id] = onAxis(axis, value, 'A value')
      }
      return { t, at: out }
    }
    const width = rangeWidthOf(board)
    const out: Record<string, [number, number]> = {}
    for (const [id, value] of Object.entries(at)) {
      card(id)
      if (!Array.isArray(value) || value.length !== 2) fail('A range is a low and a high end.')
      const ends = value as unknown[]
      const lo = onAxis(axis, ends[0], 'A range’s low end'), hi = onAxis(axis, ends[1], 'A range’s high end')
      if (lo > hi) fail('A range’s low end is at most its high end.')
      const w = axisDistance(axis, lo, hi)
      if (width?.min !== undefined && w < width.min - 1e-9) fail('This range is narrower than the board allows.')
      if (width?.max !== undefined && w > width.max + 1e-9) fail('This range is wider than the board allows: commit to a narrower band.')
      out[id] = [lo, hi]
    }
    return { t, at: out }
  }
  if (t === 'order') {
    only(raw, ['t', 'order'], 'This answer')
    if (!Array.isArray(raw.order) || raw.order.length < 1 || raw.order.length > 24) fail('A ranking lists 1 to 24 cards, first to last.')
    const order = (raw.order as unknown[]).map(value => card(value, 'A ranking'))
    if (new Set(order).size !== order.length) fail('A ranking lists each card once.')
    return { t, order }
  }
  if (t === 'parents') {
    only(raw, ['t', 'parent'], 'This answer')
    const parents = rec(raw.parent, 'A tree answer gives cards their parents.')
    if (Object.keys(parents).length > 40) fail('Send up to 40 parents.')
    const out: Record<string, string | null> = {}
    for (const [id, parent] of Object.entries(parents)) {
      card(id, 'A tree answer')
      if (parent === id) fail('A card does not sit under itself.')
      out[id] = parent === null ? null : card(parent, 'A tree answer')
    }
    if (treeCycle(board, out)) fail('A card can’t sit under its own branch.')
    return { t, parent: out }
  }
  const later: Record<string, string> = { edges: 'Connecting cards', points: 'Placing cards on a 2 by 2', flags: 'Flagging a picture', route: 'Choosing a path' }
  return fail(later[t] + ' is not answered on a board yet.')
}

/** Placements on a quiz (readPlacements) or on a board of stations (a flow's slots): each card once, in a lane on the board. */
function readBoardPlacements(board: Workshop, input: unknown): QuizPlacement[] {
  if (board.quiz) return readPlacements(board, input)
  if (!board.lanes.some(lane => lane.station)) fail('This board is not answered with placements.')
  if (!Array.isArray(input) || input.length > 24) fail('Send up to 24 placements.')
  const seen = new Set<string>()
  return (input as unknown[]).map(item => {
    const raw = rec(item, 'A placement is an object.')
    only(raw, ['cardId', 'laneId', 'index'], 'A placement')
    const cardId = idOf(raw.cardId, 'A placement names a card by its ID.'), laneId = idOf(raw.laneId, 'A placement names a slot by its ID.')
    if (!board.cards.some(card => card.id === cardId)) fail('That card is not on this board.')
    if (!board.lanes.some(lane => lane.id === laneId)) fail('That slot is not on this board.')
    if (seen.has(cardId)) fail('Place each card once.')
    seen.add(cardId)
    const index = raw.index === undefined ? 0 : raw.index
    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index > 24) fail('A placement’s place is a whole number from 0 to 24.')
    return { cardId, laneId, index: index as number }
  })
}

const round = (n: number) => Math.round(n * 1000) / 1000
/** The tag of the answer a question type takes. */
const responseFor: Record<ResponseQuestionType, QuizResponse['t'][]> = { place: ['values'], estimate: ['values', 'ranges'], rank: ['order'], tree: ['parents'], slot: ['placements'] }

/**
 * Grade a learner's answer against the key. Ids and numbers only, never words. Placements on a quiz are graded as
 * they always were (gradeQuiz). Round 2's questions each earn partial credit: a timeline 1 per chip within the full
 * mark and 0.5 within the half mark; an estimate 1, 0.5 or 0 (a range by whether it holds the truth and how wide it
 * is); a ranking n less its Kendall-tau distance in share of pairs; a tree 1 per card under its parent and 0.5 under
 * the right grandparent; a flow 1 per slot. Each result carries `partial` (0..1) and `truth` (for the reveal). The
 * sentence never names the right answer.
 */
export function gradeResponse(board: Workshop, response: QuizResponse | QuizPlacement[], key: QuizKey): QuizGrade {
  const answer = Array.isArray(response) ? { t: 'placements' as const, placements: response } : response
  const rule = quizAnswerRule(board) ?? fail('This board is not a knowledge check: it has no answer rule.')
  if (answer.t === 'placements' && board.quiz && rule.questions.every(question => isClassic(question.type))) return gradePlacements(board, answer.placements, key)
  const perQuestion = rule.questions.map((question, i) => {
    const n = i + 1
    if (!isResponse(question.type)) fail('Question ' + n + ' is answered with chips in columns.')
    const type = question.type as ResponseQuestionType
    if (!responseFor[type].includes(answer.t)) fail('Question ' + n + ' takes ' + responseFor[type].join(' or ') + ', not ' + answer.t + '.')
    const entry = key[question.keyRef] ?? fail('Question ' + n + ' has no answer kept yet. Ask an editor to set it.')
    const read = readResponseKeyEntry(board, question, entry)
    const graded = type === 'place' ? gradePlace(board, answer as Extract<QuizResponse, { t: 'values' }>, read as PlaceKey)
      : type === 'estimate' ? gradeEstimate(board, answer as Extract<QuizResponse, { t: 'values' | 'ranges' }>, read as EstimateKey)
        : type === 'rank' ? gradeRank(answer as Extract<QuizResponse, { t: 'order' }>, read as { order: string[] })
          : type === 'tree' ? gradeTree(board, answer as Extract<QuizResponse, { t: 'parents' }>, read as { parent: Record<string, string | null> })
            : gradeSlot(answer as Extract<QuizResponse, { t: 'placements' }>, read as { slot: Record<string, string>; captions?: Record<string, string> })
    const correct = graded.points >= graded.max - 1e-9
    const head = correct ? 'Question ' + n + ': right.' : graded.points > 0 ? 'Question ' + n + ': close.' : 'Question ' + n + ': not quite.'
    const sentence = [head, graded.note, question.explain ?? ''].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
    const out: QuizQuestionResult = { qid: question.qid, type, correct, points: round(graded.points), max: graded.max, sentence, marks: graded.marks, partial: graded.max ? round(graded.points / graded.max) : 0 }
    if (graded.truth) out.truth = graded.truth
    return out
  })
  return { score: round(perQuestion.reduce((sum, q) => sum + q.points, 0)), max: perQuestion.reduce((sum, q) => sum + q.max, 0), perQuestion }
}

interface Graded { points: number; max: number; note: string; marks: Record<string, boolean>; truth?: QuizTruth }

function gradePlace(board: Workshop, answer: Extract<QuizResponse, { t: 'values' }>, key: PlaceKey): Graded {
  const axis = board.axis!
  const tol = key.tolerance ?? { full: 0, half: 1 }
  const marks: Record<string, boolean> = {}, close: Record<string, QuizCloseness> = {}
  let points = 0, full = 0, half = 0
  const chips = Object.keys(key.at)
  for (const chip of chips) {
    if (!(chip in answer.at)) { close[chip] = 'off'; continue }
    const d = axisDistance(axis, answer.at[chip], key.at[chip])
    close[chip] = d <= tol.full + 1e-9 ? 'full' : d <= tol.half + 1e-9 ? 'half' : 'off'
    marks[chip] = close[chip] === 'full'
    if (close[chip] === 'full') { points += 1; full++ } else if (close[chip] === 'half') { points += 0.5; half++ }
  }
  const placed = chips.filter(chip => chip in answer.at).length
  const note = full === chips.length ? '' : (placed < chips.length ? count(chips.length - placed, 'chip') + ' not placed yet. ' : '') +
    count(full, 'chip') + ' of ' + chips.length + ' on the spot' + (half ? ', ' + half + ' close' : '') + '.'
  return { points, max: chips.length, note, marks, truth: { t: 'values', at: { ...key.at }, close } }
}

/** How far a guess is from the truth, as the key's tolerance measures it. */
function estimateError(axis: AxisNumbers, kind: 'ratio' | 'abs', guess: number, truth: number): number {
  if (kind === 'abs') return Math.abs(guess - truth)
  if (axis.scale === 'log') return Math.max(guess / truth, truth / guess) - 1
  return truth === 0 ? Math.abs(guess) : Math.abs(guess - truth) / Math.abs(truth)
}
/** A range's width, as the key's tolerance measures it. */
function rangeWidth(axis: AxisNumbers, kind: 'ratio' | 'abs', lo: number, hi: number, truth: number): number {
  if (kind === 'abs') return hi - lo
  if (axis.scale === 'log') return hi / lo - 1
  return truth === 0 ? hi - lo : (hi - lo) / Math.abs(truth)
}

function gradeEstimate(board: Workshop, answer: Extract<QuizResponse, { t: 'values' | 'ranges' }>, key: EstimateKey): Graded {
  const axis = board.axis!
  const span = axis.max - axis.min
  const tol = key.tolerance ?? (axis.scale === 'log' ? { kind: 'ratio' as const, full: 0.25, half: 1 } : { kind: 'abs' as const, full: span * 0.02, half: span * 0.1 })
  const ids = Object.keys(answer.at)
  const id = ids[0] ?? 'guess'
  if (ids.length > 1) fail('An estimate takes one answer.')
  const marks: Record<string, boolean> = {}
  let points = 0, note = '', close: QuizCloseness = 'off'
  if (!ids.length) note = 'No estimate yet.'
  else if (answer.t === 'values') {
    const guess = answer.at[id]
    const e = estimateError(axis, tol.kind, guess, key.value)
    close = e <= tol.full + 1e-9 ? 'full' : e <= tol.half + 1e-9 ? 'half' : 'off'
    points = close === 'full' ? 1 : close === 'half' ? 0.5 : 0
    note = close === 'full' ? 'Spot on.' : close === 'half' ? 'Near, a little ' + (guess > key.value ? 'high' : 'low') + '.' : 'Your estimate was too ' + (guess > key.value ? 'high' : 'low') + '.'
    marks[id] = close === 'full'
  } else {
    const [lo, hi] = answer.at[id]
    const holds = lo <= key.value + 1e-9 && key.value <= hi + 1e-9
    const width = rangeWidth(axis, tol.kind, lo, hi, key.value)
    const narrow = width <= tol.full + 1e-9
    // Half credit asks for a range whose middle is within the half mark: twice the half mark wide at most (a factor of
    // (1 + half) each way on a log line). Without it the whole line always holds the truth and always earned half: a
    // range then taught nothing about calibration.
    const halfWidth = tol.kind === 'ratio' && axis.scale === 'log' ? (1 + tol.half) ** 2 - 1 : 2 * tol.half
    const committed = width <= halfWidth + 1e-9
    close = holds ? (narrow ? 'full' : committed ? 'half' : 'off') : 'off'
    points = close === 'full' ? 1 : close === 'half' ? 0.5 : 0
    note = !holds ? 'The answer was outside your range. Widen it when you are unsure.' : narrow ? 'Your range held the answer, and it was narrow: well calibrated.'
      : committed ? 'Your range held the answer. Narrower next time?' : 'Your range held the answer, but it was too wide to count. Commit to a narrower band.'
    marks[id] = close === 'full'
  }
  return { points, max: 1, note, marks, truth: { t: 'values', at: { [id]: key.value }, close: { [id]: close } } }
}

/** Kendall-tau distance: the pairs of `truth` the learner put the other way round (a card they left out loses its pairs). */
export function kendallTauDistance(order: string[], truth: string[]): number {
  const at = new Map(order.map((id, i) => [id, i]))
  let d = 0
  for (let i = 0; i < truth.length; i++) for (let j = i + 1; j < truth.length; j++) {
    const a = at.get(truth[i]), b = at.get(truth[j])
    if (a === undefined || b === undefined || a > b) d++
  }
  return d
}

function gradeRank(answer: Extract<QuizResponse, { t: 'order' }>, key: { order: string[] }): Graded {
  const n = key.order.length, pairs = (n * (n - 1)) / 2
  const d = kendallTauDistance(answer.order, key.order)
  const points = pairs ? n * (1 - d / pairs) : n
  const mine = answer.order.filter(id => key.order.includes(id))
  const marks: Record<string, boolean> = {}
  mine.forEach((id, i) => { marks[id] = key.order[i] === id })
  const note = d === 0 ? '' : count(d, 'pair') + ' of ' + pairs + ' the other way round.'
  return { points, max: n, note, marks, truth: { t: 'order', order: [...key.order] } }
}

function gradeTree(board: Workshop, answer: Extract<QuizResponse, { t: 'parents' }>, key: { parent: Record<string, string | null> }): Graded {
  const boardParent = (id: string | null) => (id ? board.cards.find(card => card.id === id)?.parentId ?? null : null)
  const mine = (id: string | null): string | null => (id === null ? null : id in answer.parent ? answer.parent[id] : boardParent(id))
  const keyed = (id: string | null): string | null => (id === null ? null : id in key.parent ? key.parent[id] : boardParent(id))
  const marks: Record<string, boolean> = {}
  let points = 0, right = 0, near = 0
  const cards = Object.keys(key.parent)
  for (const id of cards) {
    const got = mine(id), want = key.parent[id]
    if (got === want) { points += 1; right++; marks[id] = true; continue }
    if (id in answer.parent) marks[id] = false
    // The right branch, a level off: under a card that sits under the right parent, or under the right parent's own parent.
    if (got !== null && want !== null && (mine(got) === want || got === keyed(want))) { points += 0.5; near++ }
  }
  const note = right === cards.length ? '' : count(right, 'card') + ' of ' + cards.length + ' under the right parent' + (near ? ', ' + near + ' on the right branch' : '') + '.'
  return { points, max: cards.length, note, marks, truth: { t: 'parents', parent: { ...key.parent } } }
}

function gradeSlot(answer: Extract<QuizResponse, { t: 'placements' }>, key: { slot: Record<string, string>; captions?: Record<string, string> }): Graded {
  const where = new Map(answer.placements.map(item => [item.cardId, item.laneId]))
  const held = new Map(answer.placements.map(item => [item.laneId, item.cardId]))
  const marks: Record<string, boolean> = {}
  for (const item of answer.placements) if (item.laneId in key.slot) marks[item.cardId] = key.slot[item.laneId] === item.cardId
  const slots = Object.keys(key.slot)
  const points = slots.filter(slot => held.get(slot) === key.slot[slot] && where.get(key.slot[slot]) === slot).length
  const note = points === slots.length ? '' : count(points, 'slot') + ' of ' + slots.length + ' filled right.'
  return { points, max: slots.length, note, marks, truth: { t: 'slots', slot: { ...key.slot }, ...(key.captions && { captions: { ...key.captions } }) } }
}
