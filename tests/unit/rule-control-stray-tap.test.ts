import { describe, expect, it } from 'vitest'
import { validateWorkshop, workshopLanePlaces } from '../../src/workshops/model'
import { catalogPreset } from '../../src/workshops/catalog'
import { catalogSamples } from '../../src/workshops/samples'
import '../../src/workshops/rules'
import '../../src/workshops/behaviour'
import { kitFor } from '../../src/boards'
import { ruleControls } from '../../src/workshops/controls'
import { ruleControlsLayoutOf } from '../../src/workshops/laneHeader'
import { drawRuleControls, STRAY_PX } from '../../src/boards/ruleControlsLayer'

// A board's rule controls (ruleControlsLayer.ts) under a finger: a tap on − or + changes the rule, but a press that pans
// the canvas from the control, or that a second finger joins (a pinch), changes nothing when it lets go.

function controlsOf(id: string) {
  const board = validateWorkshop(catalogPreset(id, undefined, catalogSamples))
  const kit = board.kind ? kitFor(board.kind as never) : undefined
  if (kit) {
    const out = kit.places(board, { narrow: true, width: 390 } as never)
    return ruleControls(board, ruleControlsLayoutOf(out.parts as never, out.width, out.height), { finger: true })
  }
  return ruleControls(board, workshopLanePlaces(board, { layout: { lanesPerRow: 1 } as never }), { finger: true })
}

function pointer(type: string, at: { x: number; y: number }, pointerId = 1) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: at.x, clientY: at.y })
  Object.defineProperty(event, 'pointerId', { value: pointerId })
  return event
}

describe('rule controls under a finger', () => {
  const setup = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    document.body.appendChild(svg)
    const edits: string[] = []
    const controls = controlsOf('sales-pipeline')
    const layer = drawRuleControls({ canvas: { node: svg } }, 'main', controls, { onRuleEdit: (_edits, sentence) => { edits.push(sentence); return true } })
    const plus = controls.find(control => control.id.startsWith('capacity-plus:') && control.gestures.tap?.length && !control.gestures.drag)!
    const item = svg.querySelector(`[data-rule-control="${plus.id}"]`)!
    return { svg, edits, item, plus, controls, layer }
  }

  it('a tap changes the rule', async () => {
    const { svg, edits, item } = setup()
    item.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }))
    window.dispatchEvent(pointer('pointermove', { x: 103, y: 102 }))
    window.dispatchEvent(pointer('pointerup', { x: 103, y: 102 }))
    await Promise.resolve()
    expect(edits).toHaveLength(1)
    svg.remove()
  })

  it('a press that pans away from the control changes nothing', async () => {
    const { svg, edits, item } = setup()
    item.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }))
    window.dispatchEvent(pointer('pointermove', { x: 100 + STRAY_PX + 30, y: 100 }))
    window.dispatchEvent(pointer('pointerup', { x: 100 + STRAY_PX + 30, y: 100 }))
    await Promise.resolve()
    expect(edits).toEqual([])
    // and the next tap still works
    item.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }))
    window.dispatchEvent(pointer('pointerup', { x: 100, y: 100 }))
    await Promise.resolve()
    expect(edits).toHaveLength(1)
    svg.remove()
  })

  it('a second finger (a pinch) makes it no tap', async () => {
    const { svg, edits, item } = setup()
    item.dispatchEvent(pointer('pointerdown', { x: 100, y: 100 }, 1))
    window.dispatchEvent(pointer('pointerdown', { x: 200, y: 100 }, 2))
    window.dispatchEvent(pointer('pointerup', { x: 200, y: 100 }, 2))
    window.dispatchEvent(pointer('pointerup', { x: 100, y: 100 }, 1))
    await Promise.resolve()
    expect(edits).toEqual([])
    svg.remove()
  })

  it('a change that arrives during a press ends nothing: the press counts, and so does the next one', async () => {
    const { svg, edits, item, plus, controls, layer } = setup()
    const at = { x: 100, y: 100 }
    item.dispatchEvent(pointer('pointerdown', at))
    layer.update(controls.map(control => ({ ...control })))
    window.dispatchEvent(pointer('pointerup', at))
    await new Promise(resolve => setTimeout(resolve))
    expect(edits).toHaveLength(1)
    svg.querySelector(`[data-rule-control="${plus.id}"]`)!.dispatchEvent(pointer('pointerdown', at))
    window.dispatchEvent(pointer('pointerup', at))
    await new Promise(resolve => setTimeout(resolve))
    expect(edits).toHaveLength(2)
    layer.remove()
    svg.remove()
  })
})
