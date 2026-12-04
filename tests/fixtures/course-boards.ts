// The learning boards (tally.ts, learnRules.ts, the sort question) on a designed slate, as a course plays them and a
// team adds them: each from the library (catalogPreset) with the slate's palette (appearance.palette) and its callout.
//   ?theme=dark (default, a course era's navy) | light (a team slate's paper) | plain (no palette: the host's look)
//   ?mode=answer: a learner on a view-only slate (answering: only their chips move, only their reflection is written)
//   ?only=<catalog id>: that board alone
// window.course exposes the slate, the boards, a log of changes and what was said, and screen boxes of notes.
import { Slate } from '../../src'
import { applyPlacements, attachWorkshop, validateWorkshop, workshopReserve, type AttachedWorkshop, type Workshop, type WorkshopChangeEvent } from '../../src/workshops/model'
import { catalogPreset, withRevealNotes } from '../../src/workshops/catalog'
import '../../src/workshops/behaviour'

const params = new URLSearchParams(location.search)
const theme = params.get('theme') ?? 'dark'
const answering = params.get('mode') === 'answer'
const palettes: Record<string, { ink: string; paper: string; accent: string } | null> = {
  // 2010 to 2016, "Deep learning takes off": the spike's era palette.
  dark: { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' },
  light: { ink: '#1d2b24', paper: '#f7f3e8', accent: '#2f6f5e' },
  plain: null,
}
const palette = palettes[theme] ?? palettes.dark
const paper = palette?.paper ?? '#eeeee3'

const log = { changes: [] as { next: Workshop; change: WorkshopChangeEvent }[], said: [] as string[] }
const slate = new Slate('#slate', {
  name: 'Course boards test', showZoom: false,
  viewPort: { originalWidth: innerWidth, originalHeight: innerHeight, showCoordinates: false },
  containerStyle: { backgroundColor: paper },
  events: { isReadOnly: () => answering },
} as any)
const announce = (slate as any).announce?.bind(slate)
;(slate as any).announce = (text: string) => { log.said.push(text); return announce?.(text) }

// The board's notes in the course's type; the slate's ink on its paper.
const style = { fontFamily: "'IBM Plex Sans', system-ui, sans-serif", fontSize: 16, laneFontSize: 17, cornerRadius: 10 }
const look = (board: Workshop): Workshop => validateWorkshop({ ...board, ...(palette && { appearance: { ...board.appearance, palette } }) })

/** The five boards, each asking the era's question. */
function boards(): { id: string; board: Workshop }[] {
  const poll = catalogPreset('quick-poll')
  const scale = catalogPreset('confidence-scale')
  const predict = catalogPreset('predict')
  const reflect = catalogPreset('reflect')
  const sort = catalogPreset('graded-sort')
  return [
    { id: 'quick-poll', board: look({ ...poll, title: 'A maker and a judge training each other: where would you use that idea?', callout: { kicker: 'Your turn' },
      lanes: [{ id: 'vote-tray', label: 'Your vote' }, { id: 'option-a', label: 'Making images' }, { id: 'option-b', label: 'Spotting fakes and forgeries' },
        { id: 'option-c', label: 'Testing a design' }, { id: 'not-sure', label: 'Not sure yet' }] }) },
    { id: 'confidence-scale', board: look({ ...scale, title: 'Could a computer beat the world Go champion before 2020?', callout: { kicker: 'How sure are you?' } }) },
    { id: 'predict', board: withRevealNotes(look({ ...predict, title: 'ImageNet 2012',
      callout: { kicker: 'Predict', text: 'By how much did AlexNet beat the next team at ImageNet 2012?' },
      lanes: [{ id: 'guess-tray', label: 'Your guess' }, { id: 'choice-a', label: 'About 1 point' }, { id: 'choice-b', label: 'About 4 points' }, { id: 'choice-c', label: 'Over 10 points' }],
      quiz: { ...predict.quiz!, questions: [{ ...predict.quiz!.questions[0], prompt: 'By how much did AlexNet beat the next team?' }] } }), ['what-happened']) },
    { id: 'reflect', board: look({ ...reflect, title: 'Which of these breakthroughs changes your own work most, and how?', callout: { kicker: 'Reflect' } }) },
    { id: 'graded-sort', board: look({ ...sort, title: 'Sort each breakthrough by what it learned from.', callout: { kicker: 'Era check' },
      lanes: [{ id: 'sort-tray', label: 'To sort' }, { id: 'group-a', label: 'Images' }, { id: 'group-b', label: 'Words and games' }],
      cards: [{ id: 'item-1', label: 'AlexNet wins ImageNet', laneId: 'sort-tray' }, { id: 'item-2', label: 'word2vec is posted', laneId: 'sort-tray' },
        { id: 'item-3', label: 'GANs make faces', laneId: 'sort-tray' }, { id: 'item-4', label: 'AlphaGo beats Lee Sedol', laneId: 'sort-tray' }] }) },
  ].filter(item => !params.get('only') || item.id === params.get('only'))
}

const api = {
  slate, log, ready: false, boards: {} as Record<string, AttachedWorkshop>, palette, applyPlacements,
  /** Screen box of a note, by its id (through worldToClient, after any camera move). */
  box(id: string) {
    const o = slate.nodes.one(id)?.options
    if (!o) return null
    const a = slate.worldToClient({ x: o.x ?? 0, y: o.y ?? 0 })
    const b = slate.worldToClient({ x: (o.x ?? 0) + (o.width ?? 0), y: (o.y ?? 0) + (o.height ?? 0) })
    return { x: a.x, y: a.y, width: b.x - a.x, height: b.y - a.y }
  },
  /** The screen box the browser itself measures for a note (its drawn group). */
  drawnBox(id: string) {
    const element = document.querySelector(`[data-node-id="${CSS.escape(id)}"]`) as SVGGraphicsElement | null
    const r = element?.getBoundingClientRect()
    return r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null
  },
  /** Frame one board (its chrome included) in the view. */
  frame(id: string) {
    const board = api.boards[id]
    const box = board.frameAt(1)
    slate.fitToWidth({ x: box.x - 60, y: box.y - 40, width: box.width + 120, height: box.height + 220 }, 16, 1.4)
  },
}
;(window as any).course = api

;(async () => {
  let x = 0, y = 0, rowHeight = 0
  const list = boards()
  for (const [index, { id, board }] of list.entries()) {
    const room = workshopReserve(board, {})
    const scope = index === 0 ? 'main' : 'b' + (index + 1)
    api.boards[id] = attachWorkshop(slate, board, {
      origin: { x, y: y + 260 }, scope, style, answering, written: {},
      onChange: (next, change) => { log.changes.push({ next, change }); if (!answering) api.boards[id].update(next) },
    })
    await api.boards[id].whenDrawn()
    const frame = api.boards[id].frame
    if (id === 'predict') {
      // What really happened: a slate note beside the prediction, hidden until the guess is in (the reveal rule).
      slate.addNode({ id: 'what-happened', x: x + frame.width + 30, y: y + 260, width: 300, height: 150, shape: 'rectangle',
        text: 'Over 10 points: AlexNet’s error was 15.3%, the next team’s 26.2%.', backgroundColor: palette?.accent ?? '#ffda75', fontColor: palette?.paper ?? '#1f3d33',
        fontSize: 18, fontFamily: 'Georgia, serif' } as any)
      // A source card with a link: its words keep clear of the link's badge.
      slate.addNode({ id: 'source-card', x: x + frame.width + 30, y: y + 440, width: 300, height: 92, shape: 'rectangle',
        text: 'ImageNet Classification with Deep Convolutional Neural Networks (2012)', backgroundColor: '#f4ecd8', fontColor: '#0f1c33', fontSize: 15,
        link: { show: true, type: 'url', data: 'https://papers.nips.cc/paper/4824' } } as any)
    }
    const width = Math.max(room.width, frame.width) + (id === 'predict' ? 400 : 0)
    rowHeight = Math.max(rowHeight, frame.height + 300)
    x += width + 140
    if (x > 2600) { x = 0; y += rowHeight; rowHeight = 0 }
  }
  slate.fitToContent()
  api.ready = true
})()
