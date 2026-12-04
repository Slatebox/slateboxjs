import { describe, expect, it } from 'vitest'
import {
  applyWorkshopEdits, describeWorkshopEdits, gradeResponse, readResponse, readTally, validateWorkshop, workshopBoardKind,
  type QuizKey, type Workshop, type WorkshopEdit, type WorkshopEditResult,
} from '../../src/workshops/model'
import { axisResponse, axisRuleSentence, axisX, estimateSample, spectrumSample, timelineSample, axisTicks } from '../../src/workshops/rules'
import { behaviourLines, checkBehaviour, ruleSentence } from '../../src/workshops/behaviour'
import { catalogPreset } from '../../src/workshops/catalog'
import { axisDragBehavior, axisEditsBetween, axisKit, axisLayout, paintAxis } from '../../src/boards/axis'

// Round 2, E2: the axis board (timeline, estimate, spectrum) — its fields and rules through the one gate, the native
// vary drag (pointer x to a snapped value, rows by closest), the truth overlay drawn only from the host's release, the
// class's spread, and the edits that let a team use it on any slate.

const set = { by: 'Tim', at: '2026-12-04T10:00:00.000Z', via: 'chat' as const }
const rule = (id: string, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'refuse') => ({ id, on: true, severity, set, ...body })
const ok = (result: WorkshopEditResult): Workshop => { if ('refused' in result) throw new Error('refused: ' + result.refused.reason); return result.workshop }
const no = (result: WorkshopEditResult) => { if (!('refused' in result)) throw new Error('expected a refusal'); return result.refused.reason }
const apply = (board: Workshop, ...edits: WorkshopEdit[]) => applyWorkshopEdits(board, edits, { actor: { by: 'Tim', via: 'chat' }, now: set.at })
const withRules = (board: Workshop, ...rules: unknown[]) => validateWorkshop({ ...board, behaviour: { version: 1, rev: 1, rules } })

const timeline = () => validateWorkshop(timelineSample())
const estimate = () => validateWorkshop(estimateSample())
const spectrum = () => validateWorkshop(spectrumSample())
const rangeEstimate = (extra: unknown[] = []) => withRules({ ...estimateSample(), axis: { scale: 'linear', min: 0, max: 60, unit: 'percent', tick: 5, mode: 'estimate', range: true } } as Workshop,
  rule('snap', { kind: 'axisSnap', step: 0.5 }), ...extra)
const rowsTimeline = () => withRules({ ...timelineSample(), axis: { ...timelineSample().axis!, rows: [{ id: 'deepmind-row', label: 'DeepMind' }, { id: 'openai-row', label: 'OpenAI' }, { id: 'other-row', label: 'Others' }] } } as Workshop,
  rule('snap', { kind: 'axisSnap', step: 1 }), rule('rows', { kind: 'axisRows', cards: 'own' }))

/** The point a chip's middle is at when it sits on `value` (the drag's grab is the chip's middle). */
function pointAt(board: Workshop, cardId: string, value: number, y?: number) {
  const g = axisLayout(board)
  const part = g.parts.find(item => item.name === 'card-' + cardId)!
  return { grab: { x: part.width / 2, y: part.height / 2 }, point: { x: axisX(board, value, g.width, g.pad), y: y ?? g.bands[0].top + g.bands[0].height / 2 } }
}

describe('the axis board through the one gate', () => {
  it('reads each preset as kind axis, with its line, chips in the tray and its rules', () => {
    for (const board of [timeline(), estimate(), spectrum()]) {
      expect(board.kind).toBe('axis')
      expect(workshopBoardKind(board)).toBe('axis')
      expect(board.cards.every(card => card.laneId === 'tray' && card.at === undefined)).toBe(true)
    }
    expect(estimate().axis).toMatchObject({ scale: 'log', min: 1e8, max: 1e13, anchors: [{ label: 'GPT-2: 1.5 billion', at: 1.5e9 }] })
    expect(spectrum().axis!.labels).toEqual(['Not at all', 'Completely'])
  })

  it('refuses values off the line, a log line at 0, chips in the tray with a value, and a range where the board takes points', () => {
    const placed = (card: Record<string, unknown>) => () => validateWorkshop({ ...timelineSample(), cards: [{ id: 'watson', label: 'Watson', laneId: 'line', ...card }] })
    expect(placed({ at: 2030 })).toThrow(/off the axis: it runs from 2008 to 2018/)
    expect(placed({ at: 2011 })).not.toThrow()
    expect(placed({})).toThrow(/needs a value/)
    expect(() => validateWorkshop({ ...timelineSample(), cards: [{ id: 'w', label: 'W', laneId: 'tray', at: 2011 }] })).toThrow(/waits in the tray/)
    expect(placed({ at: 2011, range: [2010, 2012] })).toThrow(/takes single values/)
    expect(placed({ at: 'soon' })).toThrow(/is a number/)
    expect(() => validateWorkshop({ ...estimateSample(), axis: { ...estimateSample().axis!, min: 0 } })).toThrow(/log axis starts above 0/)
    expect(() => validateWorkshop({ ...timelineSample(), axis: { ...timelineSample().axis!, max: 2000 } })).toThrow(/ends after it starts/)
    expect(() => validateWorkshop({ ...timelineSample(), axis: { ...timelineSample().axis!, tick: 0.01 } })).toThrow(/at most 60 ticks/)
    expect(() => validateWorkshop({ ...timelineSample(), axis: { ...timelineSample().axis!, range: true } })).toThrow(/Only an estimate takes a range/)
    expect(() => validateWorkshop({ ...estimateSample(), axis: { ...estimateSample().axis!, anchors: [{ label: 'Too big', at: 1e14 }] } })).toThrow(/anchor sits on the axis/)
    expect(() => validateWorkshop({ ...spectrumSample(), cards: [{ id: 'me', label: 'Me', laneId: 'tray' }, { id: 'you', label: 'You', laneId: 'tray' }] })).toThrow(/one marker/)
    expect(() => validateWorkshop({ ...rangeEstimate(), cards: [{ id: 'guess', label: 'G', laneId: 'line', at: 10 }] })).toThrow(/low and a high end/)
  })

  it('a spectrum never has an answer rule; an estimate grades an estimate question, not a timeline one', () => {
    const answer = (type: string) => rule('answer', { kind: 'answer', questions: [{ qid: 'q', type, keyRef: 'k' }] }, 'warn')
    expect(() => withRules(spectrum(), answer('estimate'))).toThrow(/no right answer/)
    expect(() => withRules(estimate(), answer('place'))).toThrow(/answered on a timeline/)
    expect(withRules(estimate(), answer('estimate')).behaviour!.rules[0]).toMatchObject({ kind: 'answer' })
    expect(() => withRules(timeline(), answer('rank'))).toThrow(/grades a timeline question \(place\) or an estimate/)
  })

  it('reads its own rules and says each in a generated sentence', () => {
    const board = withRules({ ...rangeEstimate(), behaviour: undefined } as Workshop, rule('snap', { kind: 'axisSnap', step: 0.5 }), rule('width', { kind: 'rangeWidth', min: 2, max: 20 }),
      rule('tally', { kind: 'tally', show: 'after-answer', as: 'distribution' }, 'warn'), rule('reveal', { kind: 'reveal', after: 'answer', truth: true }, 'warn'))
    expect(behaviourLines(board)).toEqual([
      'Drag the marker along the line; Your marker holds what is not placed yet.',
      'Values snap to every 0.5 points.',
      'A range is 2 points to 20 points wide.',
      'Under the line, everyone’s answers show as a spread, once you have answered.',
      'The true answers show beside yours once you answer.',
    ])
    const rows = rowsTimeline()
    expect(ruleSentence(rows.behaviour!.rules[1], rows)).toBe('Each chip sits on its own row.')
    const pinned = withRules({ ...timelineSample(), cards: [...timelineSample().cards, { id: 'chatgpt', label: 'ChatGPT', laneId: 'line', at: 2017 }] } as Workshop,
      rule('pin', { kind: 'locked', cards: ['chatgpt'] }), rule('space', { kind: 'axisSpacing', min: 1 }, 'warn'))
    expect(behaviourLines(pinned)).toContain('“ChatGPT” is an anchor: it stays put.')
    expect(behaviourLines(pinned)).toContain('Chips closer than 1 year fan out, so none hides another.')
    expect(axisRuleSentence(estimate().behaviour!.rules[0], estimate())).toBe('Values snap to two figures.')
  })

  it('refuses rules that make no sense here, never diluting the rulebook', () => {
    const bad = (body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'refuse') => () => withRules(timeline(), rule('r', body, severity))
    expect(bad({ kind: 'axisSpacing', min: 1 })).toThrow(/Spacing never refuses/)
    expect(bad({ kind: 'axisSnap', step: 0 })).toThrow(/more than 0/)
    expect(bad({ kind: 'axisRows', cards: 'own' })).toThrow(/Rows need a timeline with rows/)
    expect(bad({ kind: 'rangeWidth', max: 3 })).toThrow(/range width needs an estimate that takes a range/)
    expect(bad({ kind: 'locked', cards: ['ghost'] })).toThrow(/chips on the board/)
    expect(bad({ kind: 'capacity', where: 'line', max: 2 })).toThrow(/does not know the rule capacity/)
    expect(bad({ kind: 'axisSnap', step: 1, max: 2 })).toThrow(/does not take max/)
    expect(() => withRules(timeline(), rule('a', { kind: 'axisSnap', step: 1 }), rule('b', { kind: 'axisSnap', step: 2 }))).toThrow(/one axisSnap rule/)
  })
})

describe('the native vary drag (axisDragBehavior): pointer x to a snapped value', () => {
  it('linear: the chip’s middle over 2012.4 lands on 2012 (snapped to a year); over the far end it stays on the line', () => {
    const board = timeline()
    const { grab, point } = pointAt(board, 'alexnet', 2012.4)
    const drag = axisDragBehavior(board, 'alexnet', grab)!
    const next = drag(point)
    expect(next.cards.find(card => card.id === 'alexnet')).toMatchObject({ laneId: 'line', at: 2012 })
    expect(drag({ ...point, x: point.x + 9999 }).cards.find(card => card.id === 'alexnet')!.at).toBe(2018)
    expect(validateWorkshop(next).cards.find(card => card.id === 'alexnet')!.at).toBe(2012)
  })

  it('log: pointer x maps through log10, snapped to two figures (175 billion, not 174.3)', () => {
    const board = estimate()
    const g = axisLayout(board)
    const { grab } = pointAt(board, 'guess', 1.743e11)
    const x = g.pad + ((Math.log10(1.743e11) - 8) / 5) * (g.width - 2 * g.pad)
    const next = axisDragBehavior(board, 'guess', grab)!({ x, y: g.bands[0].top + 40 })
    expect(next.cards[0].at).toBeCloseTo(1.7e11, -8)
    // A decade further right is ten times more.
    const decade = (g.width - 2 * g.pad) / 5
    expect(axisDragBehavior(board, 'guess', grab)!({ x: x + decade, y: g.bands[0].top + 40 }).cards[0].at).toBeCloseTo(1.7e12, -9)
  })

  it('rows: the row is the band nearest the chip’s middle; let go well below the line, it goes back to the tray', () => {
    const board = rowsTimeline()
    const g = axisLayout(board)
    const { grab } = pointAt(board, 'openai', 2015)
    const drag = axisDragBehavior(board, 'openai', grab)!
    const x = axisX(board, 2015, g.width, g.pad)
    expect(drag({ x, y: g.bands[1].top + 20 }).cards.find(card => card.id === 'openai')!.row).toBe('openai-row')
    expect(drag({ x, y: g.bands[2].top + g.bands[2].height - 10 }).cards.find(card => card.id === 'openai')!.row).toBe('other-row')
    expect(drag({ x, y: g.bands[0].top }).cards.find(card => card.id === 'openai')!.row).toBe('deepmind-row')
    const placed = drag({ x, y: g.bands[1].top + 20 })
    const back = axisDragBehavior(placed, 'openai', grab)!({ x, y: g.lineY + 200 })
    expect(back.cards.find(card => card.id === 'openai')).toMatchObject({ laneId: 'tray' })
    expect(back.cards.find(card => card.id === 'openai')!.at).toBeUndefined()
  })

  it('a range: its middle moves both ends; its grips keep low at or below high and within rangeWidth', () => {
    const board = ok(apply(rangeEstimate([rule('width', { kind: 'rangeWidth', max: 20 })]), { kind: 'set_value', low: 10, high: 20 }))
    const g = axisLayout(board)
    const body = g.parts.find(part => part.name === 'card-guess')!
    const moved = axisDragBehavior(board, 'guess', { x: body.width / 2, y: 10 })!({ x: axisX(board, 25, g.width, g.pad), y: body.y + 10 })
    expect(moved.cards[0].range).toEqual([20, 30])
    const lo = g.parts.find(part => part.name === 'handle-lo-guess')!
    const grip = axisKit.handleDrag(board, 'handle-lo-guess', { x: lo.width / 2, y: 10 }, {})!
    expect(grip({ x: axisX(board, 14, g.width, g.pad), y: 0 }).next.cards[0].range).toEqual([14, 20])
    const past = grip({ x: axisX(board, 40, g.width, g.pad), y: 0 })
    expect(past.next.cards[0].range).toEqual([20, 20])
    expect(past.clampedReason).toMatch(/low end stays at or below the high end/)
    const hi = axisKit.handleDrag(board, 'handle-hi-guess', { x: 22, y: 10 }, {})!
    const wide = hi({ x: axisX(board, 55, g.width, g.pad), y: 0 })
    expect(wide.next.cards[0].range).toEqual([10, 30])
    expect(wide.clampedReason).toMatch(/as wide as the board allows/)
  })

  it('an anchor never drags; keys move a chip a step, Shift ten, Enter puts a tray chip on the line', () => {
    const pinned = withRules({ ...timelineSample(), cards: [...timelineSample().cards, { id: 'anchor', label: 'Anchor', laneId: 'line', at: 2017 }] } as Workshop, rule('pin', { kind: 'locked', cards: ['anchor'] }))
    expect(axisDragBehavior(pinned, 'anchor', { x: 0, y: 0 })).toBeNull()
    expect(axisKit.refusalAt(pinned, 'anchor', { x: 0, y: 0 }, { x: 0, y: 0 }, {})?.reason).toMatch(/anchor/)
    const placed = ok(apply(timeline(), { kind: 'place_card', card: 'watson', at: 2011 }))
    expect(axisKit.keyEdit!(placed, 'card-watson', { key: 'ArrowRight', shiftKey: false })).toEqual([{ kind: 'place_card', card: { id: 'watson' }, at: 2012 }])
    expect(axisKit.keyEdit!(placed, 'card-watson', { key: 'ArrowLeft', shiftKey: true })).toEqual([{ kind: 'place_card', card: { id: 'watson' }, at: 2008 }])
    expect(axisKit.keyEdit!(placed, 'card-alexnet', { key: 'Enter', shiftKey: false })).toEqual([{ kind: 'place_card', card: { id: 'alexnet' }, at: 2013 }])
    expect(axisKit.keyEdit!(placed, 'card-watson', { key: 'Escape', shiftKey: false })).toEqual([{ kind: 'place_card', card: { id: 'watson' }, tray: true }])
  })

  it('on a phone each answer chip has a stepper: − and + step its value, a finger’s size each', () => {
    const board = spectrum()
    const g = axisLayout(board, { narrow: true, width: 390 })
    const dec = g.parts.find(part => part.name === 'handle-dec-me')!, inc = g.parts.find(part => part.name === 'handle-inc-me')!
    expect([dec.width, dec.height, inc.width, inc.height]).toEqual([44, 44, 44, 44])
    const first = axisKit.handleDrag(board, 'handle-inc-me', { x: 0, y: 0 }, { narrow: true, width: 390 })!({ x: 0, y: 0 }).next
    expect(first.cards[0].at).toBe(50)
    expect(axisKit.handleDrag(first, 'handle-inc-me', { x: 0, y: 0 }, { narrow: true, width: 390 })!({ x: 0, y: 0 }).next.cards[0].at).toBe(55)
    expect(axisKit.handleDrag(first, 'handle-dec-me', { x: 0, y: 0 }, { narrow: true, width: 390 })!({ x: 0, y: 0 }).next.cards[0].at).toBe(45)
  })

  it('stacked chips fan out instead of hiding: two chips on one year sit at different heights', () => {
    const board = ok(apply(timeline(), { kind: 'place_card', card: 'gans', at: 2014 }, { kind: 'place_card', card: 'openai', at: 2014 }))
    const parts = axisLayout(board).parts
    const a = parts.find(part => part.name === 'card-gans')!, b = parts.find(part => part.name === 'card-openai')!
    expect(a.x).toBe(b.x)
    expect(Math.abs(a.y - b.y)).toBeGreaterThan(30)
  })
})

describe('edits, checks and the drag’s edits', () => {
  it('place_card, set_value and set_axis go through the one reducer; chat edits snap and stay on the line', () => {
    const board = ok(apply(timeline(), { kind: 'place_card', card: 'alexnet', at: 2012.3 }))
    expect(board.cards.find(card => card.id === 'alexnet')).toMatchObject({ laneId: 'line', at: 2012 })
    expect(no(apply(timeline(), { kind: 'place_card', card: 'alexnet', at: 2040 }))).toMatch(/runs from 2008 to 2018/)
    const back = ok(apply(board, { kind: 'place_card', card: 'alexnet', tray: true }))
    expect(back.cards.find(card => card.id === 'alexnet')!.laneId).toBe('tray')
    const guess = ok(apply(estimate(), { kind: 'set_value', value: 1.75e11 }))
    expect(guess.cards[0].at).toBe(1.8e11)
    expect(no(apply(estimate(), { kind: 'set_value', low: 1e9, high: 1e10 }))).toMatch(/Give one value/)
    const shrunk = ok(apply(board, { kind: 'set_axis', min: 2013, max: 2020 }))
    expect(shrunk.cards.find(card => card.id === 'alexnet')!.laneId).toBe('tray')
    expect(no(apply(board, { kind: 'set_axis', scale: 'log', min: 0 }))).toMatch(/log axis starts above 0/)
  })

  it('an anchor refuses a move; a chip on its own row is alone there; close chips warn and land', () => {
    const pinned = withRules({ ...timelineSample(), cards: [...timelineSample().cards, { id: 'anchor', label: 'Anchor', laneId: 'line', at: 2017 }] } as Workshop,
      rule('pin', { kind: 'locked', cards: ['anchor'] }), rule('space', { kind: 'axisSpacing', min: 1 }, 'warn'))
    expect(no(apply(pinned, { kind: 'place_card', card: 'anchor', at: 2016 }))).toMatch(/anchor: it stays put/)
    const close = checkBehaviour(pinned, ok(apply(pinned, { kind: 'place_card', card: 'alphago', at: 2017 })))
    expect(close).toEqual({ ok: true, warnings: ['“AlphaGo beats Lee Sedol” sits close to “Anchor”: they fan out so both show.'] })
    const rows = ok(apply(rowsTimeline(), { kind: 'place_card', card: 'deepmind', at: 2010, row: 'DeepMind' }))
    expect(no(apply(rows, { kind: 'place_card', card: 'alphago', at: 2016, row: 'deepmind-row' }))).toMatch(/own row. “DeepMind” already has one/)
  })

  it('the drag’s edits are place_card and set_value, so a drop goes through the same reducer', () => {
    const before = timeline()
    const { grab, point } = pointAt(before, 'watson', 2011)
    const after = axisDragBehavior(before, 'watson', grab)!(point)
    expect(axisEditsBetween(before, after)).toEqual([{ kind: 'place_card', card: { id: 'watson' }, at: 2011 }])
    expect(ok(apply(before, ...axisEditsBetween(before, after))).cards.find(card => card.id === 'watson')!.at).toBe(2011)
    const range = rangeEstimate()
    const set = ok(apply(range, { kind: 'set_value', low: 5, high: 15 }))
    expect(axisEditsBetween(range, set)).toEqual([{ kind: 'set_value', card: { id: 'guess' }, low: 5, high: 15 }])
  })
})

describe('the answer the board gives, graded, and the reveal drawn only from release.truth', () => {
  const graded = () => withRules(timeline(), rule('snap', { kind: 'axisSnap', step: 1 }), rule('answer', { kind: 'answer', questions: [{ qid: 'q', type: 'place', keyRef: 'k' }] }, 'warn'),
    rule('reveal', { kind: 'reveal', after: 'answer', truth: true }, 'warn'))
  const key: QuizKey = { k: { at: { deepmind: 2010, watson: 2011, alexnet: 2012, gans: 2014, openai: 2015, alphago: 2016 } } }

  it('axisResponse reads the learner’s board as values; readResponse and gradeResponse take it', () => {
    const board = ok(apply(graded(), { kind: 'place_card', card: 'watson', at: 2011 }, { kind: 'place_card', card: 'alexnet', at: 2013 }))
    const response = axisResponse(board)
    expect(response).toEqual({ t: 'values', at: { watson: 2011, alexnet: 2013 } })
    expect(readResponse(board, response)).toEqual(response)
    const result = gradeResponse(board, response, key).perQuestion[0]
    expect(result).toMatchObject({ points: 1.5, max: 6 })
    const ranged = ok(apply(rangeEstimate(), { kind: 'set_value', low: 10, high: 20 }))
    expect(axisResponse(ranged)).toEqual({ t: 'ranges', at: { guess: [10, 20] } })
  })

  it('draws no truth without release.truth, and none when the reveal does not ask for truth', () => {
    const board = ok(apply(graded(), { kind: 'place_card', card: 'watson', at: 2012 }))
    const truth = gradeResponse(board, axisResponse(board), key).perQuestion[0].truth!
    const roles = (shapes: ReturnType<typeof paintAxis>) => shapes.map(shape => (shape as { role?: string }).role).filter(Boolean) as string[]
    expect(roles(paintAxis(board, { layout: {} })).some(role => role.startsWith('axis-truth'))).toBe(false)
    expect(roles(paintAxis(board, { layout: {}, release: {} })).some(role => role.startsWith('axis-truth'))).toBe(false)
    const shown = paintAxis(board, { layout: {}, release: { truth } })
    expect(roles(shown).filter(role => role === 'axis-truth')).toHaveLength(6)
    expect(roles(shown)).toContain('axis-drift-half')
    const spot = shown.find(shape => (shape as { role?: string }).role === 'axis-truth') as { anim?: { kind: string } }
    expect(spot.anim?.kind).toBe('drop')
    // The same release on a board whose reveal does not draw the truth: nothing.
    const quiet = withRules(timeline(), rule('reveal', { kind: 'reveal', after: 'answer', notes: ['fact-1'] }, 'warn'))
    expect(roles(paintAxis(quiet, { layout: {}, release: { truth } })).some(role => role.startsWith('axis-truth'))).toBe(false)
    // The board's data never holds the truth: drawing it changed nothing on the board.
    expect(JSON.stringify(board)).not.toMatch(/2016/)
  })

  it('an estimate’s truth marker pulses; a log line ticks each power of ten', () => {
    const board = withRules(estimate(), rule('answer', { kind: 'answer', questions: [{ qid: 'q', type: 'estimate', keyRef: 'k' }] }, 'warn'), rule('reveal', { kind: 'reveal', after: 'answer', truth: true }, 'warn'))
    const placed = ok(apply(board, { kind: 'set_value', value: 1.5e10 }))
    const truth = gradeResponse(placed, axisResponse(placed), { k: { value: 1.75e11 } }).perQuestion[0].truth!
    const marker = paintAxis(placed, { layout: {}, release: { truth } }).find(shape => (shape as { role?: string }).role === 'axis-truth') as { anim?: { kind: string } }
    expect(marker.anim?.kind).toBe('pulse')
    expect(axisTicks(placed).map(tick => tick.text)).toEqual(['100 million', '1 billion', '10 billion', '100 billion', '1 trillion', '10 trillion'])
  })
})

describe('the class’s spread (tally as distribution) and a paired spectrum’s shift arrow', () => {
  it('reads a distribution tally (aggregates only) and refuses one that is not', () => {
    expect(readTally({ as: 'distribution', bins: [1, 4, 2], n: 7, median: 52 }, [])).toEqual({ as: 'distribution', bins: [1, 4, 2], n: 7, median: 52 })
    expect(() => readTally({ as: 'distribution', bins: [1], n: 1 }, [])).toThrow(/2 to 40 bins/)
    expect(() => readTally({ as: 'distribution', bins: [3, 3], n: 4 }, [])).toThrow(/at most everyone/)
    expect(() => readTally({ as: 'distribution', bins: [1, 2], n: 3, who: ['ann'] }, [])).toThrow(/does not take who/)
    expect(() => readTally({ as: 'heat' }, [])).toThrow(/counts or a distribution/)
  })

  it('a distribution tally is for an axis board; rank, heat and edges are named and not available yet', () => {
    const poll = { version: 1, title: 'Poll', lanes: [{ id: 'tray', label: 'Vote' }, { id: 'a', label: 'A' }, { id: 'b', label: 'B' }], cards: [{ id: 'vote', label: 'Vote', laneId: 'tray' }],
      quiz: { mode: 'practice', tray: 'tray', questions: [{ qid: 'q', prompt: 'Pick', lanes: ['a', 'b'], cards: ['vote'] }] } }
    const tallied = (as: string) => () => validateWorkshop({ ...poll, behaviour: { version: 1, rev: 0, rules: [rule('t', { kind: 'tally', show: 'always', as }, 'warn')] } })
    expect(tallied('distribution')).toThrow(/drawn under a line/)
    expect(tallied('rank')).toThrow(/as rank is not available yet/)
    expect(tallied('counts')).not.toThrow()
  })

  it('draws the histogram once you have answered, labelled you, class median and truth', () => {
    const board = validateWorkshop({ ...spectrumSample(), tally: { as: 'distribution', bins: [0, 1, 3, 6, 2], n: 12, median: 62 } })
    const roles = (b: Workshop) => paintAxis(b, { layout: {} }).map(shape => (shape as { role?: string }).role).filter(Boolean)
    expect(roles(board)).not.toContain('axis-bin')
    const answered = ok(apply(board, { kind: 'set_value', value: 40 }))
    expect(roles(answered).filter(role => role === 'axis-bin')).toHaveLength(4)
    expect(roles(answered)).toEqual(expect.arrayContaining(['axis-mark-you', 'axis-mark-class-median']))
    const labels = paintAxis(answered, { layout: {} }).filter(shape => shape.t === 'text').map(shape => (shape as { text: string }).text)
    expect(labels).toEqual(expect.arrayContaining(['you', 'class median', '12 answers']))
  })

  it('a paired spectrum draws an arrow from this person’s earlier value to their new one', () => {
    const answered = ok(apply(spectrum(), { kind: 'set_value', value: 75 }))
    const shapes = paintAxis(answered, { layout: {}, earlier: { me: 30 } })
    expect(shapes.some(shape => (shape as { role?: string }).role === 'axis-shift')).toBe(true)
    expect(shapes.find(shape => (shape as { role?: string }).role === 'axis-shift-label')).toMatchObject({ text: 'You moved +45' })
    expect(paintAxis(answered, { layout: {} }).some(shape => (shape as { role?: string }).role === 'axis-shift')).toBe(false)
  })
})

describe('the reveal rule grows (never diluted): when, notes and truth', () => {
  const predict = (body: Record<string, unknown>) => () => validateWorkshop({ ...catalogPreset('predict'), behaviour: { version: 1, rev: 0, rules: [rule('r', body, 'warn')] } })
  it('takes after answer, arrive, all-placed or host; notes, truth or both; still refuses an empty reveal', () => {
    for (const after of ['answer', 'arrive', 'all-placed', 'host']) expect(predict({ kind: 'reveal', after, notes: ['n'] })).not.toThrow()
    expect(predict({ kind: 'reveal', after: 'answer', truth: true })).not.toThrow()
    expect(predict({ kind: 'reveal', after: 'answer' })).toThrow(/1 to 8 notes, or draws the truth/)
    expect(predict({ kind: 'reveal', after: 'answer', truth: 'yes' })).toThrow(/true or false/)
    expect(predict({ kind: 'reveal', after: 'later', notes: ['n'] })).toThrow(/after an answer/)
  })
})

describe('a paired spectrum learns the earlier answer after it is attached (setEarlier)', () => {
  /** A slate with nothing but what attachWorkshop asks of it (board-kits-parity.test.ts recordingSlate). */
  function recordingSlate() {
    const notes = new Map<string, any>()
    const slate: any = {
      policy: null,
      canvas: { node: document.createElementNS('http://www.w3.org/2000/svg', 'svg') },
      announce: () => undefined,
      nodes: {
        add(options: any) {
          const node = { id: options.id, options: { ...options }, position(x: number, y: number) { node.options.x = x; node.options.y = y },
            setText(text: string) { node.options.text = text }, setShape() {},
            svgGroup: { node: document.createElementNS('http://www.w3.org/2000/svg', 'g'), front() {} } }
          notes.set(options.id, node)
          return node
        },
        one: (id: string) => notes.get(id),
        remove: (id: string) => notes.delete(id),
        get allNodes() { return [] },
      },
      setDragPolicy(policy: any) { slate.policy = policy; return () => undefined },
      withPolicyAuthority: (fn: () => void) => fn(),
    }
    return slate
  }
  const shifts = (slate: any) => slate.canvas.node.querySelectorAll('[data-board-layer="axis-shift"]').length

  it('the host hands in the learner’s own earlier value once they made it on the other board: the arrow draws, and goes with null', async () => {
    const { attachWorkshop } = await import('../../src/workshops/model')
    const slate = recordingSlate()
    const answered = ok(apply(spectrum(), { kind: 'set_value', value: 75 }))
    const board = attachWorkshop(slate, answered, { kit: axisKit, answering: true, readOnly: true, origin: { x: 0, y: 0 } })
    await (board as any).whenDrawn?.()
    expect(shifts(slate)).toBe(0)
    board.setEarlier({ me: 30 })
    expect(shifts(slate)).toBe(1)
    board.setEarlier(null)
    expect(shifts(slate)).toBe(0)
    board.destroy()
  })
})
