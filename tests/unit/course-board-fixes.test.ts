// The engine gaps a course slate hit (course-slate spike, 2026-12-03), each fixed for every slate:
// - a board's chrome on a designed slate: its title, legend and callout in the slate's palette (appearance.palette);
// - a board's own callout: a kicker pill and its question in large type, above its title row (Workshop.callout);
// - a whole note shown or hidden for one person (Node.setNoteOpacity), and a fill opacity taken away redrawn;
// - worldToClient through the same matrix clientToWorld uses, so it holds after the camera moves;
// - a link's badge never over a note's words (the words keep clear of its corner);
// - a note a view-only viewer may write in (viewOnlyEdit: a learner's answer card).
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { SVG } from '@svgdotjs/svg.js'
import { Node, cornerBadged, linkBadgeCenter } from '../../src/core/Node'
import { Slate } from '../../src/core/Slate'
import { boardChromeBox, boardChromeLabel, boardChromeLayout, boardChromeShapes, boardInk, chromeWrap } from '../../src/workshops/boardChrome'
import { boardPalette, contrast } from '../../src/workshops/appearance'
import { roundedBox, validateWorkshop, type Workshop } from '../../src/workshops/model'
import { catalogPreset } from '../../src/workshops/catalog'
import '../../src/workshops/behaviour'

beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 })
})
const proto = (window as any).Element.prototype
const hadBBox = Object.prototype.hasOwnProperty.call(proto, 'getBBox')
const realBBox = proto.getBBox
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox
  else delete proto.getBBox
})

const era = { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' }
const poll = (extra: Partial<Workshop> = {}): Workshop => validateWorkshop({ ...catalogPreset('quick-poll'), ...extra })

describe('a board’s callout (Workshop.callout)', () => {
  it('is read as a kicker of 1 to 24 characters and a prompt of up to 300, nothing else', () => {
    expect(poll({ callout: { kicker: 'Your turn', text: 'Where would you use it?' } }).callout).toEqual({ kicker: 'Your turn', text: 'Where would you use it?' })
    expect(poll({ callout: { kicker: 'Your turn' } as never }).callout).toEqual({ kicker: 'Your turn' })
    expect(() => poll({ callout: { kicker: '' } as never })).toThrow(/kicker has 1 to 24/)
    expect(() => poll({ callout: { kicker: 'x'.repeat(25) } as never })).toThrow(/kicker has 1 to 24/)
    expect(() => poll({ callout: { kicker: 'Go', text: 'y'.repeat(301) } as never })).toThrow(/prompt has 1 to 300/)
    expect(() => poll({ callout: { kicker: 'Go', icon: 'star' } as never })).toThrow(/does not take icon/)
  })

  it('stands above the title row: kicker, then the prompt, wrapped to the board; the chrome’s box reaches its top', () => {
    const board = poll({ title: 'Quick poll', callout: { kicker: 'Your turn', text: 'A maker and a judge training each other: where would you use that idea?' } })
    const size = { width: 1220, height: 300 }
    const layout = boardChromeLayout(board, size)
    expect(layout.callout).not.toBeNull()
    expect(layout.titleShown).toBe(true)
    expect(layout.callout!.y).toBeLessThan(layout.titleY)
    expect(layout.callout!.y + layout.callout!.kickerH + layout.callout!.prompt.length * layout.callout!.promptLead).toBeLessThanOrEqual(layout.titleY)
    expect(boardChromeBox(board, size).y).toBeLessThanOrEqual(layout.callout!.y)
    const shapes = boardChromeShapes(board, size)
    const kicker = shapes.find(shape => shape.t === 'text' && shape.role === 'board-callout-kicker') as any
    expect(kicker.text).toBe('YOUR TURN')
    const prompt = shapes.find(shape => shape.t === 'text' && shape.role === 'board-callout') as any
    expect(prompt.lines.join(' ')).toBe('A maker and a judge training each other: where would you use that idea?')
    expect(prompt.size).toBe(26)
    expect(shapes.some(shape => shape.t === 'text' && shape.role === 'board-title')).toBe(true)
    expect(boardChromeLabel(board)).toBe('Your turn: A maker and a judge training each other: where would you use that idea? Quick poll')
  })

  it('without words of its own asks the board’s title, and the title row is left out', () => {
    const board = poll({ title: 'Where would you use it?', callout: { kicker: 'Quick poll' } as never })
    const layout = boardChromeLayout(board, { width: 1220, height: 300 })
    expect(layout.titleShown).toBe(false)
    expect(layout.rows).toBe(0)
    const shapes = boardChromeShapes(board, { width: 1220, height: 300 })
    expect(shapes.some(shape => shape.t === 'text' && shape.role === 'board-title')).toBe(false)
    expect((shapes.find(shape => shape.t === 'text' && shape.role === 'board-callout') as any).text).toBe('Where would you use it?')
  })

  it('wraps to at most four lines, the last cut with an ellipsis; zoomed out it grows at most 1.6 times and stays in the board’s room', () => {
    const lines = chromeWrap(Array.from({ length: 60 }, (_, i) => 'word' + i).join(' '), 26, 400, 4)
    expect(lines).toHaveLength(4)
    expect(lines[3].endsWith('…')).toBe(true)
    const board = poll({ callout: { kicker: 'Predict', text: 'Which team won ImageNet in 2012, and by how much did it beat the second place entry?' } })
    const at1 = boardChromeLayout(board, { width: 900, height: 300 }, { scale: 1 })
    const at3 = boardChromeLayout(board, { width: 900, height: 300 }, { scale: 3 })
    expect(at1.callout!.promptSize).toBe(26)
    expect(at3.callout!.promptSize).toBeCloseTo(41.6, 6)
    for (const line of at3.callout!.prompt) expect(line.length * 41.6 * 0.58).toBeLessThanOrEqual(900)
    expect(at3.callout!.prompt.length).toBeGreaterThanOrEqual(at1.callout!.prompt.length)
  })
})

describe('a board’s chrome on a designed slate (appearance.palette)', () => {
  it('draws its title, chips and callout in the palette, readable on the slate; without one, the host’s tokens', () => {
    const board = poll({ appearance: { palette: era }, callout: { kicker: 'Your turn', text: 'Where would you use it?' } })
    const ink = boardInk(board)
    expect(contrast(ink.title, era.paper)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(ink.kickerInk, ink.kicker)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(ink.chipInk, ink.chip)).toBeGreaterThanOrEqual(4.5)
    const shapes = boardChromeShapes(board, { width: 1220, height: 300 })
    const title = shapes.find(shape => shape.t === 'text' && shape.role === 'board-title') as any
    expect(title.color).toBe(ink.title)
    expect((shapes.find(shape => shape.t === 'text' && shape.role === 'board-callout') as any).color).toBe(ink.title)
    expect((shapes.find(shape => shape.t === 'path' && shape.role === 'board-callout-kicker-box') as any).fill).toBe(era.accent)
    expect(boardInk(poll()).title).toBe('var(--slatebox-board-title, #1f3d33)')
  })

  it('keeps 4.5:1 for every word it draws, on many era palettes', () => {
    const palettes = [era, { ink: '#fdf2e9', paper: '#2b1d14', accent: '#e07a5f' }, { ink: '#e6f4f1', paper: '#0b2b26', accent: '#3ddc97' },
      { ink: '#1b1b1b', paper: '#fbf7ef', accent: '#c0392b' }, { ink: '#222831', paper: '#eeeeee', accent: '#00adb5' }, { ink: '#f1f1f1', paper: '#121212', accent: '#ffd166' }]
    for (const palette of palettes) {
      const p = boardPalette(palette)
      for (const [words, fill] of [[p.headerInk, p.header], [p.counterInk, p.counter], [p.cardInk, p.card], [p.title, palette.paper], [p.chipInk, p.chip], [p.kickerInk, p.kicker]]) {
        expect(contrast(words, fill), JSON.stringify(palette) + ' ' + words + ' on ' + fill).toBeGreaterThanOrEqual(4.5)
      }
    }
  })
})

describe('a whole note shown or hidden for one person (Node.setNoteOpacity)', () => {
  const note = () => {
    const draw = SVG().addTo(document.body).size(200, 200)
    const self: any = Object.create(Node.prototype)
    Object.assign(self, { options: { width: 100, height: 60 }, svgGroup: draw.group(), _noteOpacity: 1 })
    return self
  }
  it('hides it from the eye, the pointer and a screen reader, and shows it again as drawn; nothing saved', () => {
    const self = note()
    const group = self.svgGroup.node as SVGGElement
    self.setNoteOpacity(0)
    expect(group.getAttribute('opacity')).toBe('0')
    expect(group.getAttribute('pointer-events')).toBe('none')
    expect(group.hasAttribute('aria-hidden')).toBe(true)
    expect(self.noteOpacity).toBe(0)
    self.setNoteOpacity(1, { duration: 400 })
    expect(group.hasAttribute('opacity')).toBe(false)
    expect(group.hasAttribute('pointer-events')).toBe(false)
    expect(group.hasAttribute('aria-hidden')).toBe(false)
    self.setNoteOpacity(0.55)
    expect(group.getAttribute('opacity')).toBe('0.55')
    expect(self.options.opacity).toBeUndefined()
  })
  it('a fill opacity taken away is redrawn solid (applyOpacity)', () => {
    const draw = SVG().addTo(document.body).size(200, 200)
    const rect = draw.rect(10, 10)
    const self: any = Object.create(Node.prototype)
    Object.assign(self, { options: { opacity: 0.4 }, backgroundRect: rect })
    self.applyOpacity()
    expect(rect.node.getAttribute('opacity')).toBe('0.4')
    self.options.opacity = undefined
    self.applyOpacity()
    expect(rect.node.hasAttribute('opacity')).toBe(false)
  })
})

describe('worldToClient after the camera moves', () => {
  it('uses the matrix clientToWorld inverts (the canvas’s screenCTM), not the root svg’s own, which may leave out the viewBox', () => {
    const slate: any = Object.create(Slate.prototype)
    const camera = { a: 0.5, b: 0, c: 0, d: 0.5, e: -100, f: -40 }
    slate.canvas = { screenCTM: () => camera, node: { getScreenCTM: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) } }
    expect(slate.worldToClient({ x: 400, y: 200 })).toEqual({ x: 100, y: 60 })
    // A canvas without SVG.js's matrix falls back to the element's own.
    slate.canvas = { node: { getScreenCTM: () => ({ a: 2, b: 0, c: 0, d: 2, e: 10, f: 20 }) } }
    expect(slate.worldToClient({ x: 5, y: 5 })).toEqual({ x: 20, y: 30 })
  })
  it('round-trips with clientToWorld on a real SVG.js canvas whose viewBox moved', () => {
    const draw = SVG().addTo(document.body).size(800, 600)
    const slate: any = Object.create(Slate.prototype)
    slate.canvas = draw
    draw.viewbox(300, 200, 400, 300)
    const ctm = draw.screenCTM()
    const world = { x: 420, y: 260 }
    const client = slate.worldToClient(world)
    expect(client.x).toBeCloseTo(ctm.a * world.x + ctm.c * world.y + ctm.e, 6)
    expect(client.y).toBeCloseTo(ctm.b * world.x + ctm.d * world.y + ctm.f, 6)
  })
})

describe('a link’s badge never over a note’s words', () => {
  it('a note drawn as a rounded box (a board’s or a course’s) takes the badge in its corner', () => {
    const path = roundedBox(280, 150, 14)
    expect(cornerBadged(path.toLowerCase())).toBe(true)
    expect(linkBadgeCenter(path, 280, 150)).toEqual({ cx: 280 - 16, cy: 16 })
    expect(cornerBadged('m 10 20 l 40 0 z')).toBe(false)
  })
  it('the words keep clear of the corner: the text area loses the badge’s room on both sides, and only with a link shown', () => {
    const self: any = Object.create(Node.prototype)
    Object.assign(self, { options: { width: 280, height: 150, shape: 'rectangle' } })
    expect(self.textArea()).toMatchObject({ x: 0, w: 280 })
    self.options.link = { show: true, type: 'url', data: 'https://example.com' }
    expect(self.textArea()).toMatchObject({ x: 28, w: 224 })
    self.options.link = { show: false, type: 'url', data: 'https://example.com' }
    expect(self.textArea()).toMatchObject({ x: 0, w: 280 })
    // A narrow note keeps its width: the badge is small beside it.
    Object.assign(self.options, { width: 120, link: { show: true, type: 'url', data: 'https://example.com' } })
    expect(self.textArea()).toMatchObject({ w: 120 })
  })
  it('re-wraps the words once the badge is drawn', () => {
    const draw = SVG().addTo(document.body).size(400, 400)
    const self: any = Object.create(Node.prototype)
    const wrapped: string[] = []
    Object.assign(self, {
      options: { width: 280, height: 150, shape: 'rectangle', text: 'Sources: Krizhevsky, Sutskever and Hinton 2012', link: { show: true, type: 'url', data: 'https://example.com' } },
      svgGroup: draw.group(), textElement: {}, slate: { options: { events: {} } }, links: { navigate: vi.fn() }, _wrappedLinkRoom: 0,
      renderWrappedText(text: string) { wrapped.push(text) }, centerText() {},
    })
    Node.prototype.updateLinkIndicator.call(self)
    expect(wrapped).toEqual(['Sources: Krizhevsky, Sutskever and Hinton 2012'])
    Node.prototype.updateLinkIndicator.call(self)
    expect(wrapped).toHaveLength(1)
  })
})

describe('a note a view-only viewer may write in (viewOnlyEdit)', () => {
  const slateWith = (claim: Record<string, unknown> | null, extra: Record<string, unknown> = {}) => {
    const slate: any = Object.create(Slate.prototype)
    Object.assign(slate, { _dragPolicies: [{ governs: (node: any) => (node.id === 'card-reflection' ? claim : null) }], _policyAuthority: 0, options: { events: {}, enabled: true }, ...extra })
    slate.nodes = { one: (id: string) => ({ id }) }
    return slate
  }
  it('only a governed note whose policy says viewOnlyEdit with canEditText; never an ordinary note, never on a disabled slate', () => {
    expect(slateWith({ canEditText: true, viewOnlyEdit: true }).editsWhileViewOnly({ id: 'card-reflection' })).toBe(true)
    expect(slateWith({ canEditText: false, viewOnlyEdit: true }).editsWhileViewOnly({ id: 'card-reflection' })).toBe(false)
    expect(slateWith({ canEditText: true }).editsWhileViewOnly({ id: 'card-reflection' })).toBe(false)
    expect(slateWith({ canEditText: true, viewOnlyEdit: true }).editsWhileViewOnly({ id: 'plain' })).toBe(false)
    expect(slateWith({ canEditText: true, viewOnlyEdit: true }, { options: { events: {}, enabled: false } }).editsWhileViewOnly({ id: 'card-reflection' })).toBe(false)
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    group.setAttribute('data-node-id', 'card-reflection')
    const inner = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    group.appendChild(inner)
    expect(slateWith({ canEditText: true, viewOnlyEdit: true }).viewOnlyEditorAt(inner)).toBe(true)
  })
  it('opens its editor on a view-only slate; an ordinary note there does not', () => {
    const note = (id: string, slate: any) => {
      const self: any = Object.create(Node.prototype)
      Object.assign(self, { id, options: { id }, slate, svgGroup: { node: {} }, editor: { startInline: vi.fn() }, _destroyed: false })
      return self
    }
    const slate = slateWith({ canEditText: true, viewOnlyEdit: true }, { isReadOnly: () => true, isCommentOnly: () => false })
    slate.capabilitiesOf = (node: any) => (node.id === 'card-reflection' ? { canEditText: true } : { canEditText: true })
    expect(note('card-reflection', slate).canEditTextInline()).toBe(true)
    expect(note('plain', slate).canEditTextInline()).toBe(false)
  })
  it('Enter on it opens its editor (words all selected, as a double-click does); on an ordinary note of a view-only slate it does not', async () => {
    const { Keyboard } = await import('../../src/core/Keyboard')
    const slate = slateWith({ canEditText: true, viewOnlyEdit: true }, { isReadOnly: () => true, isCommentOnly: () => false })
    slate.capabilitiesOf = () => ({ canEditText: true })
    const enter = (id: string) => {
      const startInline = vi.fn(() => true)
      slate.selectedNodes = [{ id, options: { id }, editor: { startInline } }]
      const keys: any = new Keyboard(slate)
      const event = { key: 'Enter', preventDefault: vi.fn() }
      const opened = keys.startInlineEditSelected(event)
      return { opened, startInline, event }
    }
    const reflection = enter('card-reflection')
    expect(reflection.opened).toBe(true)
    expect(reflection.startInline).toHaveBeenCalledWith()
    expect(reflection.event.preventDefault).toHaveBeenCalled()
    const plain = enter('plain')
    expect(plain.opened).toBe(false)
    expect(plain.startInline).not.toHaveBeenCalled()
  })
})
