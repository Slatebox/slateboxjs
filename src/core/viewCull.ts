/**
 * viewCull.ts - leave out of the page's layout the notes (and their connectors) far outside the view.
 *
 * Every viewbox write makes the browser lay the whole SVG out again: Chromium re-shapes every SVG text on the slate
 * whatever moved (measured 2026-12-05 on the AI course, 1,275 notes on a 67k x 9k slate: a full relayout of ~10,800
 * layout objects per frame, 21-35ms a frame on an M4 Pro, 140ms at 4x CPU throttling). A note marked `data-sb-culled` is `display: none`
 * (slateboxjs.css), which takes it out of style, layout and paint and out of the accessibility tree, so a frame
 * costs what the view shows, not what the slate holds.
 *
 * - Which notes are near the view comes from their model boxes (options x, y, width, height, grown for a rotation) in
 *   a uniform grid, never from getBBox or getBoundingClientRect: a query reads no layout and costs what it finds.
 * - A note is shown once it comes within `margin` of the view (a share of the view's shorter side) and set aside
 *   only once it is beyond `keep` (a wider band), so nothing pops at the edges of a fast pan and a note at the edge
 *   does not flicker in and out.
 * - The view is followed through the canvas's own viewBox attribute (a MutationObserver: it runs before the frame is
 *   drawn), so a flight, a wheel or touch pan, a pinch, a fit or a host's own write are all covered.
 * - The cull runs on every write, before that frame is drawn, so whatever a frame shows is always there: the margin
 *   only saves work (fewer notes come and go), it is not what keeps the view whole. A flight (core/Camera.ts) is culled
 *   frame by frame like any other move: measured, that beats showing the whole area a flight sweeps at its start
 *   (63.6 against 16.9 frames a second for long flights over the AI course at 4x CPU throttling).
 * - Writes are batched: one pass per change of view, only the notes whose state changes are touched.
 *
 * It is a host's choice (`slate.viewCull.enable()`, core/viewCullHandle.ts, which fetches this module on first use): a
 * slate that never enables it is untouched and loads none of it. While it is on, a
 * note's box must come from its options (a note moved by a drag updates them); `refresh()` rebuilds the index after a
 * host moves notes some other way. Off-screen notes leave find-in-page and the accessibility tree, as they would on a
 * map that draws only what it shows; what is on screen reads as before. Exports clone the canvas: the attribute has no
 * rule outside slateboxjs.css, and `Export` strips it besides.
 */

export interface CullBox { x: number; y: number; width: number; height: number }
export interface ViewCullOptions {
  /** Share of the view's shorter side added on each side before a note is shown. Default 0.35. */
  margin?: number
  /** Share of the shorter side kept on each side before a shown note is set aside again (wider than margin). Default 0.75. */
  keep?: number
  /** Below this many notes the cull does nothing (the whole slate is cheap enough). Default 150. */
  minNotes?: number
  /**
   * A Tab pressed in the canvas turns the cull off for good (default true): a keyboard user tabs through every note,
   * and a note set aside cannot take focus. 'hold' keeps the cull on instead: the note a Tab goes to is laid out before
   * focus moves, and the focused note is held (never set aside) while it has focus. false: Tab is left alone.
   */
  keyboard?: boolean | 'hold'
  /**
   * An editor (default false): the selection is held (a drag, rotation or resize of notes off screen moves laid-out
   * notes), the index is refreshed every frame while a pointer is down (a drag, a rotation, a resize, a connector drawn
   * to a note), and every `poll` ms besides, so a note an undo, an agent or a collaborator moves into view shows.
   */
  editor?: boolean
  /** Editor only: how often (ms) the cull looks for notes moved some way it did not see. Default 250. */
  poll?: number
}

import { CULLED, culling } from './viewCullHandle'
export { CULLED }

/**
 * viewCullHandle unculledAll while a cull runs: each set-aside note (or line) an element is drawn in, or is, is laid out
 * for `fn`, then set aside again. A cull pass asked for meanwhile (a measure that edits the slate, which refreshes the
 * cull) waits until they are set aside again: else it would decide what shows while they are laid out only for the
 * measure, and the measure's end would undo what it decided.
 */
function layOut<T>(els: Array<Element | null | undefined>, fn: () => T): T {
  const hosts = new Set<Element>()
  for (const el of els) {
    const host = el?.closest?.(`[${CULLED}]`)
    if (host) hosts.add(host)
  }
  if (!hosts.size) return fn()
  for (const host of hosts) host.removeAttribute(CULLED)
  culling.measuring++
  try {
    return fn()
  } finally {
    for (const host of hosts) host.setAttribute(CULLED, '')
    if (!--culling.measuring) {
      const passes = [...culling.deferred]
      culling.deferred.clear()
      for (const pass of passes) pass()
    }
  }
}
culling.measuring = 0
culling.deferred = new Set()
culling.all = layOut
const CELL = 1024

interface Item { els: Element[]; x0: number; y0: number; x1: number; y1: number; shown: boolean; mark: number; node?: any }

export class ViewCull {
  private slate: any
  private on = false
  private opts: Required<ViewCullOptions> = { margin: 0.35, keep: 0.75, minNotes: 150, keyboard: true, editor: false, poll: 250 }
  private items: Item[] = []
  private grid = new Map<number, Item[]>()
  /** Each indexed note's item by its element (moved() reads the slate's notes as they are now through it). */
  private byEl = new Map<Element, Item>()
  private shown = new Set<Item>()
  private observer: MutationObserver | null = null
  private dirty = true
  private mark = 0
  private indexedCount = -1
  /** The index was just rebuilt (everything shown): the next pass sets aside by the margin alone, not the keep band. */
  private fresh = false
  /** A region (slate units) whose notes are never set aside (pin()). */
  private pinned: { x0: number; y0: number; x1: number; y1: number } | null = null
  private keys: ((event: KeyboardEvent) => void) | null = null
  /** Turned off by a Tab: it stays off. */
  private byKeys = false
  /** Editor mode: what follows gestures, focus and the poll (undone by disable()). */
  private undo: Array<() => void> = []
  /** The note elements a Tab is going to (held until focus lands, or the next pass after). */
  private tabbed = new Set<Element>()
  /** A pointer is down in an editor: the index is refreshed every frame. */
  private frame = 0

  constructor(slate: any) {
    this.slate = slate
  }

  public enabled(): boolean {
    return this.on
  }

  public enable(options: ViewCullOptions = {}): void {
    // The mode (editor, keyboard) is the caller's each time: a canvas that goes from editing to view only (a phone's
    // Done) culls as a viewer, not with the editor's holds; the bands carry over as before.
    const mode = { editor: options.editor ?? false, keyboard: options.keyboard ?? true }
    const changed = this.on && (mode.editor !== this.opts.editor || mode.keyboard !== this.opts.keyboard)
    if (changed) this.disable()
    this.opts = { ...this.opts, ...options, ...mode }
    // A Tab turned a viewer's cull off for good; an editor's holds instead.
    if (this.byKeys && this.opts.keyboard !== 'hold') return
    if (this.on) { this.update(); return }
    this.on = true
    this.dirty = true
    const svg: Element | undefined = this.slate?.canvas?.node
    if (svg) hideRule(svg)
    if (svg && typeof MutationObserver === 'function') {
      this.observer = new MutationObserver(() => this.update())
      this.observer.observe(svg, { attributes: true, attributeFilter: ['viewBox'] })
    }
    const host: HTMLElement | undefined = this.slate?.element
    if (this.opts.keyboard === 'hold' && host?.addEventListener) {
      this.keys = (event) => { if (event.key === 'Tab' && !event.defaultPrevented) this.tabTo(event.shiftKey ? -1 : 1) }
      host.addEventListener('keydown', this.keys, true)
    } else if (this.opts.keyboard && host?.addEventListener) {
      this.keys = (event) => { if (event.key === 'Tab') { this.byKeys = true; this.disable() } }
      host.addEventListener('keydown', this.keys, true)
    }
    culling.active++
    if (this.opts.editor) this.follow(host)
    this.update()
  }

  /**
   * Editor mode: hold the selection and the focused note, refresh the index every frame a pointer is down (a drag, a
   * rotation, a resize, a connector drawn to a note), and look for notes moved some other way every `poll` ms.
   */
  private follow(host: HTMLElement | undefined): void {
    const win: any = host?.ownerDocument?.defaultView ?? (typeof window !== 'undefined' ? window : null)
    if (!host?.addEventListener || !win) return
    const raf: (fn: () => void) => number = win.requestAnimationFrame?.bind(win) ?? ((fn: () => void) => win.setTimeout(fn, 16))
    const caf: (id: number) => void = win.cancelAnimationFrame?.bind(win) ?? ((id: number) => win.clearTimeout(id))
    const tick = () => { this.frame = raf(tick); this.update() }
    const down = () => { if (!this.frame) this.frame = raf(tick) }
    const up = () => {
      if (!this.frame) return
      caf(this.frame)
      this.frame = 0
      // The gesture's last move (a drop, a release) lands after the last frame: one more pass on the final boxes.
      raf(() => this.update())
    }
    const focus = () => this.update()
    // A hidden tab is not polled (it draws nothing): it catches up the moment it shows, before its first frame.
    const shown = () => { if (!win.document?.hidden) this.update() }
    win.document?.addEventListener?.('visibilitychange', shown)
    host.addEventListener('pointerdown', down, true)
    win.addEventListener('pointerup', up, true)
    win.addEventListener('pointercancel', up, true)
    host.addEventListener('focusin', focus)
    host.addEventListener('focusout', focus)
    const poll = win.setInterval(() => { if (!win.document?.hidden) this.update() }, Math.max(50, Number(this.opts.poll) || 250))
    this.undo.push(() => {
      host.removeEventListener('pointerdown', down, true)
      win.removeEventListener('pointerup', up, true)
      win.removeEventListener('pointercancel', up, true)
      host.removeEventListener('focusin', focus)
      host.removeEventListener('focusout', focus)
      win.clearInterval(poll)
      win.document?.removeEventListener?.('visibilitychange', shown)
      if (this.frame) caf(this.frame)
      this.frame = 0
    })
  }

  /**
   * A Tab in the canvas with the cull holding (keyboard 'hold'): the element focus goes to next, in the canvas's tab
   * order, is laid out now (before the browser moves focus), so every note stays reachable from the keyboard.
   */
  private tabTo(step: 1 | -1): void {
    const svg: Element | undefined = this.slate?.canvas?.node
    if (!svg) return
    const all = Array.from(svg.querySelectorAll('[tabindex]')).filter((el) => {
      const t = Number(el.getAttribute('tabindex'))
      return Number.isFinite(t) && t >= 0
    })
    if (!all.length) return
    const active = svg.ownerDocument?.activeElement ?? null
    let at = active ? all.indexOf(active) : -1
    if (at < 0 && active && svg.contains(active)) at = all.findIndex((el) => el.contains(active))
    const next = at < 0 ? (step > 0 ? all[0] : all[all.length - 1]) : all[at + step]
    if (!next) return
    const host = next.hasAttribute(CULLED) ? next : next.closest(`[${CULLED}]`)
    if (!host) return
    this.tabbed.add(host)
    host.removeAttribute(CULLED)
    for (const it of this.items) if (it.els[0] === host) { it.shown = true; this.shown.add(it) }
  }

  /** The notes held laid out whatever the view: the pin's (a box), plus, in an editor, the selection and the focus. */
  private heldEls(): Set<Element> {
    const out = new Set<Element>(this.tabbed)
    if (!this.opts.editor && this.opts.keyboard !== 'hold') return out
    const doc: Document | undefined = this.slate?.canvas?.node?.ownerDocument
    const active = doc?.activeElement
    if (active && this.slate?.canvas?.node?.contains?.(active)) {
      const note = active.closest?.('[data-node-id]')
      if (note) { out.add(note); this.tabbed.clear() }
    }
    if (this.opts.editor) {
      let selected: any[] = []
      try { selected = this.slate?.getSelectedNodes?.() ?? [] } catch { selected = [] }
      for (const n of selected) { const el = n?.svgGroup?.node; if (el) out.add(el) }
    }
    return out
  }

  /** The ids of the notes held laid out now (editor mode: the selection, the focused note, a note Tab goes to). */
  public held(): string[] {
    const ids: string[] = []
    for (const el of this.heldEls()) { const id = el.getAttribute?.('data-node-id'); if (id) ids.push(id) }
    return ids
  }

  public disable(): void {
    if (!this.on) return
    this.on = false
    this.observer?.disconnect()
    this.observer = null
    if (this.keys) this.slate?.element?.removeEventListener?.('keydown', this.keys, true)
    this.keys = null
    for (const off of this.undo.splice(0)) off()
    culling.deferred.delete(this.later)
    this.tabbed.clear()
    culling.active = Math.max(0, culling.active - 1)
    this.showAll()
    this.items = []
    this.shown.clear()
    this.grid.clear()
    this.byEl.clear()
  }

  /** The notes moved, came or went some way the cull did not see: rebuild its index at the next view change. */
  public refresh(): void {
    this.dirty = true
    if (this.on) this.update()
  }

  /**
   * Never set aside the notes meeting `box` (slate units), wherever the view goes: what a host measures on screen while
   * the person may look elsewhere (a course stop's question and reveal). null lets go.
   */
  public pin(box: CullBox | null): void {
    this.pinned = box ? { x0: box.x, y0: box.y, x1: box.x + box.width, y1: box.y + box.height } : null
    if (this.on) this.update()
  }

  /** Run `fn` with every note laid out (a host measuring notes), then set aside again what is far from the view. */
  public measure<T>(fn: () => T): T {
    if (!this.on) return fn()
    this.showAll()
    try { return fn() } finally { this.update() }
  }

  /** How many notes are left out now, of how many (for hosts and tests). */
  public stats(): { culled: number; total: number } {
    return { culled: this.items.length - this.shown.size, total: this.items.length }
  }

  private noteBox(o: any): [number, number, number, number] | null {
    const x = Number(o?.x), y = Number(o?.y), w = Number(o?.width), h = Number(o?.height)
    if (![x, y, w, h].every(Number.isFinite)) return null
    // A rotated note reaches its diagonal at most: a box that holds any rotation.
    const r = o?.rotate?.rotationAngle ? Math.hypot(w, h) / 2 : 0
    if (r) {
      const cx = x + w / 2, cy = y + h / 2
      return [cx - r, cy - r, cx + r, cy + r]
    }
    return [x, y, x + w, y + h]
  }

  private rebuild(): void {
    // What is set aside now stays so if it is still indexed (a refresh after a room change does not lay out the whole
    // slate again); anything else shows: a note gone from the index must not stay hidden by a stale attribute.
    const hidden = new Set<Element>()
    for (const it of this.items) if (!it.shown) hidden.add(it.els[0])
    this.items = []
    this.grid.clear()
    this.byEl.clear()
    const svg: Element | undefined = this.slate?.canvas?.node
    const nodes: any[] = this.slate?.nodes?.allNodes ?? []
    this.indexedCount = nodes.length
    this.dirty = false
    const settle = () => {
      // An element drawn again may come with the attribute (a note a collaborator's change rebuilt from its old group):
      // what it shows is read from the element, so the next pass lays it out if it is wanted.
      for (const it of this.items) if (hidden.delete(it.els[0]) || it.els[0].hasAttribute?.(CULLED)) it.shown = false
      for (const el of hidden) el.removeAttribute(CULLED)
      this.shown = new Set(this.items.filter((it) => it.shown))
      this.fresh = this.shown.size === this.items.length
    }
    if (!svg || nodes.length < this.opts.minNotes) return settle()
    const byId = new Map<string, Item>()
    for (const n of nodes) {
      const el: Element | undefined = n?.svgGroup?.node
      const b = this.noteBox(n?.options)
      if (!el || !b || !n?.options?.id) continue
      const it: Item = { els: [el], x0: b[0], y0: b[1], x1: b[2], y1: b[3], shown: true, mark: 0, node: n }
      this.items.push(it)
      this.byEl.set(el, it)
      byId.set(String(n.options.id), it)
    }
    // A connector spans its two notes (bent or curved lines bulge a little past them: a fifth of the span allowed).
    for (const line of Array.from(svg.querySelectorAll('[data-source-node-id][data-target-node-id]'))) {
      const a = byId.get(line.getAttribute('data-source-node-id') || '')
      const b = byId.get(line.getAttribute('data-target-node-id') || '')
      if (!a || !b) continue
      const x0 = Math.min(a.x0, b.x0), y0 = Math.min(a.y0, b.y0), x1 = Math.max(a.x1, b.x1), y1 = Math.max(a.y1, b.y1)
      const pad = 0.2 * Math.max(x1 - x0, y1 - y0)
      this.items.push({ els: [line], x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad, shown: true, mark: 0 })
    }
    for (const it of this.items) {
      for (let cx = Math.floor(it.x0 / CELL); cx <= Math.floor(it.x1 / CELL); cx++)
        for (let cy = Math.floor(it.y0 / CELL); cy <= Math.floor(it.y1 / CELL); cy++) {
          const k = key(cx, cy)
          let list = this.grid.get(k)
          if (!list) this.grid.set(k, (list = []))
          list.push(it)
        }
    }
    settle()
  }

  private showAll(): void {
    for (const it of this.items) if (!it.shown) { for (const el of it.els) el.removeAttribute(CULLED); it.shown = true }
    this.shown = new Set(this.items)
  }

  /**
   * A note moved, resized or drawn again since the index was built (a drag, a growing card): its box is stale. No layout.
   */
  private moved(): boolean {
    // The slate's notes as they are now (a collaborator's change may put a new note object on the same element).
    const nodes: any[] = this.slate?.nodes?.allNodes ?? []
    for (const n of nodes) {
      const el = n?.svgGroup?.node
      const b = this.noteBox(n?.options)
      if (!el || !b || !n?.options?.id) continue
      const it = this.byEl.get(el)
      if (!it || b[0] !== it.x0 || b[1] !== it.y0 || b[2] !== it.x1 || b[3] !== it.y1) return true
    }
    return false
  }

  /** The items meeting `r`, each once. */
  private query(r: { x0: number; y0: number; x1: number; y1: number }, mark: number, out: Item[]): void {
    const cx0 = Math.floor(r.x0 / CELL), cx1 = Math.floor(r.x1 / CELL), cy0 = Math.floor(r.y0 / CELL), cy1 = Math.floor(r.y1 / CELL)
    const meets = (it: Item) => it.x0 < r.x1 && it.x1 > r.x0 && it.y0 < r.y1 && it.y1 > r.y0
    // A view wider than the slate's grid (zoomed far out) is answered by a scan.
    if ((cx1 - cx0 + 1) * (cy1 - cy0 + 1) > this.grid.size) {
      for (const it of this.items) if (it.mark !== mark && meets(it)) { it.mark = mark; out.push(it) }
      return
    }
    for (let cx = cx0; cx <= cx1; cx++)
      for (let cy = cy0; cy <= cy1; cy++) {
        const list = this.grid.get(key(cx, cy))
        if (list) for (const it of list) if (it.mark !== mark && meets(it)) { it.mark = mark; out.push(it) }
      }
  }

  /** Show what is within the margin of the view, set aside what is beyond the keep band. */
  /** A pass asked for while a measure has notes laid out runs once they are set aside again (viewCullHandle layOut). */
  private later = () => this.update()

  public update(): void {
    if (!this.on) return
    if (culling.measuring) { culling.deferred.add(this.later); return }
    const nodes: any[] = this.slate?.nodes?.allNodes ?? []
    if (this.dirty || nodes.length !== this.indexedCount || this.moved()) this.rebuild()
    if (!this.items.length) return
    let vb: CullBox | null = null
    try { vb = this.slate.canvas.viewbox() } catch { vb = null }
    if (!vb || !(vb.width > 0) || !(vb.height > 0)) return
    // The bands grow by a share of the view's shorter side on every side: on a phone held upright a share of each side
    // would keep a band of the slate several screens tall laid out (measured: 183 notes against 89 at 1440).
    const side = Math.min(vb.width, vb.height)
    const band = (f: number) => ({ x0: vb!.x - side * f, y0: vb!.y - side * f, x1: vb!.x + vb!.width + side * f, y1: vb!.y + vb!.height + side * f })
    const want: Item[] = []
    const showMark = ++this.mark
    this.query(band(this.opts.margin), showMark, want)
    if (this.pinned) this.query(this.pinned, showMark, want)
    const held = this.heldEls()
    if (held.size) for (const it of this.items) if (it.mark !== showMark && held.has(it.els[0])) { it.mark = showMark; want.push(it) }
    // Shown notes still inside the keep band stay (hysteresis).
    const keep = band(this.opts.keep)
    const next = new Set<Item>(want)
    for (const it of this.shown) {
      if (next.has(it)) continue
      if (!this.fresh && it.x0 < keep.x1 && it.x1 > keep.x0 && it.y0 < keep.y1 && it.y1 > keep.y0) next.add(it)
    }
    // One pass of writes: only the notes whose state changes.
    for (const it of this.shown) if (!next.has(it)) { for (const el of it.els) el.setAttribute(CULLED, ''); it.shown = false }
    for (const it of next) if (!it.shown) { for (const el of it.els) el.removeAttribute(CULLED); it.shown = true }
    this.shown = next
    this.fresh = false
  }

  public destroy(): void {
    this.disable()
    this.slate = null
  }
}

const key = (cx: number, cy: number) => cx * 1_000_003 + cy

/**
 * The rule that hides a set-aside note, put in the page the canvas is in (once): slateboxjs.css carries it too, but a
 * host that does not load that stylesheet (a Meteor app bundles only what its modules import) would mark notes and
 * hide nothing. In a shadow root it goes there, else in the document's head.
 */
export const CULL_RULE_ID = 'sb-view-cull'
function hideRule(svg: Element): void {
  const doc = svg.ownerDocument
  const root: any = svg.getRootNode?.()
  const host: any = root && root !== doc && typeof root.appendChild === 'function' ? root : doc?.head
  if (!doc || !host || host.querySelector?.(`#${CULL_RULE_ID}`)) return
  const style = doc.createElement('style')
  style.id = CULL_RULE_ID
  style.textContent = `svg [${CULLED}], svg [${CULLED}] * { display: none !important; }`
  host.appendChild(style)
}
