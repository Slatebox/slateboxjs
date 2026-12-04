// Round 2's rank, tree and pipeline on a live slate, each from its add_component builder, for screenshots and e2e:
//   ?board=rank|tree|pipeline   ?phase=before|during|after   ?answer (a learner: only their chips move)
// window.r2 exposes the slate, the board, the key, the log, and helpers to grade and to play the delight (the engine's
// note effects; the burst is drawn by the fixture as the app's confetti stands in for it).
import { Slate } from '../../src'
import { attachWorkshop, gradeResponse, readResponse, validateWorkshop, workshopNodeIds, type AttachedWorkshop, type Workshop, type WorkshopChangeEvent } from '../../src/workshops/model'
import { playNodeEffect } from '../../src/core/effects'

const params = new URLSearchParams(location.search)
const kind = params.get('board') ?? 'rank'
const answering = params.has('answer')
const log = { changes: [] as { next: Workshop; change: WorkshopChangeEvent }[], said: [] as string[], played: [] as string[] }
const slate = new Slate('#slate', {
  name: 'Round 2 boards', showZoom: false,
  viewPort: { originalWidth: innerWidth, originalHeight: innerHeight, showCoordinates: false },
  containerStyle: { backgroundColor: '#f7f3e8' },
  events: { isReadOnly: () => answering },
} as any)
const announce = (slate as any).announce?.bind(slate)
;(slate as any).announce = (text: string) => { log.said.push(text); return announce?.(text) }
const style = { fontFamily: "'IBM Plex Sans', system-ui, sans-serif", fontSize: 16, laneFontSize: 17, cornerRadius: 10 }

/** The app's burst, as a stand-in: a ring of dots from a point (reduced motion: one still ring). */
function burst(at: { x: number; y: number }, size: 'small' | 'medium') {
  const layer = document.createElement('div')
  layer.setAttribute('data-burst', size)
  layer.style.cssText = `position:fixed;left:${at.x}px;top:${at.y}px;pointer-events:none;z-index:5`
  const n = size === 'medium' ? 28 : 14, reach = size === 'medium' ? 150 : 90
  const colors = ['#f2a93b', '#2f6f5e', '#c2410c', '#3f6f8e', '#7b3fa0']
  for (let i = 0; i < n; i++) {
    const dot = document.createElement('i')
    const a = (i / n) * Math.PI * 2, r = reach * (0.7 + (i % 3) * 0.15)
    dot.style.cssText = `position:absolute;width:10px;height:10px;border-radius:${i % 2 ? '2px' : '50%'};background:${colors[i % colors.length]};` +
      `transform:translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${i * 37}deg)`
    layer.append(dot)
  }
  document.body.append(layer)
}

const api = {
  slate, log, ready: false, board: null as AttachedWorkshop | null, key: undefined as Record<string, unknown> | undefined, grade: null as any,
  box(id: string) {
    const o = slate.nodes.one(id)?.options
    if (!o) return null
    const a = slate.worldToClient({ x: o.x ?? 0, y: o.y ?? 0 })
    const b = slate.worldToClient({ x: (o.x ?? 0) + (o.width ?? 0), y: (o.y ?? 0) + (o.height ?? 0) })
    return { x: a.x, y: a.y, width: b.x - a.x, height: b.y - a.y }
  },
  card: (id: string) => workshopNodeIds.card(id),
  column: (id: string) => workshopNodeIds.column(id),
  /** Make edits on the board as the reducer does (the host's save), and draw them. */
  async edit(edits: unknown[]) {
    const { applyWorkshopEdits } = await import('../../src/workshops/model')
    const made = applyWorkshopEdits(api.board!.value, edits as never, { actor: { by: 'Sam', via: 'canvas' }, now: new Date().toISOString() })
    if ('refused' in made) throw new Error(made.refused.reason)
    api.board!.update(made.workshop)
    await api.board!.whenDrawn()
    // The notes glide to their places: settle before the next press lands on one. A tree grows as it fills: refit it.
    await new Promise(resolve => setTimeout(resolve, 900))
    if (kind === 'tree') { slate.fitToContent(); await new Promise(resolve => setTimeout(resolve, 300)) }
  },
  effect(cardId: string, effect: 'ripple' | 'glow' | 'shake' | 'pulse', color?: string) {
    log.played.push(effect + ':' + cardId)
    return playNodeEffect(slate.nodes.one(workshopNodeIds.card(cardId)) as any, effect, { duration: 2400, ...(color && { color }) })
  },
  burstAt(cardId: string, size: 'small' | 'medium') {
    const b = api.box(workshopNodeIds.card(cardId))!
    log.played.push('burst-' + size + ':' + cardId)
    burst({ x: b.x + b.width / 2, y: b.y + b.height / 2 }, size)
  },
  burstAtPoint(x: number, y: number, size: 'small' | 'medium') { log.played.push('burst-' + size); burst({ x, y }, size) },
  /** Grade the board as it stands through the answer contract, and hand the truth in (the host's release.truth). */
  async gradeAndReveal(response: unknown, truthTally?: unknown) {
    const board = api.board!.value
    api.grade = gradeResponse(board, readResponse(board, response), api.key as never)
    const truth = api.grade.perQuestion[0].truth
    api.board!.update(validateWorkshop({ ...board, ...(truth && { truth }), ...(truthTally ? { tally: truthTally } : {}) }))
    await api.board!.whenDrawn()
    return api.grade
  },
  async withTally(tally: unknown) {
    api.board!.update(validateWorkshop({ ...api.board!.value, tally }))
    await api.board!.whenDrawn()
  },
  lib: null as any,
}
;(window as any).r2 = api

;(async () => {
  const lib = await import('../../src/workshops/rules')
  await import('../../src/workshops/behaviour')
  api.lib = lib
  const { kitFor, boardLayoutFor } = await import('../../src/boards')
  if (kind === 'tree') await import('../../src/boards/nest')
  let made: { board: Workshop; key?: Record<string, unknown> }
  if (kind === 'rank') made = lib.rankBoard({ title: 'What should we fix first?', items: ['Slow search', 'No single sign-on', 'Exports break', 'No mobile app', 'Noisy alerts'], top: 3 })
  else if (kind === 'tree') made = lib.treeBoard({ title: 'Kinds of social engineering', root: 'Social engineering', graded: true,
    parents: [{ label: 'Phishing' }, { label: 'Pretexting' }, { label: 'Physical', place: true }],
    cards: [{ label: 'Vishing (voice calls)', under: 'Phishing' }, { label: 'Smishing (texts)', under: 'Phishing' }, { label: 'Fake IT support call', under: 'Pretexting' }, { label: 'Tailgating', under: 'Physical' }] })
  else made = lib.pipelineBoard({ title: 'How a chatbot is made', stations: [{ label: 'Collect', caption: 'Gather a huge pile of text' }, { label: 'Pre-train', caption: 'Learn to predict the next word' },
    { label: 'Fine-tune', caption: 'Learn to follow instructions' }, { label: 'Ship', caption: 'Put it in front of people' }],
    pieces: ['Web pages and books', 'Next-word prediction', 'Human feedback', 'Chat app'], decoys: ['Spreadsheet macro'] })
  api.key = made.key
  const board = validateWorkshop(made.board)
  const kit = kind === 'tree' ? kitFor('nest') : undefined
  api.board = attachWorkshop(slate, board, {
    ...(kit && { kit, layout: boardLayoutFor(innerWidth) }), origin: { x: 0, y: 0 }, style, answering, written: {},
    onChange: (next, change) => { log.changes.push({ next, change }); api.board!.update(validateWorkshop({ ...next, ...(api.board!.value.tally && { tally: api.board!.value.tally }), ...(api.board!.value.truth && { truth: api.board!.value.truth }) })) },
  })
  await api.board.whenDrawn()
  const frame = api.board.frameAt(1), bounds = api.board.bounds
  const x = Math.min(frame.x, bounds.x), y = Math.min(frame.y, bounds.y)
  const width = Math.max(frame.x + frame.width, bounds.x + bounds.width) - x, height = Math.max(frame.y + frame.height, bounds.y + bounds.height) - y
  if (kind === 'tree') slate.fitToContent()
  else slate.fitToWidth({ x: x - 40, y: y - 30, width: width + 80, height: height + 60 }, 16, 1.3)
  api.ready = true
})()
