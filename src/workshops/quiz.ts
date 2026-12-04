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
import type { Workshop, WorkshopCard } from './model'

export type QuizQuestionType = 'single' | 'multi' | 'truefalse' | 'order' | 'match' | 'sort'
export const quizQuestionTypes: readonly QuizQuestionType[] = ['single', 'multi', 'truefalse', 'order', 'match', 'sort']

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
}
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
    if (!Array.isArray(q.lanes) || q.lanes.length < 2 || q.lanes.length > quizLimits.columns) fail('Question ' + (n + 1) + ' has 2 to ' + quizLimits.columns + ' columns to answer in.')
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
export function readAnswerQuestions(input: unknown, board: Pick<Workshop, 'quiz'>): AnswerQuestion[] {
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
    if (!quizQuestionTypes.includes(q.type as QuizQuestionType)) fail('A question is single, multi, truefalse, order, match or sort.')
    const type = q.type as QuizQuestionType
    const chips = stage.cards.length, columns = stage.lanes.length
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
export function readQuizKeyEntry(stage: QuizStage, type: QuizQuestionType, input: unknown): QuizKeyEntry {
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
  const quiz = board.quiz ?? fail('This board is not a knowledge check.')
  const rule = quizAnswerRule(board) ?? fail('This board is not a knowledge check: it has no answer rule.')
  const read = readPlacements(board, placements)
  const where = new Map(read.filter(item => item.laneId !== quiz.tray).map(item => [item.cardId, item.laneId]))
  const perQuestion = rule.questions.map(question => {
    const stage = quiz.questions.find(item => item.qid === question.qid)!
    const n = quiz.questions.indexOf(stage) + 1
    const entry = key[question.keyRef] ?? fail('Question ' + n + ' has no answer kept yet. Ask an editor to set it.')
    const answer = readQuizKeyEntry(stage, question.type, entry)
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
