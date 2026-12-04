// An axis board (round 2): a timeline, an estimate or a spectrum. One line with a scale (linear or log), chips placed
// along it by value, a tray for chips not placed yet, and fixed anchors that orient the learner.
//   - timeline (mode place): events dragged onto years or months; it shows distance in time, not just order.
//   - estimate (mode estimate): one marker, or a low and a high handle (range mode); you commit to a size, and a range
//     teaches calibration. A log scale makes 1.5 billion to 175 billion felt.
//   - spectrum (mode spectrum): an estimate with words at its ends and no key: where do you stand, and how did the class
//     spread out (a distribution tally under the line).
//
// The board's rules are its own family (registered with the one gate as this module loads, kinds.ts): axisSnap (the
// step a value snaps to), axisRows (a chip on any row or its own), axisSpacing (chips closer than this fan out, a
// warning only), rangeWidth (how narrow and wide a range may be), locked (anchors that never move), and the learning
// rules a board of columns takes: answer, tally (as counts or a distribution) and reveal (after an answer, with the
// truth drawn from the host's release, never from the board).
//
// Board data: lanes[0] is the line (a chip there has `at`), lanes[1] the tray (a chip there has none). A chip on a board
// with rows names its row. A range chip keeps `range: [lo, hi]` and `at` = lo.
import type { AxisFields, Workshop, WorkshopCard } from './model'
import { registerWorkshopRules, said, validateWorkshop, workshopEditKinds, workshopRuleSchema } from './model'
import type { BusinessBoardRules, BusinessEditTools, RuleFamily } from './kinds'
import type { Behaviour, BehaviourRule, BehaviourVerdict } from './behaviour'
import type { WorkshopBoardKind, WorkshopEdit, WorkshopEditField, WorkshopEditKind, WorkshopEditKindName } from './edits'
import { axisDistance, axisFraction, axisSnapValue, axisValueAt, axisValueText, type AxisFormat, type AxisScale, type AxisUnit } from './axisScale'
import { readAnswerQuestions, answerRuleSentence, axisAnswerCards, type AnswerQuestion, type QuizResponse } from './quiz'
import { tallyRuleSentence, type TallyAs, type TallyShow } from './tally'
import { readTallyBody } from './learnTally'
// The answer contract and the class spread an axis board reads (learnModel.ts): loaded with it.
import './learnModel'
import { readRevealBody, revealRuleSentence, type RevealRuleBody } from './learnRules'

export type AxisRuleKindId = 'axisSnap' | 'axisRows' | 'axisSpacing' | 'rangeWidth'
export const axisRuleKindIds: readonly string[] = ['axisSnap', 'axisRows', 'axisSpacing', 'rangeWidth', 'locked', 'answer', 'tally', 'reveal']
export const axisLimits = Object.freeze({ chips: 12, rows: 6, anchors: 6, label: 40, cards: 16 })

type Rule = BehaviourRule
const units: readonly AxisUnit[] = ['year', 'month', 'day', 'number', 'percent']
const formats: readonly AxisFormat[] = ['percent', 'count', 'money', 'plain']
const fail = (sentence: string): never => { throw new Error(sentence) }
const num = (value: unknown, sentence: string) => (typeof value === 'number' && Number.isFinite(value) ? value : fail(sentence))
const plain = (value: unknown, most: number, what: string) => {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > most || /[<>\u0000-\u001f\u007f]/.test(value)) fail(what + ' has 1 to ' + most + ' characters of plain text.')
  return (value as string).replace(/\s+/g, ' ').trim()
}

/** The line and the tray, by id (lanes[0] and lanes[1]). */
export function axisAreas(board: Pick<Workshop, 'lanes'>): { line: string; tray: string } {
  return { line: board.lanes[0]?.id, tray: board.lanes[1]?.id }
}
const rulesOf = (board: Pick<Workshop, 'behaviour'>) => (board.behaviour?.rules ?? []).filter(rule => rule.on)
const ruleOf = <K extends string>(board: Pick<Workshop, 'behaviour'>, kind: K) => rulesOf(board).find(rule => rule.kind === kind) as (Rule & Record<string, any>) | undefined

/** The step a value snaps to: the axisSnap rule's, else a whole year, month or day, a tenth of a tick, or two figures on a log line. */
export function axisStep(board: Pick<Workshop, 'axis' | 'behaviour'>): number {
  const rule = ruleOf(board, 'axisSnap')
  if (rule) return rule.step as number
  const axis = board.axis!
  if (axis.scale === 'log') return 0.1
  if (axis.unit === 'year' || axis.unit === 'month' || axis.unit === 'day') return 1
  return axis.tick / 10
}

/** The chips that are anchors: locked, never answered, never moved. */
export function axisLocked(board: Pick<Workshop, 'behaviour'>): Set<string> {
  return new Set(rulesOf(board).filter(rule => rule.kind === 'locked').flatMap(rule => (rule as unknown as { cards: string[] }).cards))
}

/** A value as the board writes it ("2012", "Feb 2019", "175 billion", "15.3%"). */
export const axisText = (board: Pick<Workshop, 'axis'>, value: number) => axisValueText(board.axis!, value)

/** The board's value for a chip, snapped to its step and kept on its line. */
export function axisSnap(board: Pick<Workshop, 'axis' | 'behaviour'>, value: number): number {
  return axisSnapValue(board.axis!, value, axisStep(board))
}

// ---------------------------------------------------------------------------------------------
// Reading the board.

function readAxis(input: unknown): AxisFields {
  if (!input || typeof input !== 'object' || Array.isArray(input)) fail('An axis board says what its line is: a scale, two ends, a unit and a tick.')
  const raw = input as Record<string, unknown>
  const extra = Object.keys(raw).find(key => !['scale', 'min', 'max', 'unit', 'tick', 'mode', 'range', 'format', 'currency', 'labels', 'rows', 'anchors'].includes(key))
  if (extra) fail('An axis does not take ' + extra + '.')
  if (raw.scale !== 'linear' && raw.scale !== 'log') fail('An axis is linear or log.')
  const scale = raw.scale as AxisScale
  const min = num(raw.min, 'An axis starts at a number.'), max = num(raw.max, 'An axis ends at a number.')
  if (!(min < max)) fail('An axis ends after it starts.')
  if (scale === 'log' && min <= 0) fail('A log axis starts above 0.')
  if (scale === 'log' && max / min > 1e15) fail('A log axis spans at most 15 powers of ten.')
  if (!units.includes(raw.unit as AxisUnit)) fail('An axis counts years, months, days, numbers or percent.')
  const tick = num(raw.tick, 'An axis has a tick: the space between its marks.')
  if (tick <= 0) fail('An axis’s tick is more than 0.')
  if (scale === 'linear' && (max - min) / tick > 60) fail('An axis has at most 60 ticks: make the tick wider.')
  if (raw.mode !== 'place' && raw.mode !== 'estimate' && raw.mode !== 'spectrum') fail('An axis board places chips (a timeline), takes an estimate, or asks where you stand (a spectrum).')
  const out: AxisFields = { scale, min, max, unit: raw.unit as AxisUnit, tick, mode: raw.mode as AxisFields['mode'] }
  if (raw.range !== undefined) {
    if (raw.range !== true || out.mode !== 'estimate') fail('Only an estimate takes a range: range is true or left out.')
    out.range = true
  }
  if (raw.format !== undefined) {
    if (!formats.includes(raw.format as AxisFormat)) fail('An axis writes values as percent, count, money or plain.')
    out.format = raw.format as AxisFormat
  }
  if (raw.currency !== undefined) {
    if (raw.currency !== '$' && raw.currency !== '€' && raw.currency !== '£') fail('A money axis’s sign is $, € or £.')
    out.currency = raw.currency as string
  }
  if (raw.labels !== undefined) {
    if (!Array.isArray(raw.labels) || raw.labels.length !== 2) fail('An axis’s labels are the words at its two ends.')
    const ends = raw.labels as unknown[]
    out.labels = [plain(ends[0], axisLimits.label, 'An end’s words'), plain(ends[1], axisLimits.label, 'An end’s words')]
  }
  if (raw.rows !== undefined) {
    if (!Array.isArray(raw.rows) || raw.rows.length < 2 || raw.rows.length > axisLimits.rows) fail('An axis has 2 to ' + axisLimits.rows + ' rows, or none.')
    if (out.mode !== 'place') fail('Only a timeline has rows.')
    out.rows = (raw.rows as unknown[]).map(item => {
      const row = (item ?? {}) as Record<string, unknown>
      if (typeof row.id !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(row.id)) fail('A row’s id is a short slug.')
      return { id: row.id as string, label: plain(row.label, axisLimits.label, 'A row’s name') }
    })
    if (new Set(out.rows.map(row => row.id)).size !== out.rows.length) fail('Each row has its own id.')
  }
  if (raw.anchors !== undefined) {
    if (!Array.isArray(raw.anchors) || raw.anchors.length > axisLimits.anchors) fail('An axis has up to ' + axisLimits.anchors + ' anchors.')
    out.anchors = (raw.anchors as unknown[]).map(item => {
      const anchor = (item ?? {}) as Record<string, unknown>
      const at = num(anchor.at, 'An anchor sits at a number.')
      if (at < min || at > max) fail('An anchor sits on the axis, from ' + axisValueText(out, min) + ' to ' + axisValueText(out, max) + '.')
      return { label: plain(anchor.label, 60, 'An anchor’s words'), at }
    })
  }
  return out
}

/** The axis board's structure: null when it holds, otherwise the sentence (validateWorkshop asks it after reading). */
export function validateAxis(board: Workshop): string | null {
  const axis = board.axis
  if (!axis) return 'An axis board says what its line is.'
  if (board.lanes.length !== 2) return 'An axis board has two areas: the line and a tray for chips not placed yet.'
  const { line, tray } = axisAreas(board)
  const locked = axisLocked(board)
  const answerable = board.cards.filter(card => !locked.has(card.id))
  if (axis.mode === 'place' && (answerable.length < 1 || answerable.length > axisLimits.chips)) return 'A timeline places 1 to ' + axisLimits.chips + ' chips.'
  if (axis.mode !== 'place' && answerable.length !== 1) return (axis.mode === 'estimate' ? 'An estimate' : 'A spectrum') + ' has one marker to place.'
  for (const card of board.cards) {
    if (card.laneId === tray) {
      if (card.at !== undefined || card.range) return said(card.label) + ' waits in the tray, so it has no place on the line yet.'
      if (locked.has(card.id)) return said(card.label) + ' is an anchor: it sits on the line.'
      continue
    }
    if (card.laneId !== line) return said(card.label) + ' is not on this board.'
    if (card.at === undefined) return said(card.label) + ' is on the line, so it needs a value.'
    if (card.at < axis.min || card.at > axis.max) return said(card.label) + ' is off the axis: it runs from ' + axisValueText(axis, axis.min) + ' to ' + axisValueText(axis, axis.max) + '.'
    if (card.range) {
      if (!axis.range) return said(card.label) + ' has a range, and this board takes single values.'
      const [lo, hi] = card.range
      if (lo > hi || lo < axis.min || hi > axis.max || card.at !== lo) return said(card.label) + '’s range runs low to high, on the axis.'
    } else if (axis.range && !locked.has(card.id)) return said(card.label) + ' needs a low and a high end.'
    if (axis.rows) {
      if (!card.row || !axis.rows.some(row => row.id === card.row)) return said(card.label) + ' sits on one of the timeline’s rows.'
    } else if (card.row !== undefined) return 'This timeline has no rows.'
  }
  const rows = ruleOf(board, 'axisRows')
  if (rows && !axis.rows) return 'Rows need a timeline with rows.'
  if (ruleOf(board, 'rangeWidth') && !axis.range) return 'A range width needs an estimate that takes a range.'
  const answer = ruleOf(board, 'answer')
  if (answer) {
    if (axis.mode === 'spectrum') return 'A spectrum asks where you stand: it has no right answer to grade.'
    const wrong = (answer.questions as AnswerQuestion[]).find(question => question.type !== (axis.mode === 'place' ? 'place' : 'estimate'))
    if (wrong) {
      return wrong.type === 'place' ? 'A timeline question is answered on a timeline: a board of kind axis that places chips.' : 'An estimate is answered on an estimate board: a board of kind axis that takes a number.'
    }
    try { readAnswerQuestions(answer.questions, board) } catch (error) { return (error as Error).message }
  }
  return null
}

// ---------------------------------------------------------------------------------------------
// Rules.

const ruleKeys: Record<string, string> = { axisSnap: 'step', axisRows: 'cards', axisSpacing: 'min', rangeWidth: 'min max', locked: 'cards', answer: 'questions', tally: 'show as', reveal: 'after notes truth' }

function readAxisRule(rule: Record<string, unknown>, base: Record<string, unknown>, board: Workshop): Rule {
  const keys = ruleKeys[rule.kind as string]
  if (keys === undefined) fail('This board does not know the rule ' + String(rule.kind) + '.')
  const extra = Object.keys(rule).find(key => !['id', 'on', 'severity', 'set', 'kind', ...keys.split(' ')].includes(key))
  if (extra) fail('A ' + rule.kind + ' rule does not take ' + extra + '.')
  const warnOnly = (what: string) => { if (base.severity !== 'warn') fail(what) }
  switch (rule.kind) {
    case 'axisSnap': {
      const step = num(rule.step, 'Say the step values snap to.')
      if (step <= 0) fail('Values snap to a step of more than 0.')
      return { ...base, kind: 'axisSnap', step } as Rule
    }
    case 'axisRows':
      if (rule.cards !== 'any' && rule.cards !== 'own') fail('A chip sits on any row, or on its own.')
      return { ...base, kind: 'axisRows', cards: rule.cards } as Rule
    case 'axisSpacing': {
      const min = num(rule.min, 'Say how close two chips may sit.')
      if (min <= 0) fail('Two chips may sit at least a little apart: more than 0.')
      warnOnly('Spacing never refuses a chip: chips that sit close fan out, and the board says so.')
      return { ...base, kind: 'axisSpacing', min } as Rule
    }
    case 'rangeWidth': {
      const out: Record<string, unknown> = { ...base, kind: 'rangeWidth' }
      if (rule.min !== undefined) out.min = num(rule.min, 'A range’s narrowest is a number.')
      if (rule.max !== undefined) out.max = num(rule.max, 'A range’s widest is a number.')
      if (out.min === undefined && out.max === undefined) fail('Say how narrow or how wide a range may be.')
      if ((out.min as number) < 0 || (out.max as number) <= 0 || (out.min !== undefined && out.max !== undefined && (out.min as number) > (out.max as number))) fail('A range’s narrowest is at most its widest, and neither is below 0.')
      return out as unknown as Rule
    }
    case 'locked': {
      if (!Array.isArray(rule.cards) || rule.cards.length < 1 || rule.cards.length > axisLimits.anchors) fail('Lock 1 to ' + axisLimits.anchors + ' chips.')
      const cards = (rule.cards as unknown[]).map(card => (typeof card === 'string' && board.cards.some(item => item.id === card) ? card : fail('A lock names chips on the board.')))
      return { ...base, kind: 'locked', cards } as Rule
    }
    case 'answer': {
      warnOnly('A knowledge check never refuses a move: its answer rule only warns, and only while practicing.')
      // The board's line is read after its rules: here, a stand-in of the right mode; validateAxis checks the real one.
      const type = Array.isArray(rule.questions) ? (rule.questions[0] as { type?: unknown } | undefined)?.type : undefined
      if (type !== 'place' && type !== 'estimate') fail('An axis board grades a timeline question (place) or an estimate.')
      const questions = readAnswerQuestions(rule.questions, { quiz: undefined, kind: board.kind, cards: board.cards, axis: { mode: type === 'estimate' ? 'estimate' : 'place' } as AxisFields })
      return { ...base, kind: 'answer', questions } as Rule
    }
    case 'tally':
      warnOnly('A tally never refuses a move: it only counts.')
      return { ...base, kind: 'tally', ...readTallyBody(rule, 'axis') } as Rule
    case 'reveal':
      warnOnly('A reveal never refuses a move: it only shows notes once you answer.')
      return { ...base, kind: 'reveal', ...readRevealBody(rule) } as Rule
  }
  return fail('This board does not know the rule ' + String(rule.kind) + '.')
}

/** What one rule says: the caption, the refusal, the note's line, the loop's caption. Generated, never stored. */
export function axisRuleSentence(rule: Rule, board: Workshop): string {
  const r = rule as Rule & Record<string, any>
  const warn = rule.severity === 'warn' && ['axisSnap', 'axisRows', 'rangeWidth', 'locked'].includes(rule.kind) ? ' (a warning only)' : ''
  const axis = board.axis
  const width = (w: number) => !axis ? String(w) : axis.scale === 'log' ? (w >= 1 ? '×' + Number((10 ** w).toPrecision(3)) : '×' + Number((10 ** w).toPrecision(2))) : axis.unit === 'year' ? w + (w === 1 ? ' year' : ' years')
    : axis.unit === 'month' ? w + (w === 1 ? ' month' : ' months') : axis.unit === 'day' ? w + (w === 1 ? ' day' : ' days') : axis.unit === 'percent' || axis.format === 'percent' ? w + ' points' : String(Number(w.toPrecision(4)))
  switch (rule.kind) {
    case 'axisSnap': return (axis?.scale === 'log' ? 'Values snap to ' + (r.step >= 1 ? 'one figure' : r.step >= 0.1 ? 'two figures' : 'three figures')
      : r.step === 1 && axis && ['year', 'month', 'day'].includes(axis.unit) ? 'Values snap to every ' + axis.unit : 'Values snap to every ' + width(r.step)) + warn + '.'
    case 'axisRows': return (r.cards === 'own' ? 'Each chip sits on its own row' : 'A chip may sit on any row') + warn + '.'
    case 'axisSpacing': return 'Chips closer than ' + width(r.min) + ' fan out, so none hides another.'
    case 'rangeWidth': return (r.min !== undefined && r.max !== undefined ? 'A range is ' + width(r.min) + ' to ' + width(r.max) + ' wide'
      : r.max !== undefined ? 'A range is at most ' + width(r.max) + ' wide' : 'A range is at least ' + width(r.min) + ' wide') + warn + '.'
    case 'locked': {
      const names = (r.cards as string[]).map(id => said(board.cards.find(card => card.id === id)?.label ?? id))
      return (names.length === 1 ? names[0] + ' is an anchor: it stays put' : names.join(', ') + ' are anchors: they stay put') + warn + '.'
    }
    case 'answer': return answerRuleSentence(r as unknown as { questions: AnswerQuestion[] })
    case 'tally': return tallyRuleSentence(r as unknown as { show: TallyShow; as?: TallyAs })
    case 'reveal': return revealRuleSentence(r as unknown as RevealRuleBody)
  }
  return rule.kind
}

function axisContradiction(behaviour: Behaviour, board: Workshop): string | null {
  const seen = new Set<string>()
  for (const rule of behaviour.rules) {
    if (seen.has(rule.kind)) return 'A board has one ' + rule.kind + ' rule. Change that one instead.'
    seen.add(rule.kind)
  }
  void board
  return null
}

/** The chips that moved (or arrived) between two boards. */
const movedChips = (before: Workshop, after: Workshop) => after.cards.filter(card => {
  const was = before.cards.find(item => item.id === card.id)
  return !was || was.at !== card.at || was.row !== card.row || was.laneId !== card.laneId || JSON.stringify(was.range) !== JSON.stringify(card.range)
})

/**
 * Whether `after` keeps the rules of `before` for every chip that moved: an anchor stays put; a chip on its own row is
 * alone there; a value sits on the snap step; a range is within its width. Chips closer than axisSpacing land, with
 * a warning. One rule named per refusal; a rule that only warns lets the chip land and says its sentence.
 */
export function checkAxis(before: Workshop, after: Workshop): BehaviourVerdict {
  const rules = rulesOf(before)
  const warnings: string[] = []
  const moved = movedChips(before, after)
  const verdict = (rule: Rule, card: WorkshopCard, sentence: string): BehaviourVerdict | null => {
    if (rule.severity === 'warn') { warnings.push(sentence); return null }
    return { refused: { sentence, ruleId: rule.id, set: rule.set, cardId: card.id, laneId: card.laneId } }
  }
  for (const card of moved) {
    for (const rule of rules) {
      const r = rule as Rule & Record<string, any>
      let sentence: string | null = null
      if (rule.kind === 'locked' && (r.cards as string[]).includes(card.id) && before.cards.some(item => item.id === card.id)) sentence = axisRuleSentence(rule, before)
      else if (rule.kind === 'axisRows' && r.cards === 'own' && card.row && after.cards.some(other => other.id !== card.id && other.row === card.row && other.at !== undefined)) {
        sentence = 'Each chip sits on its own row. ' + said(after.axis?.rows?.find(row => row.id === card.row)?.label ?? card.row) + ' already has one.'
      } else if (rule.kind === 'axisSnap' && card.at !== undefined && before.axis) {
        const values = card.range ? card.range : [card.at]
        if (values.some(value => Math.abs(axisSnapValue(before.axis!, value, r.step) - value) > 1e-9)) sentence = axisRuleSentence(rule, before)
      } else if (rule.kind === 'rangeWidth' && card.range && before.axis) {
        const w = axisDistance(before.axis, card.range[0], card.range[1])
        if ((r.min !== undefined && w < r.min - 1e-9) || (r.max !== undefined && w > r.max + 1e-9)) sentence = axisRuleSentence(rule, before)
      } else if (rule.kind === 'axisSpacing' && card.at !== undefined && before.axis) {
        const near = after.cards.find(other => other.id !== card.id && other.at !== undefined && (other.row ?? '') === (card.row ?? '') && axisDistance(before.axis!, other.at, card.at!) < r.min)
        if (near) warnings.push(said(card.label) + ' sits close to ' + said(near.label) + ': they fan out so both show.')
        continue
      }
      if (sentence) {
        const out = verdict(rule, card, sentence)
        if (out) return out
      }
    }
  }
  return { ok: true, warnings }
}

export const axisFamily: RuleFamily = {
  keys: ruleKeys,
  read: (rule, base, board) => readAxisRule(rule, base, board),
  sentence: axisRuleSentence,
  contradiction: axisContradiction,
  check: checkAxis,
  builtIn: board => [(board.axis?.mode === 'place' ? 'Drag a chip onto the line to place it' : 'Drag the marker along the line') + '; ' + (board.lanes[1]?.label ?? 'the tray') + ' holds what is not placed yet.'],
}

// ---------------------------------------------------------------------------------------------
// Moves and edits.

/** The board with one chip placed at `at` (snapped, on its line and row), or back in the tray (at null). */
export function axisPlace(board: Workshop, cardId: string, at: number | null, row?: string): Workshop {
  const { line, tray } = axisAreas(board)
  return {
    ...board,
    cards: board.cards.map(card => {
      if (card.id !== cardId) return card
      const { at: _at, row: _row, range: _range, ...rest } = card
      if (at === null) return { ...rest, laneId: tray }
      const value = axisSnap(board, at)
      const out: WorkshopCard = { ...rest, laneId: line, at: value }
      if (board.axis?.rows) out.row = row ?? card.row ?? board.axis.rows[0].id
      if (board.axis?.range) {
        // A range placed by one value: the band it had, moved, or a starting band a tenth of the line wide around it.
        const had = card.range
        const width = had ? axisDistance(board.axis, had[0], had[1]) : (board.axis.scale === 'log' ? Math.log10(board.axis.max / board.axis.min) : board.axis.max - board.axis.min) / 10
        out.range = axisBand(board, value, width)
        out.at = out.range[0]
      }
      return out
    }),
  }
}

/** A band of axis distance `width` starting at `lo`, kept on the line. */
function axisBand(board: Workshop, lo: number, width: number): [number, number] {
  const axis = board.axis!
  let a = lo, b = axis.scale === 'log' ? lo * 10 ** width : lo + width
  if (b > axis.max) { b = axis.max; a = axis.scale === 'log' ? b / 10 ** width : b - width }
  a = Math.max(axis.min, a)
  return [axisSnap(board, a), axisSnap(board, b)]
}

/** The board with a range chip's ends set (in order, snapped, on the line). */
export function axisSetRange(board: Workshop, cardId: string, lo: number, hi: number): Workshop {
  const { line } = axisAreas(board)
  const [a, b] = [axisSnap(board, Math.min(lo, hi)), axisSnap(board, Math.max(lo, hi))]
  return { ...board, cards: board.cards.map(card => card.id === cardId ? { ...card, laneId: line, at: a, range: [a, b] as [number, number] } : card) }
}

/**
 * A learner's answer from the board they see: the chips they placed as values (a range board's as ranges), anchors
 * left out. What the host sends to learn.respond (QuizResponse).
 */
export function axisResponse(board: Workshop): QuizResponse {
  const chips = new Set(axisAnswerCards(board))
  const placed = board.cards.filter(card => chips.has(card.id) && card.at !== undefined)
  if (board.axis?.range) return { t: 'ranges', at: Object.fromEntries(placed.map(card => [card.id, card.range ?? [card.at!, card.at!]])) }
  return { t: 'values', at: Object.fromEntries(placed.map(card => [card.id, card.at!])) }
}

/** Whether this person has placed every answer chip (a reveal after all-placed, a tally after an answer). */
export function axisAnswered(board: Workshop): boolean {
  const chips = axisAnswerCards(board)
  return chips.length > 0 && chips.every(id => board.cards.find(card => card.id === id)?.at !== undefined)
}

function axisEdit(board: Workshop, edit: WorkshopEdit, t: BusinessEditTools) {
  const axis = board.axis!
  if (edit.kind === 'place_card') {
    const card = t.card(edit.card)
    if (axisLocked(board).has(card.id)) t.refuse(said(card.label) + ' is an anchor: it stays put.', { cardId: card.id })
    if (edit.tray) {
      if (edit.at !== undefined) t.refuse('A chip goes to a value or back to the tray, not both.', { code: 'invalid_edit' })
      const next = t.settle(axisPlace(board, card.id, null), board.lanes[1].id, card.id)
      return t.done(next, said(card.label) + ' is back in ' + board.lanes[1].label + '.', { cardId: card.id, laneId: board.lanes[1].id })
    }
    if (edit.at === undefined) t.refuse('Say where on the line: a value from ' + axisText(board, axis.min) + ' to ' + axisText(board, axis.max) + '.', { code: 'invalid_edit' })
    if (edit.at! < axis.min || edit.at! > axis.max || (axis.scale === 'log' && edit.at! <= 0)) {
      t.refuse('The line runs from ' + axisText(board, axis.min) + ' to ' + axisText(board, axis.max) + '.', { cardId: card.id, limits: { field: 'at', min: axis.min, max: axis.max, reasons: {} } })
    }
    let row: string | undefined
    if (edit.row !== undefined) {
      if (!axis.rows) t.refuse('This timeline has no rows.', { code: 'not_on_this_board' })
      const name = typeof edit.row === 'object' ? edit.row.id : String(edit.row).trim().toLowerCase()
      row = axis.rows!.find(item => item.id === name || item.label.toLowerCase() === name)?.id ?? t.refuse('There is no row ' + said(String(typeof edit.row === 'object' ? edit.row.id : edit.row)) + ' on this timeline.', { code: 'unknown_reference' })
    }
    const next = t.settle(axisPlace(board, card.id, edit.at!, row), board.lanes[0].id, card.id)
    const placed = next.cards.find(item => item.id === card.id)!
    return t.done(next, said(card.label) + ' is at ' + axisText(next, placed.at!) + (placed.row && axis.rows ? ' on ' + said(axis.rows.find(item => item.id === placed.row)!.label) : '') + '.', { cardId: card.id, laneId: board.lanes[0].id })
  }
  if (edit.kind === 'set_value') {
    const own = axisAnswerCards(board)
    const card = edit.card !== undefined ? t.card(edit.card) : own.length === 1 ? board.cards.find(item => item.id === own[0])! : t.refuse('Say which chip.', { code: 'invalid_edit' })
    if (axisLocked(board).has(card.id)) t.refuse(said(card.label) + ' is an anchor: it stays put.', { cardId: card.id })
    const inside = (value: number) => value >= axis.min && value <= axis.max && (axis.scale !== 'log' || value > 0)
    if (axis.range) {
      if (edit.low === undefined || edit.high === undefined || edit.value !== undefined) t.refuse('This estimate takes a range: give low and high.', { code: 'invalid_edit' })
      if (!inside(edit.low!) || !inside(edit.high!)) t.refuse('The line runs from ' + axisText(board, axis.min) + ' to ' + axisText(board, axis.max) + '.', { cardId: card.id })
      const next = t.settle(axisSetRange(board, card.id, edit.low!, edit.high!), board.lanes[0].id, card.id)
      const range = next.cards.find(item => item.id === card.id)!.range!
      return t.done(next, said(card.label) + ' runs from ' + axisText(next, range[0]) + ' to ' + axisText(next, range[1]) + '.', { cardId: card.id })
    }
    if (edit.value === undefined || edit.low !== undefined || edit.high !== undefined) t.refuse('Give one value.', { code: 'invalid_edit' })
    if (!inside(edit.value!)) t.refuse('The line runs from ' + axisText(board, axis.min) + ' to ' + axisText(board, axis.max) + '.', { cardId: card.id })
    const next = t.settle(axisPlace(board, card.id, edit.value!), board.lanes[0].id, card.id)
    return t.done(next, said(card.label) + ' is at ' + axisText(next, next.cards.find(item => item.id === card.id)!.at!) + '.', { cardId: card.id })
  }
  if (edit.kind === 'set_axis') {
    const changed: AxisFields = { ...axis }
    for (const key of ['min', 'max', 'tick'] as const) if (edit[key] !== undefined) changed[key] = edit[key]!
    if (edit.unit !== undefined) changed.unit = edit.unit
    if (edit.scale !== undefined) changed.scale = edit.scale
    let fixed: AxisFields
    try { fixed = readAxis(changed) } catch (error) { return t.refuse((error as Error).message, { code: 'refused' }) }
    // Chips that no longer fit the line go back to the tray, and say so.
    const off = board.cards.filter(card => card.at !== undefined && (card.at < fixed.min || card.at > fixed.max || (card.range && card.range[1] > fixed.max)) && !axisLocked(board).has(card.id))
    let next: Workshop = { ...board, axis: fixed }
    for (const card of off) next = axisPlace(next, card.id, null)
    next = t.settle(next)
    return t.done(next, 'The line runs from ' + axisText(next, fixed.min) + ' to ' + axisText(next, fixed.max) + (off.length ? '; ' + off.length + (off.length === 1 ? ' chip went' : ' chips went') + ' back to ' + board.lanes[1].label : '') + '.')
  }
  if (edit.kind === 'add_card') {
    const label = (edit.label ?? '').replace(/\s+/g, ' ').trim() || 'New ' + axisNewCard(board)
    let n = 1
    while (board.cards.some(card => card.id === 'chip-' + n)) n++
    const card: WorkshopCard = { id: 'chip-' + n, label: label.slice(0, 80), laneId: board.lanes[1].id }
    const next = t.settle({ ...board, cards: [...board.cards, card] }, board.lanes[1].id, card.id)
    return t.done(next, 'Added ' + said(card.label) + ' to ' + board.lanes[1].label + '.', { cardId: card.id, laneId: board.lanes[1].id })
  }
  if (edit.kind === 'move_card') {
    const card = t.card(edit.card)
    const lane = t.lane(edit.lane)
    if (lane.id === board.lanes[1].id) return axisEdit(board, { kind: 'place_card', card: { id: card.id }, tray: true }, t)
    if (card.at !== undefined) return t.done(board, said(card.label) + ' is on the line already. Say where: place it at a value.', { cardId: card.id })
    // Onto the line with no value said: the middle of the line, ready to be dragged.
    return axisEdit(board, { kind: 'place_card', card: { id: card.id }, at: axisValueAt(axis, 0.5) }, t)
  }
  return null
}

const axisNewCard = (board: Workshop) => board.axis?.mode === 'place' ? 'chip' : board.axis?.mode === 'spectrum' ? 'answer' : 'guess'

function axisFixed(before: Workshop, after: Workshop): string | null {
  const say = JSON.stringify
  return say(before.behaviour?.rules) !== say(after.behaviour?.rules) && say(before.cards.map(card => [card.id, card.at, card.row, card.range])) !== say(after.cards.map(card => [card.id, card.at, card.row, card.range]))
    ? 'Change the rules on their own, then move chips.' : null
}

/** The axis board's part of the one gate (see kinds.ts). */
export const axisRules: BusinessBoardRules = {
  kind: 'axis',
  cards: [axisLimits.cards, 'An axis board holds up to ' + axisLimits.cards + ' chips.'],
  rulebook: axisFamily,
  fixed: axisFixed,
  drags: board => JSON.stringify([board.axis, [...axisLocked(board)]]),
  readCard(raw, card, read) {
    if (raw.at !== undefined) card.at = num(raw.at, 'A chip’s place on the line is a number.')
    if (raw.row !== undefined) card.row = read.id(raw.row)
    if (raw.range !== undefined) {
      if (!Array.isArray(raw.range) || raw.range.length !== 2) fail('A range is a low and a high end.')
      card.range = [num((raw.range as unknown[])[0], 'A range’s low end is a number.'), num((raw.range as unknown[])[1], 'A range’s high end is a number.')]
    }
  },
  readBoard(raw, board) {
    board.axis = readAxis(raw.axis)
  },
  validate: validateAxis,
  planMove(board, cardId, laneId) {
    const card = board.cards.find(item => item.id === cardId)
    if (!card || !board.lanes.some(lane => lane.id === laneId) || axisLocked(board).has(cardId)) return card && card.laneId === laneId ? board : null
    if (card.laneId === laneId) return board
    return axisPlace(board, cardId, laneId === board.lanes[1].id ? null : axisValueAt(board.axis!, 0.5))
  },
  refusal(board, cardId) {
    const card = board.cards.find(item => item.id === cardId)
    return card && axisLocked(board).has(cardId) ? said(card.label) + ' is an anchor: it stays put.' : null
  },
  caption(board, laneId) {
    const n = board.cards.filter(card => card.laneId === laneId).length
    if (laneId === board.lanes[1].id) return n ? n + ' to place' : 'All placed'
    return n + (n === 1 ? ' placed' : ' placed')
  },
  cardText: (board, card) => card.range ? card.label + '\n' + axisText(board, card.range[0]) + ' to ' + axisText(board, card.range[1]) : card.at !== undefined ? card.label + '\n' + axisText(board, card.at) : card.label,
  noteText: (_board, card) => card.label,
  fromNote: (_board, text, unnamed) => ({ label: (text.replace(/\s+/g, ' ').trim() || unnamed).slice(0, 80) }),
  newCard: axisNewCard,
  renamed: (_board, _cardId, text) => ({ label: text.replace(/\s+/g, ' ').trim(), edits: [] }),
  edit: axisEdit,
}
registerWorkshopRules(axisRules)

// ---------------------------------------------------------------------------------------------
// The axis board's own edits join the one edit table as this module loads (as the nest board's do).

const axisOnly: WorkshopBoardKind[] = ['axis']
const cardField = (about: string, optional = false): WorkshopEditField => ({ type: 'ref', of: 'card', about, ...(optional && { optional: true }) }) as WorkshopEditField
const numberField = (about: string): WorkshopEditField => ({ type: 'number', optional: true, about }) as WorkshopEditField
function extendAxisEdits(more: { kinds: WorkshopEditKind[]; boards: Partial<Record<WorkshopEditKindName, WorkshopBoardKind[]>>; rules: { kinds: string[]; keys: Record<string, unknown> }; not: WorkshopEditKindName[] }) {
  const entryOf = (kind: string) => workshopEditKinds.find(item => item.kind === kind)
  for (const entry of more.kinds) if (!entryOf(entry.kind)) workshopEditKinds.push(entry)
  for (const [kind, boards] of Object.entries(more.boards)) for (const board of boards!) {
    const entry = entryOf(kind)
    if (entry && !entry.boards.includes(board)) { entry.boards.push(board); delete entry.refusals[board] }
  }
  // Edits every board listed that an axis board does not take (its two areas are fixed).
  for (const kind of more.not) {
    const entry = entryOf(kind)
    if (entry && entry.boards.includes('axis')) { entry.boards = entry.boards.filter(board => board !== 'axis'); entry.refusals.axis = 'An axis board keeps its line and its tray.' }
  }
  workshopRuleSchema.kinds.push(...more.rules.kinds.filter(kind => !workshopRuleSchema.kinds.includes(kind)))
  for (const [key, schema] of Object.entries(more.rules.keys)) if (!(key in workshopRuleSchema.keys)) workshopRuleSchema.keys[key] = schema
}
extendAxisEdits({
  kinds: [
    { kind: 'place_card', summary: 'Axis board (timeline, estimate, spectrum): place a chip at a value on the line (snapped to its step), on a row of a timeline with rows; or tray: true to take it back to the tray.', intent: true,
      fields: { card: cardField('The chip.'), at: numberField('The value: a year, a month (year × 12 + month − 1), a number or a percent, on the line.'),
        row: { type: 'ref', of: 'lane', optional: true, about: 'A timeline with rows: the row, by id or name.' } as WorkshopEditField,
        tray: { type: 'flag', optional: true, about: 'True to take the chip back to the tray.' } as WorkshopEditField }, boards: axisOnly, refusals: {} },
    { kind: 'set_value', summary: 'Estimate or spectrum: set the marker’s value, or a range estimate’s low and high ends.', intent: true,
      fields: { card: cardField('The marker. Left out, the board’s one marker.', true), value: numberField('Its value, on the line.'),
        low: numberField('A range: its low end.'), high: numberField('A range: its high end.') }, boards: axisOnly, refusals: {} },
    { kind: 'set_axis', summary: 'Axis board: change the line: its ends, unit, tick or scale. Chips that no longer fit go back to the tray.', intent: false,
      fields: { min: numberField('Where the line starts.'), max: numberField('Where it ends.'), tick: numberField('The space between its marks.'),
        unit: { type: 'choice', values: [...units], optional: true, about: 'year, month, day, number or percent.' } as WorkshopEditField,
        scale: { type: 'choice', values: ['linear', 'log'], optional: true, about: 'linear or log (a log line starts above 0).' } as WorkshopEditField }, boards: axisOnly, refusals: {} },
  ],
  boards: { add_rule: axisOnly, set_rule: axisOnly, remove_rule: axisOnly },
  not: ['set_lane_capacity', 'set_card_lanes', 'set_presentation_order', 'present_lane', 'remove_lane'],
  rules: { kinds: ['axisSnap', 'axisRows', 'axisSpacing', 'rangeWidth'],
    keys: { step: { type: 'number', exclusiveMinimum: 0 }, cards: { anyOf: [{ enum: ['any', 'own'] }, { type: 'array', items: { type: 'string', maxLength: 64 }, minItems: 1, maxItems: 6 }] },
      min: { type: 'number', minimum: 0 }, as: { enum: ['counts', 'distribution'] }, truth: { type: 'boolean' } } },
})

// ---------------------------------------------------------------------------------------------
// Samples and the add_component builder.

const presetRule = (n: number, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'warn'): Rule =>
  ({ id: 'rule-' + n, on: true, severity, set: { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' }, ...body }) as unknown as Rule

/** A timeline: era 1 of modern AI, six moments to place, one anchor. */
export function timelineSample(): Workshop {
  return {
    version: 1, kind: 'axis', title: 'Place on a timeline', callout: { kicker: 'Place it', text: 'Drop each moment on its year.' },
    axis: { scale: 'linear', min: 2008, max: 2018, unit: 'year', tick: 1, mode: 'place' },
    lanes: [{ id: 'line', label: 'Timeline' }, { id: 'tray', label: 'To place' }],
    cards: [
      { id: 'deepmind', label: 'DeepMind is founded', laneId: 'tray' }, { id: 'watson', label: 'Watson wins Jeopardy!', laneId: 'tray' },
      { id: 'alexnet', label: 'AlexNet wins ImageNet', laneId: 'tray' }, { id: 'gans', label: 'GANs are introduced', laneId: 'tray' },
      { id: 'openai', label: 'OpenAI is founded', laneId: 'tray' }, { id: 'alphago', label: 'AlphaGo beats Lee Sedol', laneId: 'tray' },
    ],
    behaviour: { version: 1, rev: 0, rules: [presetRule(1, { kind: 'axisSnap', step: 1 }, 'refuse'), presetRule(2, { kind: 'axisSpacing', min: 1 })] },
  }
}

/** An estimate on a log line: how big was GPT-3, with GPT-2's size as an anchor. */
export function estimateSample(): Workshop {
  return {
    version: 1, kind: 'axis', title: 'Estimate', callout: { kicker: 'Estimate', text: 'How many parameters did GPT-3 have?' },
    axis: { scale: 'log', min: 1e8, max: 1e13, unit: 'number', tick: 1, mode: 'estimate', format: 'count', anchors: [{ label: 'GPT-2: 1.5 billion', at: 1.5e9 }] },
    lanes: [{ id: 'line', label: 'Your estimate' }, { id: 'tray', label: 'Your marker' }],
    cards: [{ id: 'guess', label: 'My guess', laneId: 'tray' }],
    behaviour: { version: 1, rev: 0, rules: [presetRule(1, { kind: 'axisSnap', step: 0.1 }, 'refuse'), presetRule(2, { kind: 'tally', show: 'after-answer', as: 'distribution' })] },
  }
}

/** A spectrum: where do you stand, and where does the room stand. */
export function spectrumSample(): Workshop {
  return {
    version: 1, kind: 'axis', title: 'Where do you stand?', callout: { kicker: 'Where do you stand?', text: 'Drag your marker to where you stand.' },
    axis: { scale: 'linear', min: 0, max: 100, unit: 'number', tick: 10, mode: 'spectrum', labels: ['Not at all', 'Completely'] },
    lanes: [{ id: 'line', label: 'Where you stand' }, { id: 'tray', label: 'Your marker' }],
    cards: [{ id: 'me', label: 'Me', laneId: 'tray' }],
    behaviour: { version: 1, rev: 0, rules: [presetRule(1, { kind: 'axisSnap', step: 5 }, 'refuse'), presetRule(2, { kind: 'tally', show: 'after-answer', as: 'distribution' })] },
  }
}

export const axisSamples = { timeline: timelineSample, estimate: estimateSample, spectrum: spectrumSample }

/** What add_component takes for each axis kind (chat, MCP and exec). */
export type AxisComponentInput =
  | { kind: 'timeline'; title: string; range: [number, number]; unit: 'year' | 'month' | 'day'; chips?: string[]; rows?: string[] }
  | { kind: 'estimate'; title: string; scale: AxisScale; min: number; max: number; unit: AxisUnit; range?: boolean; anchors?: { label: string; at: number }[] }
  | { kind: 'spectrum'; title: string; labels: [string, string] }

const slugOf = (label: string, taken: Set<string>, prefix: string) => {
  const base = (label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || prefix)
  let id = /^[a-z0-9]/.test(base) ? base : prefix + '-' + base, n = 2
  while (taken.has(id)) id = base + '-' + n++
  taken.add(id)
  return id
}

/**
 * An estimate line's tick and snap step. A linear line of plain numbers with whole ends, whose tenth is not whole, ticks
 * on a whole divisor of its span near a tenth of it and snaps to whole numbers (4 to 32 characters: a tick every 2, a
 * step of 1), so a whole answer such as 16 can be placed exactly; without it the step is a tenth of a 2.8 tick and 16
 * is out of reach (16.04 at best). Any other line ticks every tenth of its span (a log line every power of ten) and
 * keeps the default step (axisStep).
 */
export function estimateLine(axis: { scale: AxisScale; min: number; max: number; unit: AxisUnit }): { tick: number; step?: number } {
  if (axis.scale === 'log') return { tick: 1 }
  const span = axis.max - axis.min, tenth = span / 10
  if (axis.unit !== 'number' || !Number.isInteger(axis.min) || !Number.isInteger(axis.max) || span < 1 || Number.isInteger(tenth)) return { tick: Math.max(tenth, Number.MIN_VALUE) }
  let tick = 1
  for (let d = 1; d <= Math.min(span, Math.ceil(tenth * 3)); d++) if (span % d === 0 && Math.abs(d - tenth) <= Math.abs(tick - tenth)) tick = d
  return { tick, step: 1 }
}

/**
 * The board add_component makes for a timeline, an estimate or a spectrum, from what a person or an agent said: a
 * title, the line's range and unit, and the chips (a timeline), or the scale and anchors (an estimate), or the words
 * at each end (a spectrum). Checked by the one gate before it is returned. Lowercase prose only in what it seeds.
 */
export function buildAxisComponent(input: AxisComponentInput): Workshop {
  const title = plain(input.title, 120, 'A title')
  if (input.kind === 'timeline') {
    const [min, max] = Array.isArray(input.range) ? input.range : fail('A timeline needs its range: [start, end].')
    const span = max - min
    const tick = input.unit === 'year' ? Math.max(1, Math.ceil(span / 20)) : input.unit === 'month' ? (span > 36 ? 12 : span > 12 ? 3 : 1) : Math.max(1, Math.ceil(span / 30))
    const taken = new Set<string>()
    const chips = (input.chips ?? []).slice(0, axisLimits.chips).map(label => ({ id: slugOf(label, taken, 'chip'), label: plain(label, 80, 'A chip'), laneId: 'tray' }))
    const rowIds = new Set<string>()
    const rows = input.rows?.length ? input.rows.map(label => ({ id: slugOf(label, rowIds, 'row'), label: plain(label, axisLimits.label, 'A row') })) : undefined
    return validateAxisBoard({ version: 1, kind: 'axis', title, callout: { kicker: 'Place it', text: title },
      axis: { scale: 'linear', min, max, unit: input.unit, tick, mode: 'place', ...(rows && { rows }) },
      lanes: [{ id: 'line', label: 'Timeline' }, { id: 'tray', label: 'To place' }],
      cards: chips.length ? chips : [{ id: 'chip-1', label: 'First event', laneId: 'tray' }],
      behaviour: { version: 1, rev: 0, rules: [presetRule(1, { kind: 'axisSnap', step: 1 }, 'refuse'), presetRule(2, { kind: 'axisSpacing', min: 1 })] } })
  }
  if (input.kind === 'estimate') {
    const { tick, step } = estimateLine(input)
    return validateAxisBoard({ version: 1, kind: 'axis', title, callout: { kicker: 'Estimate', text: title },
      axis: { scale: input.scale, min: input.min, max: input.max, unit: input.unit, tick, mode: 'estimate', ...(input.range && { range: true as const }), ...(input.anchors?.length && { anchors: input.anchors }) },
      lanes: [{ id: 'line', label: 'Your estimate' }, { id: 'tray', label: 'Your marker' }],
      cards: [{ id: 'guess', label: input.range ? 'My range' : 'My guess', laneId: 'tray' }],
      behaviour: { version: 1, rev: 0, rules: [presetRule(1, { kind: 'tally', show: 'after-answer', as: 'distribution' }), ...(step ? [presetRule(2, { kind: 'axisSnap', step }, 'refuse')] : [])] } })
  }
  if (input.kind === 'spectrum') {
    const labels = Array.isArray(input.labels) && input.labels.length === 2 ? input.labels : fail('A spectrum needs the words at its two ends.')
    return validateAxisBoard({ ...spectrumSample(), title, callout: { kicker: 'Where do you stand?', text: title },
      axis: { ...spectrumSample().axis!, labels: [plain(labels[0], axisLimits.label, 'An end’s words'), plain(labels[1], axisLimits.label, 'An end’s words')] } })
  }
  return fail('An axis component is a timeline, an estimate or a spectrum.')
}

/** A board this module made, through the one gate. */
const validateAxisBoard = (board: Workshop): Workshop => validateWorkshop(board)

// ---------------------------------------------------------------------------------------------
// Drawing helpers shared by the kit (slateboxjs/boards/axis) and the tests: pure, no DOM.

/** Where a value sits along a line `width` wide that starts `pad` in, in board units. */
export function axisX(board: Pick<Workshop, 'axis'>, value: number, width: number, pad: number): number {
  return pad + axisFraction(board.axis!, value) * (width - 2 * pad)
}

/** The value a board x means on a line `width` wide that starts `pad` in (before snapping). */
export function axisValueOfX(board: Pick<Workshop, 'axis'>, x: number, width: number, pad: number): number {
  return axisValueAt(board.axis!, (x - pad) / (width - 2 * pad))
}

/** The ticks a line draws: values with their words. A log line marks each power of ten; a linear one every tick. */
export function axisTicks(board: Pick<Workshop, 'axis'>): { at: number; text: string; major: boolean }[] {
  const axis = board.axis!
  const out: { at: number; text: string; major: boolean }[] = []
  if (axis.scale === 'log') {
    for (let e = Math.ceil(Math.log10(axis.min) - 1e-9); 10 ** e <= axis.max * (1 + 1e-9); e++) out.push({ at: 10 ** e, text: axisValueText(axis, 10 ** e), major: true })
    return out
  }
  const first = Math.ceil((axis.min - 1e-9) / axis.tick) * axis.tick
  const labelled = Math.max(1, Math.ceil(((axis.max - axis.min) / axis.tick) / 12))
  let i = 0
  for (let v = first; v <= axis.max + 1e-9; v += axis.tick, i++) out.push({ at: Number(v.toPrecision(12)), text: axisValueText(axis, v), major: i % labelled === 0 })
  return out
}

/**
 * The class's spread, as a histogram the host passes (Workshop.tally as distribution): `bins` equal slices of the line
 * (in its own scale), their counts, and the median. Each bar's box along a line `width` wide, `height` tall at most.
 */
export function axisHistogram(board: Workshop, width: number, pad: number, height: number): { x: number; w: number; h: number; n: number }[] {
  const tally = board.tally
  if (!tally || tally.as !== 'distribution') return []
  const bins = tally.bins
  const most = Math.max(1, ...bins)
  const inner = width - 2 * pad
  return bins.map((n, i) => ({ x: pad + (i / bins.length) * inner, w: inner / bins.length, h: (n / most) * height, n }))
}

/**
 * How near a guess came, as the drift line is colored: within the key's full mark, its half mark, or off. The board's
 * accept and refuse inks (the app's dark canvas lifts them), so the truth reads in light and dark mode alike; a board
 * on a designed slate takes its own from its palette (the kit's axisInk).
 */
export const closenessInk = Object.freeze({ full: 'var(--slatebox-board-accept, #1f7a5c)', half: 'var(--slatebox-board-half, #b45309)', off: 'var(--slatebox-board-refuse, #c2410c)' })

