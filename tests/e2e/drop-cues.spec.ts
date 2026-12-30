import { expect, test, type Page } from '@playwright/test'

/**
 * Drop cues and tap-to-place on every smart board (owner, 2026-12-05: "when I start dragging, or clicking, it would be
 * nice to know where I can drop"), and the axis's markers (a rounded card with a small caret). For each board kind: picking a card up (a tap, or the
 * start of a drag) lights every place its rules let it go and marks the places they refuse with their reason; a tap on a
 * lit place puts it there by the rules a drop meets. Then the same by touch and by keyboard, Escape and a second tap
 * putting it down, and a marker's finger-sized hit area. SHOT_DIR keeps the screenshots (default test-results/drop-cues).
 */
const shots = process.env.SHOT_DIR ?? 'test-results/drop-cues'

interface Kind {
  name: string
  url: string
  /** The card to pick up, and (when the rules refuse it somewhere) the place a refusal is expected on. */
  card: string
  refused?: { card?: string; target: string; reason: RegExp }
  /** The lit place a tap puts it on (a target name), or the first open one. */
  to?: string
  fit?: boolean
}

const kinds: Kind[] = [
  { name: 'columns', url: '/tests/fixtures/native-workshop.html', card: 'card-alpha', refused: { card: 'card-gamma', target: 'column-later', reason: /can't go in Later/ }, to: 'column-later' },
  { name: 'kanban (WIP limit)', url: '/tests/fixtures/native-workshop.html?wip', card: 'card-alpha', refused: { target: 'column-doing', reason: /.+/ }, to: 'column-done' },
  { name: 'sort quiz', url: '/tests/fixtures/course-boards.html?theme=dark&mode=answer&only=graded-sort', card: 'card-item-1', to: 'column-group-b' },
  { name: 'rank', url: '/tests/fixtures/learn-r2.html?board=rank', card: 'card-item-slow-search', to: 'column-ranked' },
  { name: 'spectrum', url: '/tests/fixtures/axis-boards.html?board=spectrum&theme=dark', card: 'card-me', to: 'band-line' },
  { name: 'estimate', url: '/tests/fixtures/axis-boards.html?board=estimate', card: 'card-guess', to: 'band-line' },
  { name: 'timeline', url: '/tests/fixtures/axis-boards.html?board=timeline', card: 'card-watson', to: 'band-line' },
  { name: 'tree (learn)', url: '/tests/fixtures/learn-r2.html?board=tree', card: 'card-node-physical', to: 'card-node-pretexting' },
  { name: 'tree (discovery)', url: '/tests/fixtures/native-boards.html?board=nest', card: 'card-templates', refused: { target: 'card-outcome', reason: /Solutions sit under an opportunity/ }, to: 'card-sharing' },
  { name: 'flow', url: '/tests/fixtures/learn-r2.html?board=pipeline', card: 'card-piece-chat-app', to: 'column-slot-collect', fit: true },
  { name: 'pipeline', url: '/tests/fixtures/native-boards.html?board=pipeline', card: 'card-northwind', refused: { target: 'column-won', reason: /one stage at a time/ }, to: 'column-qualified' },
  { name: 'budget', url: '/tests/fixtures/native-boards.html?board=budget', card: 'card-contractor', refused: { target: 'column-design', reason: /Design has/ }, to: 'column-marketing' },
  { name: 'grid sheet', url: '/tests/fixtures/native-boards.html?board=grid', card: 'card-tile-5', refused: { target: 'cell-page-1-1-2', reason: /needs 2 free columns/ }, to: 'column-tray' },
]

async function open(page: Page, kind: Kind) {
  await page.goto(kind.url)
  await page.waitForFunction(() => { const w = window as any; return [w.native, w.boards, w.course, w.r2, w.axis].some(api => api?.ready === true) })
  if (kind.fit) await page.evaluate(() => { const w = window as any; ([w.native, w.boards, w.course, w.r2, w.axis].find(api => api?.slate)).slate.fitToContent() })
  await page.waitForTimeout(500)
}
const box = (page: Page, id: string) => page.evaluate(id => {
  const r = document.querySelector(`[data-node-id="${id}"]`)?.getBoundingClientRect()
  return r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null
}, id)
const middle = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })
const cues = (page: Page) => page.evaluate(() => [...document.querySelectorAll('[data-cue]')].map(e => ({ name: e.getAttribute('data-cue-target')!, cue: e.getAttribute('data-cue')!, reason: e.getAttribute('data-cue-reason') })))
/** The card as its board holds it (any fixture: one board, two, or a course's several). */
const cardOf = (page: Page, noteId: string) => page.evaluate(noteId => {
  const w = window as any
  const id = noteId.replace(/^card-/, '')
  for (const api of [w.native, w.boards, w.course, w.r2, w.axis]) {
    if (!api) continue
    const attached = [api.board, api.second, ...Object.values(api.boards && typeof api.boards === 'object' && !api.board ? api.boards : {})]
    for (const board of attached) { const card = (board as any)?.value?.cards?.find((item: any) => item.id === id); if (card) return JSON.stringify(card) }
  }
  return null
}, noteId)
/** A point on a target that no card covers (a card target: its own middle), in screen pixels. */
const freePoint = (page: Page, name: string) => page.evaluate(name => {
  const target = document.querySelector(`[data-cue-target="${CSS.escape(name)}"]`)
  if (!target) return null
  const r = target.getBoundingClientRect()
  if (name.startsWith('card-')) return { x: r.x + r.width / 2, y: r.y + r.height / 2 }
  for (let fy = 0.92; fy > 0.08; fy -= 0.07) for (let fx = 0.5, i = 0; i < 9; i++, fx = 0.5 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.1) {
    const x = r.x + r.width * fx, y = r.y + r.height * fy
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue
    const hit = document.elementFromPoint(x, y)?.closest('[data-node-id]')?.getAttribute('data-node-id')
    if (!hit || /(^|:)(column|caption)-/.test(hit)) return { x, y }
  }
  return null
}, name)

for (const kind of kinds) {
  test.describe(kind.name, () => {
    test('a tap picks the card up: every place its rules let it go is lit, the places they refuse say why; a tap on a lit place puts it there', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await open(page, kind)
      expect(await cues(page)).toEqual([])
      if (kind.refused) {
        const other = await box(page, kind.refused.card ?? kind.card)
        await page.mouse.click(middle(other!).x, middle(other!).y)
        await expect.poll(async () => (await cues(page)).find(cue => cue.name === kind.refused!.target)?.cue).toBe('refused')
        const refused = (await cues(page)).find(cue => cue.name === kind.refused!.target)!
        expect(refused.reason).toMatch(kind.refused.reason)
        // Pointed at, it says why on the board.
        const spot = await page.evaluate(name => { const r = document.querySelector(`[data-cue-target="${CSS.escape(name)}"]`)!.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } }, kind.refused.target)
        await page.mouse.move(spot.x, spot.y)
        await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('[data-cue-said]')].map(e => e.textContent).join(' '))).toMatch(kind.refused.reason)
        await page.screenshot({ path: `${shots}/${kind.name.replace(/\W+/g, '-')}-refused.png` })
        // Put down again (a second tap on it) before the card this test moves.
        await page.mouse.click(middle(other!).x, middle(other!).y)
        await page.waitForTimeout(150)
      }
      const card = await box(page, kind.card)
      const before = await cardOf(page, kind.card)
      await page.mouse.click(middle(card!).x, middle(card!).y)
      await expect.poll(async () => (await cues(page)).filter(cue => cue.cue === 'open').length).toBeGreaterThan(0)
      const lit = await cues(page)
      const to = kind.to ?? lit.find(cue => cue.cue === 'open')!.name
      expect(lit.find(cue => cue.name === to)?.cue).toBe('open')
      await page.screenshot({ path: `${shots}/${kind.name.replace(/\W+/g, '-')}-picked.png` })
      const point = await freePoint(page, to)
      expect(point).not.toBeNull()
      await page.mouse.move(point!.x, point!.y)
      await expect.poll(async () => (await cues(page)).find(cue => cue.name === to)?.cue).toBe('over')
      await page.mouse.click(point!.x, point!.y)
      await expect.poll(() => cardOf(page, kind.card)).not.toBe(before)
      await expect.poll(async () => (await cues(page)).length).toBe(0)
    })

    test('the start of a drag lights the same places', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await open(page, kind)
      const card = middle((await box(page, kind.card))!)
      await page.mouse.move(card.x, card.y)
      await page.mouse.down()
      await page.mouse.move(card.x + 14, card.y + 10, { steps: 4 })
      await page.mouse.move(card.x + 30, card.y + 18, { steps: 4 })
      await expect.poll(async () => (await cues(page)).filter(cue => cue.cue === 'open' || cue.cue === 'over').length).toBeGreaterThan(0)
      await page.keyboard.press('Escape')
      await page.mouse.up()
    })
  })
}

test.describe('tap-to-place by touch, by keyboard, and putting a card down', () => {
  test('by touch: a tap picks a card up and a tap on a lit lane puts it there; on an axis, on the line where it was tapped', async ({ browser }) => {
    const context = await browser.newContext({ hasTouch: true, viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    await open(page, kinds[0])
    const alpha = middle((await box(page, 'card-alpha'))!)
    await page.touchscreen.tap(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).map(cue => cue.name + ':' + cue.cue)).toEqual(['column-later:open'])
    const spot = (await freePoint(page, 'column-later'))!
    await page.touchscreen.tap(spot.x, spot.y)
    await expect.poll(() => cardOf(page, 'card-alpha')).toContain('"laneId":"later"')
    await open(page, { name: 'spectrum', url: '/tests/fixtures/axis-boards.html?board=spectrum&theme=dark', card: 'card-me' })
    const me = middle((await box(page, 'card-me'))!)
    await page.touchscreen.tap(me.x, me.y)
    await expect.poll(async () => (await cues(page)).map(cue => cue.name)).toEqual(['band-line'])
    const at = await page.evaluate(() => (window as any).axis.linePoint(35))
    await page.touchscreen.tap(at.x, at.y - 20)
    await expect.poll(() => page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(35)
    await context.close()
  })

  test('a card picked by a tap stays picked while a button over the board is pressed: it is not put down under it', async ({ browser }) => {
    const context = await browser.newContext({ hasTouch: true, viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    await open(page, kinds[0])
    const alpha = middle((await box(page, 'card-alpha'))!)
    await page.touchscreen.tap(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).map(cue => cue.name + ':' + cue.cue)).toEqual(['column-later:open'])
    const spot = (await freePoint(page, 'column-later'))!
    await page.evaluate(({ x, y }) => {
      const button = document.createElement('button')
      button.style.cssText = `position:fixed;z-index:50;left:${x - 15}px;top:${y - 15}px;width:30px;height:30px`
      button.id = 'zoom'
      ;(window as any).native.slate.element.append(button)
    }, spot)
    await page.touchscreen.tap(spot.x, spot.y)
    await page.waitForTimeout(700)
    expect(await cardOf(page, 'card-alpha')).toContain('"laneId":"now"')
    expect((await cues(page)).map(cue => cue.name + ':' + cue.cue)).toEqual(['column-later:open'])
    await page.evaluate(() => document.getElementById('zoom')!.remove())
    await page.touchscreen.tap(spot.x, spot.y)
    await expect.poll(() => cardOf(page, 'card-alpha')).toContain('"laneId":"later"')
    await context.close()
  })

  test('by keyboard: the focused card shows where it may go; the arrows choose a lit place and Enter moves it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await open(page, kinds[1])
    for (let i = 0; i < 16; i++) {
      await page.keyboard.press('Tab')
      if (await page.evaluate(() => document.activeElement?.getAttribute('data-node-id')) === 'card-alpha') break
    }
    await expect.poll(async () => (await cues(page)).map(cue => cue.name + ':' + cue.cue)).toEqual(['column-doing:refused', 'column-done:open'])
    await page.keyboard.press('Enter')
    await page.keyboard.press('ArrowRight')
    await expect.poll(async () => (await cues(page)).find(cue => cue.name === 'column-done')?.cue).toBe('over')
    await page.keyboard.press('Enter')
    await expect.poll(() => cardOf(page, 'card-alpha')).toContain('"laneId":"done"')
    // an axis chip: focused, the line is lit; Enter puts it on the line
    await open(page, { name: 'spectrum', url: '/tests/fixtures/axis-boards.html?board=spectrum&theme=dark', card: 'card-me' })
    for (let i = 0; i < 16; i++) {
      await page.keyboard.press('Tab')
      if (await page.evaluate(() => document.activeElement?.getAttribute('data-node-id')) === 'card-me') break
    }
    await expect.poll(async () => (await cues(page)).map(cue => cue.name)).toEqual(['band-line'])
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await expect.poll(() => page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(50)
  })

  test('a second tap on the card, Escape, or a tap off the board puts it down: nothing moves', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await open(page, kinds[0])
    const alpha = middle((await box(page, 'card-alpha'))!)
    const before = await cardOf(page, 'card-alpha')
    await page.mouse.click(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).length).toBe(1)
    // (apart: two quick clicks are a double-click, which opens the card's name for editing)
    await page.waitForTimeout(600)
    await page.mouse.click(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).length).toBe(0)
    await page.waitForTimeout(600)
    await page.mouse.click(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).length).toBe(1)
    await page.keyboard.press('Escape')
    await expect.poll(async () => (await cues(page)).length).toBe(0)
    await page.waitForTimeout(600)
    await page.mouse.click(alpha.x, alpha.y)
    await expect.poll(async () => (await cues(page)).length).toBe(1)
    await page.mouse.click(150, 640)
    await expect.poll(async () => (await cues(page)).length).toBe(0)
    expect(await cardOf(page, 'card-alpha')).toBe(before)
  })
})

test.describe('the axis marker', () => {
  test('a placed value is a card with a caret on the line, held anywhere in its box (beside the caret too); the ghost shows where it lands', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await open(page, { name: 'ai course', url: '/tests/fixtures/axis-boards.html?board=ai-course&theme=opening&lesson', card: 'card-me' })
    const me = middle((await box(page, 'card-me'))!)
    const to = await page.evaluate(() => (window as any).axis.pointFor(60))
    // picked by a tap, still in its tray (ringed): a mouse over the line shows a dashed ghost marker on 60, saying 60
    await page.mouse.click(me.x, me.y)
    await expect.poll(() => page.evaluate(() => document.querySelectorAll('[data-cue-picked]').length)).toBe(1)
    await page.mouse.move(to.x, to.y, { steps: 5 })
    await expect.poll(() => page.evaluate(() => document.querySelector('[data-cue-ghost-text]')?.textContent)).toBe('60')
    // Escape puts it down where it is (still in the tray)
    await page.keyboard.press('Escape')
    await expect.poll(async () => (await cues(page)).length).toBe(0)
    expect(JSON.parse((await cardOf(page, 'card-me'))!).laneId).toBe('tray')
    await page.mouse.move(me.x, me.y)
    await page.mouse.down()
    await page.mouse.move(to.x, to.y, { steps: 10 })
    // while held: a dashed ghost marker on 60; the marker in hand reads 60 itself, so the ghost does not repeat it beside it
    await expect.poll(() => page.evaluate(() => document.querySelector('[data-cue-ghost]')?.getAttribute('d') ?? '')).toMatch(/L [\d.]+ [\d.]+ L/)
    await expect.poll(() => page.evaluate(() => document.querySelector('[data-node-id="card-me"]')?.textContent ?? '')).toMatch(/60/)
    expect(await page.evaluate(() => document.querySelectorAll('[data-cue-ghost-text]').length)).toBe(0)
    await page.mouse.up()
    await expect.poll(() => page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(60)
    await page.mouse.click(10, 10)
    await page.waitForTimeout(300)
    const marker = (await box(page, 'card-me'))!
    expect(marker.width).toBeGreaterThanOrEqual(44)
    expect(marker.height).toBeGreaterThanOrEqual(44)
    // its caret's point on 60 on the line
    const line = await page.evaluate(() => (window as any).axis.linePoint(60))
    expect(Math.abs(marker.x + marker.width / 2 - line.x)).toBeLessThan(2)
    expect(Math.abs(marker.y + marker.height - line.y)).toBeLessThan(4)
    expect(await page.evaluate(() => document.querySelector('[data-node-id="card-me"] path')?.getAttribute('d') ?? '')).toMatch(/L [\d.]+ [\d.]+ L/)
    await page.screenshot({ path: `${shots}/ai-course-marker.png` })
    // a press in the box's bottom corner, beside the caret, still picks it up
    await page.mouse.click(marker.x + 4, marker.y + marker.height - 4)
    await expect.poll(async () => (await cues(page)).map(cue => cue.name)).toEqual(['band-line', 'column-tray'])
    // picked, the ring follows the card and caret (its own outline), and no dashed box frames its empty corners
    expect(await page.evaluate(() => document.querySelector('[data-cue-picked]')?.getAttribute('d') ?? '')).toMatch(/L [\d.]+ [\d.]+ L/)
    expect(await page.evaluate(() => [...document.querySelectorAll('.svg_select_shape')].filter(e => e.getAttribute('visibility') !== 'hidden').length)).toBe(0)
    // Escape puts it down where it is: on 60, not back in its tray
    await page.keyboard.press('Escape')
    await expect.poll(async () => (await cues(page)).length).toBe(0)
    expect(await page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(60)
  })
})

// Owner, TEST 2026-12-05 (the AI course's spectrum stop): the marker waiting in its tray was a card that turned into a
// triangle once dragged (2026-12-16: markers are now a rounded card with a small caret) ("it should be one right away"), and the drag kept the card's grab offset, so the dashed ghost
// on the line showed beside the marker in hand as a slanted sliver, not under it.
test.describe('the axis marker in its tray', () => {
  for (const [w, h, narrow] of [[1440, 900, false], [390, 844, true]] as const) {
    test(`${w}: a marker from first paint, the same marker held, the ghost right under it at the snap`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h })
      await open(page, { name: 'ai course', url: `/tests/fixtures/axis-boards.html?board=ai-course&theme=opening&lesson${narrow ? '&narrow' : ''}`, card: 'card-me' })
      const shape = () => page.evaluate(() => {
        const node = document.querySelector('[data-node-id="card-me"]')!
        const r = node.getBoundingClientRect()
        return { x: r.x, y: r.y, width: r.width, height: r.height, d: node.querySelector('path')?.getAttribute('d') ?? '', text: node.textContent ?? '' }
      })
      // waiting in the tray: the marker, "Me" in it, a finger's box
      const waiting = await shape()
      expect(JSON.parse((await cardOf(page, 'card-me'))!).laneId).toBe('tray')
      expect(waiting.d).toMatch(/L [\d.]+ [\d.]+ L/)
      expect(waiting.text).toMatch(/Me/)
      const world = await page.evaluate(() => { const n = (window as any).axis.slate.nodes.allNodes.find((n: any) => String(n.options.id).endsWith('card-me')); return Math.min(n.options.width, n.options.height) })
      expect(world).toBeGreaterThanOrEqual(44)
      await page.screenshot({ path: `${shots}/ai-course-tray-marker-${w}.png` })
      // held by its middle and carried over 50: the same outline in hand, and the ghost's tip on 50 under the held tip
      const to = await page.evaluate(() => (window as any).axis.pointFor(50))
      await page.mouse.move(waiting.x + waiting.width / 2, waiting.y + waiting.height / 2)
      await page.mouse.down()
      await page.mouse.move(to.x, to.y, { steps: 12 })
      await expect.poll(() => page.evaluate(() => document.querySelector('[data-cue-ghost]')?.getAttribute('d') ?? '')).toMatch(/L [\d.]+ [\d.]+ L/)
      // (the last move may still be on its way: the marker rests in the hand, and the ghost under it, before they are measured)
      const places = () => page.evaluate(() => ['[data-node-id="card-me"]', '[data-cue-ghost]'].map((one) => document.querySelector(one)!.getBoundingClientRect().x).join())
      for (let was = ''; was !== (was = await places());) await page.waitForTimeout(100)
      const held = await shape()
      expect(held.d).toBe(waiting.d)
      expect([held.width, held.height].map(Math.round)).toEqual([waiting.width, waiting.height].map(Math.round))
      const ghost = await page.evaluate(() => { const r = document.querySelector('[data-cue-ghost]')!.getBoundingClientRect(); return { x: r.x, width: r.width } })
      // the ghost is the marker's own outline (as wide, give or take the note's edge), centred under the one in hand (within the snap's step)
      expect(Math.abs(ghost.width - held.width)).toBeLessThan(6)
      const step = await page.evaluate(() => { const a = (window as any).axis.pointFor(50).x, b = (window as any).axis.pointFor(51).x; return Math.abs(b - a) })
      expect(Math.abs((ghost.x + ghost.width / 2) - (held.x + held.width / 2))).toBeLessThanOrEqual(step + 2)
      await page.screenshot({ path: `${shots}/ai-course-tray-marker-held-${w}.png` })
      await page.mouse.up()
      await expect.poll(() => page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(50)
    })
  }
})
