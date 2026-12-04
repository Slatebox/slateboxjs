import { describe, expect, it } from 'vitest'
import '../../src/workshops/behaviour'
import { workshopLaneHeader, workshopLanePlaces, workshopToSlate, type Workshop } from '../../src/workshops/model'
import { LANE_NAME_HEIGHT, LANE_TOP, fitName, laneHeaderBoxes, laneHeaderWrapped } from '../../src/workshops/laneHeader'

// Course slate boards (Slatebox Learn): a lane's name wraps to two lines instead of shrinking (style.laneNames 'wrap'),
// a column may be drawn wider (layout.laneWidth) and a write card roomier (layout.writeCardHeight). Every option is
// opt-in: a board drawn without them is drawn exactly as before.

const set = { by: 'Sam', at: '2026-12-03T00:00:00Z', via: 'preset' as const }
const poll: Workshop = {
  version: 1, title: 'Drag your vote into a column',
  lanes: [{ id: 'tray', label: 'Your vote' }, { id: 'c1', label: 'How computers see' }, { id: 'c2', label: 'How computers use language' }, { id: 'c3', label: 'How work gets done' }],
  cards: [{ id: 'vote', label: 'My vote', laneId: 'tray' }],
}
const reflect: Workshop = {
  version: 1, title: 'Only you see what you write here', lanes: [{ id: 'mine', label: 'Your reflection' }],
  cards: [{ id: 'words', label: 'Write your answer here', laneId: 'mine' }],
  behaviour: { version: 1, rev: 0, rules: [{ id: 'rule-1', kind: 'write', on: true, severity: 'warn', set, card: 'words', maxChars: 600, private: true } as any] },
}
const style = { fontFamily: 'Fraunces', fontSize: 20, laneFontSize: 20, captionFontSize: 16, cornerRadius: 14 }
const nodesOf = (board: Workshop, options: Record<string, unknown> = {}) => new Map(workshopToSlate(board, { native: true, origin: { x: 0, y: 0 }, ...options }).nodes.map((n) => [String(n.options.id), n.options as any]))

describe('lane names that wrap (style.laneNames wrap)', () => {
  it('a long name keeps the lane size on two lines; without the option it shrinks on one, as before', () => {
    const plain = nodesOf(poll, { style })
    const wrapped = nodesOf(poll, { style: { ...style, laneNames: 'wrap' } })
    expect(plain.get('lane-c2').fontSize).toBeLessThan(16)
    expect(plain.get('lane-c2').height).toBe(LANE_NAME_HEIGHT)
    expect(wrapped.get('lane-c2').fontSize).toBe(20)
    expect(wrapped.get('lane-c2').height).toBeGreaterThanOrEqual(2 * 20 * 1.3 + 8)
    // every header of the board is the same height, so the names stay level, and all of them end above the first card
    const heights = new Set(poll.lanes.map((l) => wrapped.get('lane-' + l.id).height))
    expect(heights.size).toBe(1)
    for (const l of poll.lanes) expect(wrapped.get('lane-' + l.id).yPos + wrapped.get('lane-' + l.id).height).toBeLessThanOrEqual(LANE_TOP)
  })

  it('the counter sits on the name\'s right, level with its first line, and never over it', () => {
    const board: Workshop = { ...poll, lanes: poll.lanes, cards: [{ id: 'vote', label: 'My vote', laneId: 'c2' }] }
    const header = workshopLaneHeader(board, { laneId: 'c2', x: 244, y: 0 }, { ...style, laneNames: 'wrap' })
    expect(header.value.x).toBeGreaterThanOrEqual(header.label.x + header.label.width)
    expect(header.value.y).toBeLessThan(header.label.y + LANE_NAME_HEIGHT)
    const wrapped = laneHeaderWrapped(0, 0, 40, 228, 22, 62)
    expect(wrapped.label.width + wrapped.counter.width).toBeLessThanOrEqual(228)
    expect(fitName('How computers use language', 20, wrapped.label.width - 16, wrapped.label.height - 8).fontSize).toBe(20)
  })

  it('names that fit on one line keep the one-line header', () => {
    const short: Workshop = { ...poll, lanes: [{ id: 'tray', label: 'You' }, { id: 'c1', label: '1' }, { id: 'c2', label: '2' }] }
    expect(nodesOf(short, { style: { ...style, laneNames: 'wrap' } }).get('lane-c1').height).toBe(LANE_NAME_HEIGHT)
    expect(laneHeaderBoxes(0, 0, 40).label.height).toBe(LANE_NAME_HEIGHT)
  })
})

describe('a roomy column and write card (layout.laneWidth, layout.writeCardHeight)', () => {
  it('a wider column draws its header and cards at its width, and the places say so', () => {
    const nodes = nodesOf(reflect, { style, layout: { laneWidth: 720 } })
    expect(nodes.get('column-mine').width).toBe(716)
    expect(nodes.get('card-words').width).toBe(704)
    expect(workshopLanePlaces(reflect, { layout: { laneWidth: 720 } }).width).toBe(720)
  })

  it('a write card is drawn at least writeCardHeight tall and its column holds it; other cards keep their slot', () => {
    const nodes = nodesOf(reflect, { style, layout: { laneWidth: 720, writeCardHeight: 240 } })
    const card = nodes.get('card-words'), column = nodes.get('column-mine')
    expect(card.height).toBe(240)
    expect(column.yPos + column.height).toBeGreaterThan(card.yPos + card.height)
    expect(workshopLanePlaces(reflect, { layout: { writeCardHeight: 240 } }).height).toBe(column.height)
    // a board with no write rule is not changed by the option
    expect(nodesOf(poll, { style, layout: { writeCardHeight: 240 } }).get('card-vote').height).toBe(76)
  })

  it('without the options a board is drawn exactly as before; out-of-range values are refused', () => {
    expect(JSON.stringify(workshopToSlate(reflect, { native: true, style, layout: {} }))).toBe(JSON.stringify(workshopToSlate(reflect, { native: true, style })))
    expect(() => workshopLanePlaces(reflect, { layout: { laneWidth: 40 } })).toThrow(/laneWidth/)
    expect(() => workshopLanePlaces(reflect, { layout: { writeCardHeight: 9000 } })).toThrow(/writeCardHeight/)
  })
})
