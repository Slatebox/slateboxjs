import { describe, expect, it } from 'vitest'
import { lineWords, withWords } from '../../src/core/wordsExtent'

const box = { x: 0, y: 0, width: 200, height: 300 }
const chip = (x: number, y: number, width: number, height: number) => ({ getAttribute: (key: string) => ({ x, y, width, height } as Record<string, number>)[key]?.toString() ?? null })

describe('a frame takes in the words on lines', () => {
  it('grows only for words past the room it leaves round the notes', () => {
    expect(withWords(box, [{ x: 150, y: 100, width: 85, height: 18 }], 40)).toEqual(box)
    expect(withWords(box, [{ x: 200, y: 100, width: 85, height: 18 }, { x: -70, y: 20, width: 30, height: 18 }], 40)).toEqual({ x: -30, y: 0, width: 275, height: 300 })
    expect(withWords(box, [], 40)).toEqual(box)
  })
  it('reads each line once, and leaves out a line to a note that is not in the frame', () => {
    const line = (to: string, node: unknown) => ({ source: { id: 'a' }, target: { id: to }, connectable: { labelBg: node && { node } } })
    const [one, two] = [line('b', chip(10, 20, 30, 18)), line('gone', chip(900, 20, 30, 18))]
    const nodes = [{ id: 'a', connector: { getConnections: () => [one, two, line('b', null)] } }, { id: 'b', connector: { getConnections: () => [one] } }, { id: 'c' }]
    expect(lineWords(nodes)).toEqual([{ x: 10, y: 20, width: 30, height: 18 }])
  })
})
