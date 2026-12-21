import { describe, expect, it } from 'vitest'
import { extent, lineWords } from '../../src/core/wordsExtent'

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
