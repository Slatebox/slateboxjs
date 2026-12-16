// Round 2 axis boards on a live slate (tests/fixtures/axis-boards.html): a timeline, a log estimate, a range estimate
// and a spectrum, each drawn by its kit (slateboxjs/boards/axis) and answered as a learner answers on a course slate.
//   ?board=timeline | estimate | range | spectrum | confidence | ai-course | effects
//   ?theme=dark (a course era's navy) | opening (the AI course's warm black) | light (a team slate's paper)
//   ?lesson (drawn as a course draws it: learn mode's chips, bands and words a size up)
//   ?narrow (a phone's layout, to the screen's width: smaller markers, a stepper per chip)
// window.axis exposes the slate, the board, a log of changes, grade(key) (grades this learner's answer with the
// engine's gradeResponse, plays the reveal delight and hands the truth to the board as the host's release), and the
// screen box of a note. ?board=effects draws a row of notes joined by lines for the path effects (flow, travel, sweep).
import { Slate } from '../../src'
import { attachWorkshop, gradeResponse, validateWorkshop, type AttachedWorkshop, type QuizKey, type Workshop } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { kitFor } from '../../src/boards'
import '../../src/boards/axis'
import { axisResponse, axisX, estimateSample, spectrumSample, timelineSample } from '../../src/workshops/rules'
import { axisLayout } from '../../src/boards/axis'

const params = new URLSearchParams(location.search)
const which = params.get('board') ?? 'timeline'
const theme = params.get('theme') ?? 'light'
const palettes: Record<string, { ink: string; paper: string; accent: string }> = {
  dark: { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' },
  // The AI course's opening era (app library-courses/ai-2010-2026: ink, bg2, accent), its warm museum black.
  opening: { ink: '#f6efe3', paper: '#2b2119', accent: '#e8b765' },
  light: { ink: '#1d2b24', paper: '#f7f3e8', accent: '#2f6f5e' },
}
const palette = palettes[theme] ?? palettes.light
/** The layout the board is drawn in: a phone's (?narrow), learn mode's (?lesson), or a team slate's. */
const boardLayout = params.has('narrow') ? { narrow: true, width: Math.min(innerWidth - 16, 420) } : params.has('lesson') ? { lesson: true } : {}
// No --slatebox-board-* properties here: the app sets them only on a dark canvas that follows the theme, never on a
// course slate with its own background, so the board must read from its palette alone (axisInk).

const set = { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' as const }
const rule = (id: string, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'warn') => ({ id, on: true, severity, set, ...body })
const learn = (board: Workshop, type: 'place' | 'estimate' | null, extra: unknown[] = []) => validateWorkshop({
  ...board, appearance: { ...board.appearance, palette },
  behaviour: { version: 1, rev: 1, rules: [...(board.behaviour?.rules ?? []).filter(item => item.kind !== 'tally' && !extra.some(more => (more as { kind: string }).kind === item.kind)),
    ...(type ? [rule('answer', { kind: 'answer', questions: [{ qid: 'q', type, keyRef: 'k' }] }), rule('reveal', { kind: 'reveal', after: 'answer', truth: true })] : []), ...extra] },
})

const boards: Record<string, () => { board: Workshop; key?: QuizKey; earlier?: Record<string, number> }> = {
  timeline: () => ({
    board: learn({ ...timelineSample(), title: 'Drop era 1’s moments on 2008–2018', callout: { kicker: 'Place it', text: 'Drop each moment of era 1 on its year.' } }, 'place'),
    key: { k: { at: { deepmind: 2010, watson: 2011, alexnet: 2012, gans: 2014, openai: 2015, alphago: 2016 } } },
  }),
  estimate: () => ({
    board: learn({ ...estimateSample(), title: 'How big was GPT-3?', tally: { as: 'distribution', bins: [0, 1, 2, 4, 6, 9, 5, 3, 1, 0], n: 31, median: 9e10 } } as Workshop, 'estimate',
      [rule('tally', { kind: 'tally', show: 'after-answer', as: 'distribution' })]),
    key: { k: { value: 1.75e11, tolerance: { kind: 'ratio', full: 0.25, half: 1 } } },
  }),
  range: () => ({
    board: learn({ ...estimateSample(), title: 'AlexNet’s ImageNet 2012 error rate', callout: { kicker: 'Estimate', text: 'Give a range you are 80% sure holds AlexNet’s top-5 error.' },
      axis: { scale: 'linear', min: 0, max: 60, unit: 'percent', tick: 5, mode: 'estimate', range: true }, cards: [{ id: 'guess', label: 'My range', laneId: 'tray' }] } as Workshop, 'estimate',
    [rule('snap', { kind: 'axisSnap', step: 0.5 }, 'refuse'), rule('width', { kind: 'rangeWidth', max: 40 }, 'refuse')]),
    key: { k: { value: 15.3, tolerance: { kind: 'abs', full: 10, half: 20 } } },
  }),
  // The AI course's first stop as the app's course compiler builds it (course-stations.mjs spectrum): ?board=ai-course&theme=opening&lesson
  'ai-course': () => ({
    board: learn({
      version: 1, kind: 'axis', title: 'Before we start: how well do you know the story of modern AI?',
      axis: { scale: 'linear', min: 0, max: 100, unit: 'number', tick: 10, mode: 'spectrum', labels: ['Not at all', 'Very well'] },
      lanes: [{ id: 'line', label: 'Where you stand' }, { id: 'tray', label: 'Your marker' }], cards: [{ id: 'me', label: 'Me', laneId: 'tray' }],
      tally: { as: 'distribution', bins: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0], n: 1, median: 60 },
    } as Workshop, null, [rule('snap', { kind: 'axisSnap', step: 5 }, 'refuse'), rule('tally', { kind: 'tally', show: 'after-answer', as: 'distribution' })]),
  }),
  // A course's "how sure are you?" stop read to the unit (no snap): ?board=confidence&lesson. Its marker is a rounded card
  // with a small caret (owner, 2026-12-16), the caret's point on the value (tests/e2e/axis-marker-outline.spec.ts).
  confidence: () => ({
    board: learn({
      version: 1, kind: 'axis', title: 'How sure are you?', callout: { kicker: 'How sure are you?', text: 'Drag your marker to where you stand.' },
      axis: { scale: 'linear', min: 0, max: 100, unit: 'number', tick: 10, mode: 'spectrum', labels: ['Not sure', 'Certain'] },
      lanes: [{ id: 'line', label: 'Where you stand' }, { id: 'tray', label: 'Your marker' }], cards: [{ id: 'me', label: 'My answer', laneId: 'tray' }],
    } as Workshop, null),
  }),
  spectrum: () => ({
    board: learn({ ...spectrumSample(), title: 'How well do you know the story of modern AI?', callout: { kicker: 'Where do you stand?', text: 'Now, at the end: how well do you know the story of modern AI?' },
      axis: { ...spectrumSample().axis!, labels: ['Barely', 'Very well'] }, tally: { as: 'distribution', bins: [0, 1, 1, 2, 3, 5, 8, 7, 4, 2], n: 33, median: 64 } } as Workshop, null,
    [rule('tally', { kind: 'tally', show: 'after-answer', as: 'distribution' })]),
    earlier: { me: 25 },
  }),
}

const log = { changes: [] as Workshop[], said: [] as string[] }
const slate = new Slate('#slate', {
  name: 'Axis boards', showZoom: false,
  viewPort: { originalWidth: innerWidth, originalHeight: innerHeight, showCoordinates: false },
  containerStyle: { backgroundColor: palette.paper },
} as any)
const announce = (slate as any).announce?.bind(slate)
;(slate as any).announce = (text: string) => { log.said.push(text); return announce?.(text) }
const style = { fontFamily: "'IBM Plex Sans', system-ui, sans-serif", fontSize: 15, laneFontSize: 16, cornerRadius: 10 }

const api: any = {
  slate, log, ready: false, board: null as AttachedWorkshop | null,
  /** What the board is drawn with (the kit, its layout and note style), for a picture of it drawn without the canvas. */
  kit: kitFor('axis'), style, layout: { ...boardLayout, ...(params.has('lesson') && { lesson: true }) },
  box(id: string) {
    const element = document.querySelector(`[data-node-id="${CSS.escape(id)}"]`) as SVGGraphicsElement | null
    const r = element?.getBoundingClientRect()
    return r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null
  },
  /** The screen point of `value` on the line, in the band of `row` (the first when left out), as a chip's middle would sit. */
  pointFor(value: number, row?: string, dy = 0) {
    const board = api.board.value as Workshop
    const g = axisLayout(board, boardLayout)
    const band = g.bands.find(item => item.id === (row ?? '')) ?? g.bands[0]
    const o = api.board.origin
    return (slate as any).worldToClient({ x: o.x + axisX(board, value, g.width, g.pad), y: o.y + band.top + band.height - 56 + dy })
  },
  /** The screen point of `value` on the line itself (where a range's bar is drawn). */
  linePoint(value: number) {
    const board = api.board.value as Workshop
    const g = axisLayout(board, boardLayout)
    const o = api.board.origin
    return (slate as any).worldToClient({ x: o.x + axisX(board, value, g.width, g.pad), y: o.y + g.lineY })
  },
  /** The screen point of a range's grip. */
  gripPoint(name: string) {
    const element = document.querySelector(`[data-node-id="${CSS.escape(name)}"]`) as SVGGraphicsElement | null
    const r = element?.getBoundingClientRect()
    return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null
  },
  /** Grade this learner's answer, hand the truth over as the host's release, and play the reveal's delight. */
  grade() {
    const spec = boards[which]()
    const board = api.board.value as Workshop
    const result = gradeResponse(board, axisResponse(board), spec.key!).perQuestion[0]
    api.board.setRelease({ truth: result.truth })
    const close = result.truth && result.truth.t === 'values' ? result.truth.close : {}
    const right = Object.keys(close).filter(id => close[id] !== 'off').sort((a, b) => (board.cards.find(c => c.id === a)?.at ?? 0) - (board.cards.find(c => c.id === b)?.at ?? 0))
    // Each chip within the mark glows in turn, left to right; all of them right: a burst along the line.
    if (right.length) (slate as any).effect('card-' + right[0], 'sweep', { path: right.slice(1).map(id => 'card-' + id), duration: 1400 })
    return result
  },
  /** Effects page: play one path effect. */
  play(kind: 'flow' | 'travel' | 'sweep') {
    if (kind === 'flow') return (slate as any).effect('n1->n2', 'flow', { duration: 2000 })
    return (slate as any).effect('n1', kind, { path: ['n2', 'n3', 'n4'], duration: 2400 })
  },
}
;(window as any).axis = api

;(async () => {
  if (which === 'catalog') {
    // The three library entries as the library previews them: each board a draft beside its card (name, line, why it
    // teaches better than a column, and how a team uses it).
    const { catalogEntry, catalogPreset } = await import('../../src/workshops/catalog')
    const { catalogSamples } = await import('../../src/workshops/samples')
    let y = 0
    const cards: string[] = []
    for (const [i, id] of ['timeline', 'estimate', 'spectrum'].entries()) {
      const entry = catalogEntry(id)!
      const board = validateWorkshop({ ...catalogPreset(id, undefined, catalogSamples), appearance: { palette } })
      const attached = attachWorkshop(slate, board, { kit: kitFor('axis'), origin: { x: 0, y }, scope: i ? 'c' + i : 'main', style, draft: true })
      await attached.whenDrawn()
      cards.push('<article><h2>' + entry.name + '</h2><p class="line">' + entry.line + '</p><p><b>Better than a column:</b> ' + entry.teaches + '</p><p><b>Team use:</b> ' + entry.teamUse +
        '</p><p class="say">Say “' + entry.addSay[0] + '” · add_component ' + entry.add!.kind + ' {' + Object.keys(entry.add!.fields).join(', ') + '}</p></article>')
      y += attached.frame.height + 160
    }
    const panel = document.createElement('aside')
    panel.innerHTML = '<h1>Learn · new in the library</h1>' + cards.join('')
    Object.assign(panel.style, { position: 'fixed', right: '0', top: '0', bottom: '0', width: '430px', overflow: 'auto', background: '#fffdf6', borderLeft: '1px solid #d8d2c2',
      padding: '18px 20px', font: '14px/1.45 system-ui, sans-serif', color: '#1d2b24', boxShadow: '-6px 0 18px rgba(0,0,0,.06)' })
    const css = document.createElement('style')
    css.textContent = 'aside h1{font:600 18px Georgia,serif;margin:0 0 12px}aside article{border:1px solid #e3ddcd;border-radius:10px;padding:10px 12px;margin:0 0 12px;background:#fff}aside h2{font:600 16px system-ui;margin:0 0 4px}aside .line{color:#2f6f5e;margin:0 0 6px}aside p{margin:0 0 6px}aside .say{color:#6b675c;font-size:12.5px}'
    document.head.appendChild(css)
    document.body.appendChild(panel)
    slate.fitToWidth({ x: -40, y: -200, width: 2700, height: y + 200 }, 16, 1)
    api.ready = true
    return
  }
  if (which === 'effects') {
    const labels = ['Lots of text', 'Pre-train', 'Train on a task', 'Use']
    const notes: any[] = labels.map((text, i) => slate.addNode({ id: 'n' + (i + 1), x: i * 300, y: 0, width: 220, height: 110, shape: 'rectangle', text,
      backgroundColor: '#fff7d6', fontColor: '#1d2b24', fontSize: 20, borderColor: '#c9a227', borderWidth: 2 } as any))
    await Promise.all(notes.map(note => note.ready))
    await new Promise(r => setTimeout(r, 200))
    for (let i = 0; i < 3; i++) notes[i].relationships?.addAssociation(notes[i + 1], { lineColor: '#5d6b66', lineWidth: 3, isStraightLine: true, lineType: 'straight' })
    slate.fitToContent()
    await new Promise(r => setTimeout(r, 300))
    await (slate as any).preloadEffects()
    api.ready = true
    return
  }
  const spec = boards[which]()
  api.board = attachWorkshop(slate, spec.board, {
    kit: kitFor('axis'), origin: { x: 0, y: 0 }, style, answering: true, lesson: params.has('lesson'), written: {}, earlier: spec.earlier ?? null,
    ...(params.has('narrow') && { layout: boardLayout }),
    onChange: next => {
      const before = api.board.value as Workshop
      log.changes.push(next)
      // The host passes the class's aggregates with every redraw (never saved with the board).
      api.board.update(spec.board.tally ? { ...next, tally: spec.board.tally } : next)
      // Delight on each contribution: a ripple on the chip that landed.
      const moved = next.cards.find(card => JSON.stringify(card) !== JSON.stringify(before.cards.find(item => item.id === card.id)))
      if (moved) setTimeout(() => (slate as any).effect('card-' + moved.id, 'ripple'), 60)
    },
  })
  await api.board.whenDrawn()
  await (slate as any).preloadEffects()
  const frame = api.board.frameAt(1)
  slate.fitToWidth({ x: frame.x - 40, y: frame.y - 30, width: frame.width + 80, height: frame.height + 60 }, 16, 1.2)
  api.ready = true
})()
