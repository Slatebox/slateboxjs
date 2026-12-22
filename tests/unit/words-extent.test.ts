import { describe, expect, it } from 'vitest'
import { chromeBoxes, extent, lineWords, turnedBox } from '../../src/core/wordsExtent'

const chip = (x: number, y: number, width: number, height: number) => ({ attr: (key: string) => ({ x, y, width, height } as Record<string, number>)[key] })
const node = (id: string) => ({ id, connector: { getConnections: () => [] as any[] } })
const frameOf = (notes: any[], label: any) => {
  const [a, b] = notes
  const line = { source: a, target: b, connectable: { labelBg: label } }
  a.connector.getConnections = () => [line]
  b.connector.getConnections = () => [line]
  return extent([{ x: 0, y: 0, width: 200, height: 300 }], lineWords(notes))
}

describe('a frame takes in the words on lines', () => {
  it('grows only for words past the room it leaves round the notes', () => {
    const same = { x: 0, y: 0, width: 200, height: 300 }
    expect(frameOf([node('a'), node('b')], chip(150, 100, 85, 18))).toEqual(same)
    expect(frameOf([node('a'), node('b')], null)).toEqual(same)
    expect(frameOf([node('a'), node('b')], chip(200, 100, 85, 18))).toEqual({ x: 0, y: 0, width: 245, height: 300 })
    // words narrower than the room, on either side
    expect(frameOf([node('a'), node('b')], chip(-90, 20, 30, 18))).toEqual({ x: -50, y: 0, width: 250, height: 300 })
    expect(frameOf([node('a'), node('b')], chip(230, 20, 30, 18))).toEqual({ x: 0, y: 0, width: 220, height: 300 })
  })
  it('leaves out a line to a note that is not in the frame, and takes one with a loose end', () => {
    const [a, gone] = [node('a'), node('gone')]
    a.connector.getConnections = () => [{ source: a, target: gone, connectable: { labelBg: chip(900, 0, 100, 18) } }]
    expect(lineWords([a])).toEqual([])
    a.connector.getConnections = () => [{ source: a, target: { id: '__free_1' }, connectable: { labelBg: chip(900, 0, 100, 18) } }]
    expect(lineWords([a])).toEqual([{ x: 900, y: 0, width: 100, height: 18 }])
  })
  it('is of boxes and points alike', () => {
    expect(extent([{ x: 5, y: 9 }, { x: -1, y: 2, width: 3, height: 1 }])).toEqual({ x: -1, y: 2, width: 6, height: 7 })
  })
})

describe('a turned note\'s box', () => {
  it('is the box round its four corners, turned about its middle', () => {
    const { x, y, width, height } = { x: -40, y: 25, width: 180, height: 70 }
    for (const angle of [0, 15, 45, 90, 137, 180, 270, 359, -30, 765]) {
      const turn = angle * Math.PI / 180, cx = x + width / 2, cy = y + height / 2
      const corners = [[x, y], [x + width, y], [x + width, y + height], [x, y + height]].map(([px, py]) => ({
        x: cx + (px - cx) * Math.cos(turn) - (py - cy) * Math.sin(turn), y: cy + (px - cx) * Math.sin(turn) + (py - cy) * Math.cos(turn),
      }))
      const around = extent(corners), box = turnedBox({ x, y, width, height }, angle)
      for (const side of ['x', 'y', 'width', 'height'] as const) expect(box[side], `${side} at ${angle}`).toBeCloseTo(around[side], 9)
    }
  })
  it('is the note\'s own box, to the last digit, when it is not turned, and starts at 0 without a place', () => {
    expect(turnedBox({ x: 0.1, y: 0.7, width: 0.3, height: 0.9 })).toEqual({ x: 0.1, y: 0.7, width: 0.3, height: 0.9 })
    expect(turnedBox({}, 30)).toEqual({ x: 0, y: 0, width: 0, height: 0 })
  })
  it('counts what is no number as 0, so one such note never takes the frame of the others away', () => {
    const odd = { x: null, y: NaN, width: undefined, height: NaN } as any
    for (const angle of [0, 30, null as any]) expect(turnedBox(odd, angle), `at ${angle}`).toEqual({ x: 0, y: 0, width: 0, height: 0 })
    expect(extent([{ x: 0, y: 0, width: 200, height: 300 }, turnedBox(odd, 30)])).toEqual({ x: 0, y: 0, width: 200, height: 300 })
  })
})

describe('what boards draw round themselves', () => {
  const box = { x: 1, y: 2, width: 3, height: 4 }
  it('is asked of each board, and one that has none, or fails, is left out', () => {
    const boards = [{ at: () => box }, { at: () => null }, { at: () => ({ ...box, x: NaN }) }, { at: () => { throw new Error('gone') } }]
    expect(chromeBoxes({ boardChromes: new Set(boards) }, (board) => board.at())).toEqual([box])
    for (const slate of [undefined, null, {}]) expect(chromeBoxes(slate, () => box)).toEqual([])
  })
})
