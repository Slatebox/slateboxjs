import { describe, expect, it, vi } from 'vitest'
import { Node } from '../../src/core/Node'

// A finger's events keep going to the element it first touched. A board redraws a held card's words, which takes that
// element out of the page: its later touchmove and touchend reached nothing on the window, so a card held by a finger
// never followed it and was never dropped (a course learner on a phone could not answer a ranking, a timeline or a
// tree). Once the touched element is out of the page, its own touchmove and touchend carry the drag.
describe('a governed drag by a finger whose touched element leaves the page', () => {
  const touchEvent = (type: string, x: number, y: number) => {
    const e: any = new Event(type, { bubbles: true, cancelable: true })
    const point = { clientX: x, clientY: y }
    e.touches = type === 'touchend' ? [] : [point]
    e.changedTouches = [point]
    return e
  }
  const held = () => {
    const page = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    document.body.appendChild(page)
    const words = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
    page.appendChild(words)
    const self: any = Object.create(Node.prototype)
    Object.assign(self, { id: 'card-a', options: { id: 'card-a', x: 10, y: 20 }, slate: { clientToWorld: (p: any) => ({ x: p.x, y: p.y }) } })
    self.moveGovernedDrag = vi.fn()
    self.cancelGovernedDrag = vi.fn()
    const handler = { endDrag: vi.fn() }
    const press = touchEvent('touchstart', 5, 5)
    Object.defineProperty(press, 'target', { value: words })
    ;(Node.prototype as any).beginGovernedDrag.call(self, { onEnd: () => ({ accept: false }) }, { detail: { event: press, handler } })
    return { self, handler, words, page }
  }

  it('follows the finger and drops from the touched element once it is out of the page', () => {
    const { self, handler, words } = held()
    // still in the page: the window's own listeners carry it (nothing taken from the element)
    words.dispatchEvent(touchEvent('touchmove', 30, 5))
    expect(self.moveGovernedDrag).toHaveBeenCalledTimes(1)
    // the board redraws the words: the element leaves the page
    words.remove()
    words.dispatchEvent(touchEvent('touchmove', 60, 5))
    expect(self.moveGovernedDrag).toHaveBeenCalledTimes(2)
    const end = touchEvent('touchend', 80, 5)
    words.dispatchEvent(end)
    expect(handler.endDrag).toHaveBeenCalledWith(end)
    // once the drag is over, nothing more is taken from the element
    self._governed.stopListening()
    words.dispatchEvent(touchEvent('touchmove', 90, 5))
    words.dispatchEvent(touchEvent('touchend', 90, 5))
    expect(self.moveGovernedDrag).toHaveBeenCalledTimes(2)
    expect(handler.endDrag).toHaveBeenCalledTimes(1)
  })

  it('a touchend on the element while it is still in the page is left to the window (never ends the drag twice)', () => {
    const { self, handler, words } = held()
    words.dispatchEvent(touchEvent('touchend', 40, 5))
    expect(handler.endDrag).not.toHaveBeenCalled()
    self._governed.stopListening()
  })

  it('a touchcancel on the element out of the page cancels the drag', () => {
    const { self, words } = held()
    words.remove()
    words.dispatchEvent(touchEvent('touchcancel', 0, 0))
    expect(self.cancelGovernedDrag).toHaveBeenCalledWith('touchcancel')
    self._governed.stopListening()
  })
})
