// A board layer shape's moment of motion (boardLayer.ts LayerAnim): a true spot dropping in, an estimate's truth marker
// swelling, a drift line drawn from its start. Played once per key on a layer (a redraw draws it still); with less
// motion asked for, nothing moves. Only the round 2 boards draw them, so it loads with their code (learnModel.ts).
import type { LayerAnim } from './boardLayer'

/** The moments each layer group has played already: a redraw draws them still. */
const played = new WeakMap<Element, Set<string>>()
function reducedMotion(): boolean {
  try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) } catch { return false }
}
export function animateOnce(group: Element, node: SVGElement, anim: LayerAnim) {
  const seen = played.get(group) ?? new Set<string>()
  played.set(group, seen)
  if (seen.has(anim.key)) return
  seen.add(anim.key)
  if (reducedMotion() || typeof (node as any).animate !== 'function') return
  const delay = anim.delay ?? 0
  try {
    if (anim.kind === 'drop') {
      ;(node as any).style.transformBox = 'fill-box'
      ;(node as any).animate([{ translate: '0 -46px', opacity: 0 }, { translate: '0 6px', opacity: 1, offset: 0.6 }, { translate: '0 -3px', offset: 0.8 }, { translate: '0 0', opacity: 1 }],
        { duration: 720, delay, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'backwards' })
    } else if (anim.kind === 'pulse') {
      ;(node as any).style.transformBox = 'fill-box'
      ;(node as any).style.transformOrigin = 'center'
      ;(node as any).animate([{ scale: '1' }, { scale: '1.6', offset: 0.35 }, { scale: '1' }], { duration: 900, delay, easing: 'ease-out', iterations: 2 })
    } else {
      const length = Number((node as any).getTotalLength?.()) || 400
      ;(node as any).animate([{ strokeDasharray: length + ' ' + length, strokeDashoffset: length }, { strokeDasharray: length + ' ' + length, strokeDashoffset: 0 }],
        { duration: 640, delay, easing: 'ease-out', fill: 'backwards' })
    }
  } catch { /* drawn still */ }
}
