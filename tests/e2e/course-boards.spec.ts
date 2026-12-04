import { expect, test, type Page } from '@playwright/test'

/**
 * The learning boards on a designed slate (tests/fixtures/course-boards.html): a quick poll with its tally, a confidence
 * scale, a prediction with its reveal, a reflection to write in and a sorting quiz, each a real board of notes with the
 * slate's palette and its own callout. On a dark course slate every word reads; a lane's name never runs onto its
 * counter; worldToClient agrees with what the browser draws after the camera moves; a link's badge sits clear of the
 * words; and a learner on a view-only slate drags their chips, sees the reveal once they answer, and writes their
 * reflection. SHOT_DIR keeps the screenshots (default test-results/course-boards).
 */
const shots = process.env.SHOT_DIR ?? 'test-results/course-boards'
const shot = (page: Page, name: string) => page.screenshot({ path: `${shots}/${name}.png` })

async function open(page: Page, query: string) {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/tests/fixtures/course-boards.html?' + query)
  await page.waitForFunction(() => (window as any).course?.ready === true)
  await page.waitForTimeout(400)
}

/** Drag a note's middle to another note's middle with the mouse, in steps, as a person does. */
async function drag(page: Page, from: string, to: string, dy = 0) {
  const a = await page.evaluate(id => (window as any).course.drawnBox(id), from)
  const b = await page.evaluate(id => (window as any).course.drawnBox(id), to)
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + dy, { steps: 12 })
  await page.mouse.up()
  await page.waitForTimeout(350)
}

const ratio = (page: Page, a: string, b: string) => page.evaluate(([x, y]) => {
  const lum = (hex: string) => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
  }
  const [m, n] = [lum(x), lum(y)].sort((p, q) => q - p)
  return (m + 0.05) / (n + 0.05)
}, [a, b])

test.describe('learning boards on a dark course slate', () => {
  test('every board takes the era palette: readable title, callout, names, counters and cards', async ({ page }) => {
    await open(page, 'theme=dark')
    await shot(page, '01-overview-dark')
    const palette = await page.evaluate(() => (window as any).course.palette)
    // The chrome: the title and the callout in the slate's ink, the kicker on its accent.
    const titles = await page.$$eval('[data-board-layer="board-title"], [data-board-layer="board-callout"]', nodes => nodes.map(node => node.getAttribute('fill')!))
    expect(titles.length).toBeGreaterThanOrEqual(5)
    for (const fill of titles) expect(await ratio(page, fill, palette.paper)).toBeGreaterThanOrEqual(4.5)
    const kickers = await page.$$eval('[data-board-layer="board-callout-kicker-box"]', nodes => nodes.map(node => node.getAttribute('fill')))
    expect(kickers).toHaveLength(5)
    expect(new Set(kickers)).toEqual(new Set([palette.accent]))
    // Every note of every board with words: its words on its own fill read at 4.5:1 or better.
    const pairs = await page.evaluate(() => {
      const out: { id: string; ink: string; fill: string }[] = []
      for (const node of (window as any).course.slate.nodes.allNodes) {
        const o = node.options
        if (!/(^|:)(lane|card|caption)-/.test(o.id) || !String(o.text ?? '').trim()) continue
        out.push({ id: o.id, ink: o.fontColor, fill: o.backgroundColor === 'transparent' ? (window as any).course.palette.paper : o.backgroundColor })
      }
      return out
    })
    expect(pairs.length).toBeGreaterThan(20)
    for (const pair of pairs) expect(await ratio(page, pair.ink, pair.fill), pair.id).toBeGreaterThanOrEqual(4.5)
  })

  test('a lane’s name never runs onto its counter, and worldToClient matches the drawing after the camera moves', async ({ page }) => {
    await open(page, 'theme=dark')
    for (const id of ['quick-poll', 'confidence-scale', 'predict', 'reflect', 'graded-sort']) {
      await page.evaluate(board => (window as any).course.frame(board), id)
      await page.waitForTimeout(250)
      await shot(page, '02-board-' + id)
      const lanes = await page.evaluate(board => {
        const course = (window as any).course
        const value = course.boards[board].value
        // The first board keeps the names a one-board slate has; the others are scoped b2, b3 and on.
        const index = Object.keys(course.boards).indexOf(board)
        const scope = index === 0 ? '' : 'b' + (index + 1) + ':'
        return value.lanes.map((lane: any) => {
          const nameId = scope + 'lane-' + lane.id, counterId = scope + 'caption-' + lane.id
          const words = document.querySelector(`[data-node-id="${CSS.escape(nameId)}"] text`)?.getBoundingClientRect()
          const counter = course.slate.nodes.one(counterId)
          return { lane: lane.id, words: words && { y: words.y, bottom: words.bottom }, counter: counter?.options?.text ? course.drawnBox(counterId) : null,
            mapped: course.box(nameId), drawn: course.drawnBox(nameId) }
        })
      }, id)
      for (const lane of lanes) {
        if (lane.counter && lane.words) expect(lane.words.bottom, id + ' ' + lane.lane).toBeLessThanOrEqual(lane.counter.y + 1)
        // worldToClient (box) and the browser's own measure of the drawn note agree within 2 pixels.
        expect(Math.abs(lane.mapped.x - lane.drawn.x), id + ' x').toBeLessThanOrEqual(2)
        expect(Math.abs(lane.mapped.y - lane.drawn.y), id + ' y').toBeLessThanOrEqual(2)
      }
    }
  })

  test('a link’s badge sits clear of the note’s words', async ({ page }) => {
    await open(page, 'theme=dark&only=predict')
    await page.evaluate(() => {
      const course = (window as any).course
      const o = course.slate.nodes.one('source-card').options
      course.slate.fitToWidth({ x: o.x - 40, y: o.y - 40, width: o.width + 80, height: o.height + 80 }, 16, 2.5)
    })
    await page.waitForTimeout(250)
    const boxes = await page.evaluate(() => {
      const group = document.querySelector('[data-node-id="source-card"]')!
      const badge = group.querySelector('.node-link-badge circle')!.getBoundingClientRect()
      const spans = [...group.querySelectorAll('text tspan')].map(span => span.getBoundingClientRect()).filter(r => r.width > 0)
      return { badge: { x: badge.x, y: badge.y, right: badge.right, bottom: badge.bottom }, spans: spans.map(r => ({ x: r.x, y: r.y, right: r.right, bottom: r.bottom })) }
    })
    await shot(page, '03-link-badge-clear-of-words')
    expect(boxes.spans.length).toBeGreaterThan(0)
    for (const span of boxes.spans) {
      const overlaps = span.x < boxes.badge.right && boxes.badge.x < span.right && span.y < boxes.badge.bottom && boxes.badge.y < span.bottom
      expect(overlaps).toBe(false)
    }
  })
})

test.describe('a learner answering on a view-only course slate', () => {
  test('the prediction’s answer stays hidden until the guess is in, then fades in and is said', async ({ page }) => {
    await open(page, 'theme=dark&mode=answer&only=predict')
    await page.evaluate(() => (window as any).course.frame('predict'))
    await page.waitForTimeout(300)
    expect(await page.getAttribute('[data-node-id="what-happened"]', 'opacity')).toBe('0')
    // Hidden, it is out of the tab order and unheard; revealed, it is a note like any other again (tabindex 0).
    expect(await page.getAttribute('[data-node-id="what-happened"]', 'tabindex')).toBe('-1')
    await shot(page, '04-predict-before-guess')
    await drag(page, 'card-guess', 'column-choice-c')
    await page.waitForTimeout(500)
    expect(await page.getAttribute('[data-node-id="what-happened"]', 'opacity')).toBeNull()
    expect(await page.getAttribute('[data-node-id="what-happened"]', 'tabindex')).toBe('0')
    expect(await page.getAttribute('[data-node-id="what-happened"]', 'aria-hidden')).toBeNull()
    const said = await page.evaluate(() => (window as any).course.log.said as string[])
    expect(said.some(line => line.startsWith('Revealed: Over 10 points'))).toBe(true)
    await shot(page, '05-predict-revealed')
  })

  test('the poll shows how everyone chose only once the vote is in', async ({ page }) => {
    await open(page, 'theme=dark&mode=answer&only=quick-poll')
    await page.evaluate(() => {
      const course = (window as any).course
      // A course passes the class's counts (aggregates only) with the board it draws.
      course.boards['quick-poll'].update({ ...course.boards['quick-poll'].value, tally: { counts: { 'option-a': 42, 'option-b': 23, 'option-c': 11, 'not-sure': 9 } } })
      course.frame('quick-poll')
    })
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => (window as any).course.slate.nodes.one('caption-option-a').options.text)).toBe('')
    await shot(page, '06-poll-before-vote')
    await drag(page, 'card-vote', 'column-option-a')
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => (window as any).course.slate.nodes.one('caption-option-a').options.text)).toBe('49% · 42')
    await shot(page, '07-poll-tally')
  })

  test('the reflection is written in on a view-only slate, and only it', async ({ page }) => {
    await open(page, 'theme=dark&mode=answer&only=reflect')
    await page.evaluate(() => (window as any).course.frame('reflect'))
    await page.waitForTimeout(300)
    await shot(page, '08-reflect-invitation')
    const card = await page.evaluate(() => (window as any).course.drawnBox('card-reflection'))
    await page.mouse.click(card.x + card.width / 2, card.y + card.height / 2)
    await page.waitForTimeout(200)
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.type('Image models I can test against my own photos.')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(300)
    const changes = await page.evaluate(() => (window as any).course.log.changes.map((item: any) => item.change))
    expect(changes).toContainEqual({ cardId: 'reflection', write: { cardId: 'reflection', text: 'Image models I can test against my own photos.' } })
    expect(await page.evaluate(() => (window as any).course.slate.nodes.one('card-reflection').options.text)).toBe('Image models I can test against my own photos.')
    // The lane's name is not editable for the learner.
    expect(await page.evaluate(() => (window as any).course.slate.editsWhileViewOnly((window as any).course.slate.nodes.one('lane-reflection-lane')))).toBe(false)
    await shot(page, '09-reflect-written')
  })

  test('a long reflection is read as prose and stays inside its card and its column', async ({ page }) => {
    await open(page, 'theme=dark&mode=answer&only=reflect')
    await page.evaluate(() => (window as any).course.frame('reflect'))
    await page.waitForTimeout(300)
    const card = await page.evaluate(() => (window as any).course.drawnBox('card-reflection'))
    await page.mouse.click(card.x + card.width / 2, card.y + card.height / 2)
    await page.waitForTimeout(200)
    await page.keyboard.press('ControlOrMeta+a')
    const words = ('The biggest change for my own work is that image models can be tested against my own photos before we trust them, ' +
      'so I would set up a small held-out set from our archive, check where the model fails, and write each failure down. ').repeat(3).slice(0, 500)
    await page.keyboard.insertText(words)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(500)
    const boxes = await page.evaluate(() => {
      const box = (selector: string) => { const r = document.querySelector(selector)!.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right } }
      const node = (window as any).course.slate.nodes.one('card-reflection')
      return { text: box('[data-node-id="card-reflection"] text'), card: box('[data-node-id="card-reflection"] path, [data-node-id="card-reflection"] rect'),
        column: box('[data-node-id="column-reflection-lane"]'), align: node.options.textXAlign, size: node.options.fontSize }
    })
    expect(boxes.align).toBe('left')
    expect(boxes.size).toBeGreaterThanOrEqual(13)
    expect(boxes.text.bottom).toBeLessThanOrEqual(boxes.card.bottom)
    expect(boxes.text.right).toBeLessThanOrEqual(boxes.card.right)
    expect(boxes.card.bottom).toBeLessThanOrEqual(boxes.column.bottom)
    // The card is as tall as the words need, give or take a line or two of room to keep writing.
    expect(boxes.card.bottom - boxes.text.bottom).toBeLessThan(140)
    await shot(page, '09b-reflect-long')
  })

  test('the sorting quiz: chips dragged into groups', async ({ page }) => {
    await open(page, 'theme=dark&mode=answer&only=graded-sort')
    await page.evaluate(() => (window as any).course.frame('graded-sort'))
    await page.waitForTimeout(300)
    await shot(page, '10-sort-before')
    await drag(page, 'card-item-1', 'column-group-a', 60)
    await drag(page, 'card-item-2', 'column-group-b', 60)
    await drag(page, 'card-item-4', 'column-group-b', 60)
    const lanes = await page.evaluate(() => (window as any).course.boards['graded-sort'].value.cards.map((card: any) => [card.id, card.laneId]))
    expect(lanes).toEqual(expect.arrayContaining([['item-1', 'group-a'], ['item-2', 'group-b'], ['item-4', 'group-b']]))
    await shot(page, '11-sort-placed')
  })
})

test.describe('the same boards on a light team slate and with no palette', () => {
  test('light palette and the host’s own look', async ({ page }) => {
    await open(page, 'theme=light')
    await shot(page, '12-overview-light')
    await page.evaluate(() => (window as any).course.frame('quick-poll'))
    await page.waitForTimeout(250)
    await shot(page, '13-poll-light')
    await open(page, 'theme=plain')
    await shot(page, '14-overview-plain')
  })
})
