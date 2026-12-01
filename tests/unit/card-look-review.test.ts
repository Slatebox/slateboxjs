import { describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { validateWorkshop, workshopToSlate } from '../../src/workshops/model'
import { DEFAULT_CARD_LOOK, cardEdge } from '../../src/core/CardLook'
import { impactEffortSample } from '../../src/workshops/samples'
import '../../src/workshops/rules'
import '../../src/workshops/behaviour'
import { partNotes } from '../../src/boards'
import '../../src/boards/nest'
import { nestLayout } from '../../src/boards/nest'
import { workshopCardLook, workshopStyle } from '../../src/boards/still'
import * as model from '../../src/workshops/model'
import { PanZoom, SHADOWS_REST_FROM } from '../../src/core/PanZoom'

// The card look's review (2026-11-30): a kit board's cards follow the slate's own notes as a column board's do, a board
// made before the card look keeps its look, the card edge stands 3:1 off its paper, and many shadows rest while the view
// moves.

const matrix = () => validateWorkshop(impactEffortSample())
const cards = (style: Record<string, unknown>) => partNotes(nestLayout(matrix()).parts, matrix(), { x: 0, y: 0 }, style as any)
  .filter(note => String(note.options.id).startsWith('card-')).map(note => note.options)

const luminance = (hex: string) => {
  const [r, g, b] = hex.slice(1).match(/../g)!.map(h => { const v = parseInt(h, 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }

describe('a kit board\'s cards', () => {
  it('with no style: the card look (the sticky paper, its edge, a shadow)', () => {
    const plain = cards({}).filter(card => card.backgroundColor === DEFAULT_CARD_LOOK.backgroundColor)
    expect(plain.length).toBeGreaterThan(0)
    for (const card of plain) {
      expect(card).toMatchObject({ borderColor: DEFAULT_CARD_LOOK.borderColor, borderWidth: 2, foregroundColor: DEFAULT_CARD_LOOK.textColor, filters: { vect: 'dropShadow' } })
    }
  })

  it('on a slate whose notes are blue: blue cards in the notes\' words, type and edge, without a shadow the notes lack', () => {
    const card = { backgroundColor: '#3b6fd6', textColor: '#ffffff', fontFamily: 'Georgia', borderColor: '#203d78', borderWidth: 1, cornerRadius: 0 }
    const drawn = cards({ card, textColor: '#21392f' })
    const plain = drawn.filter(c => c.backgroundColor === '#3b6fd6')
    expect(plain.length).toBeGreaterThan(0)
    for (const c of plain) {
      expect(c).toMatchObject({ foregroundColor: '#ffffff', fontFamily: 'Georgia', borderColor: '#203d78', borderWidth: 1 })
      expect(c.filters).toBeUndefined()
    }
    expect(drawn.some(c => c.backgroundColor === DEFAULT_CARD_LOOK.backgroundColor)).toBe(false)
  })

  it('on a slate whose notes are sticky notes: the notes\' shadow too', () => {
    const drawn = cards({ card: { backgroundColor: '#fdeea6', textColor: '#1b1f1d', effect: 'postItNote' } })
    expect(drawn.filter(c => c.backgroundColor === '#fdeea6').every(c => (c.filters as any)?.vect === 'postItNote')).toBe(true)
  })

  it('with only the host\'s colors (the site: words and an edge): those, over the card look', () => {
    const drawn = cards({ textColor: '#21392f', borderColor: '#8fa093' }).filter(c => c.backgroundColor === DEFAULT_CARD_LOOK.backgroundColor)
    expect(drawn.length).toBeGreaterThan(0)
    for (const c of drawn) expect(c).toMatchObject({ foregroundColor: '#21392f', borderColor: '#8fa093' })
  })

  it('a board made before the card look (plainCards): exactly as before, with no edge of the card look and no shadow', () => {
    const before = cards({ plainCards: true })
    for (const c of before) {
      expect(c.filters).toBeUndefined()
      expect(c.borderWidth).toBe(1)
      expect(c.backgroundColor).not.toBe(DEFAULT_CARD_LOOK.backgroundColor)
    }
  })
})

describe('a column board made before the card look', () => {
  const board = validateWorkshop({ version: 1, title: 'Team', lanes: [{ id: 'todo', label: 'To do' }, { id: 'done', label: 'Done' }], cards: [{ id: 'a', label: 'Billing', laneId: 'todo' }] })
  it('keeps the card the host names for it, with no shadow', () => {
    const card = { backgroundColor: '#f0f0f0', textColor: '#000000', fontFamily: 'Arial, sans-serif', borderColor: '#cccccc', borderWidth: 1, cornerRadius: 0 }
    const note = workshopToSlate(board, { native: true, style: { card, plainCards: true } }).nodes.find(n => n.options.id === 'card-a')!.options
    expect(note).toMatchObject({ backgroundColor: '#f0f0f0', foregroundColor: '#000000', fontFamily: 'Arial, sans-serif', borderColor: '#cccccc', borderWidth: 1 })
    expect(note.filters).toBeUndefined()
  })
})

describe('the still renderer\'s card look', () => {
  it('a slate with no notes: the card look; made before it (plainCards): the plain engine note, marked plain', () => {
    expect(workshopCardLook([], model)).toMatchObject({ backgroundColor: DEFAULT_CARD_LOOK.backgroundColor, effect: 'dropShadow' })
    expect(workshopCardLook([], model, undefined, { plainCards: true })).toMatchObject({ backgroundColor: '#f0f0f0', borderWidth: 1, cornerRadius: 0 })
    expect(workshopStyle([], model, undefined, { plainCards: true }).plainCards).toBe(true)
    expect(workshopStyle([], model).plainCards).toBeUndefined()
  })

  it('a slate whose note has a shadow: the cards take it, unless made before the card look', () => {
    const sticky = [{ options: { text: 'Hi', backgroundColor: '#fdeea6', fontColor: '#1b1f1d', filters: { vect: 'postItNote' } } }]
    expect(workshopCardLook(sticky, model)!.effect).toBe('postItNote')
    expect((workshopCardLook(sticky, model, undefined, { plainCards: true }) as any).effect).toBeUndefined()
  })
})

describe('the card edge', () => {
  it('stands at least 3:1 off every light paper, and off the light canvas', () => {
    for (const paper of ['#fdeea6', '#fbdfac', '#f6c4b0', '#f0d6dc', '#d4e9e2', '#dceaf3', '#dcdcf3', '#cfe0c3', '#d8e7df', '#f2d695', '#ffffff']) {
      const edge = cardEdge(paper)!
      expect(contrast(edge, paper), paper).toBeGreaterThanOrEqual(3)
      expect(contrast(edge, '#ffffff'), paper).toBeGreaterThanOrEqual(3)
    }
    expect(DEFAULT_CARD_LOOK.borderColor).toBe(cardEdge('#fdeea6'))
  })

  it('a dark fill keeps the edge it had (62% of it); anything but #rrggbb has none', () => {
    expect(cardEdge('#24493a')).toBe('#162d24')
    expect(cardEdge('red')).toBeUndefined()
  })
})

describe('shadows rest while the view moves', () => {
  const canvasWith = (shadows: number) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    for (let i = 0; i < shadows; i++) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('filter', 'drop-shadow(3px 3px 4px rgba(0,0,0,0.3))')
      svg.appendChild(path)
    }
    document.body.appendChild(svg)
    return { node: svg, on() {}, off() {}, panZoom() {} }
  }
  const panZoomOn = (canvas: any) => new PanZoom({ canvas }, { enabled: false })

  it('past SHADOWS_REST_FROM shadowed shapes: set aside while it moves, back once it rests', () => {
    vi.useFakeTimers()
    try {
      const canvas = canvasWith(SHADOWS_REST_FROM)
      const pz = panZoomOn(canvas)
      pz.viewMoving()
      expect(canvas.node.hasAttribute('data-sb-moving')).toBe(true)
      // The rule that sets them aside is the engine's stylesheet's.
      expect(readFileSync(resolve(__dirname, '../../src/styles/slateboxjs.css'), 'utf8')).toMatch(/svg\[data-sb-moving\] \[filter\*="drop-shadow"\] \{ filter: none !important; \}/)
      vi.advanceTimersByTime(100)
      pz.viewMoving()
      vi.advanceTimersByTime(100)
      expect(canvas.node.hasAttribute('data-sb-moving')).toBe(true)
      vi.advanceTimersByTime(200)
      expect(canvas.node.hasAttribute('data-sb-moving')).toBe(false)
    } finally { vi.useRealTimers() }
  })

  it('a slate with fewer keeps its shadows throughout', () => {
    const canvas = canvasWith(SHADOWS_REST_FROM - 1)
    panZoomOn(canvas).viewMoving()
    expect(canvas.node.hasAttribute('data-sb-moving')).toBe(false)
  })
})
