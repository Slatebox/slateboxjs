import { expect, test, type Page } from '@playwright/test'

/**
 * Round 2 axis boards on a live slate (tests/fixtures/axis-boards.html), answered as a learner answers: the native
 * vary drag puts a chip on the year under it (snapped), a log estimate on the power of ten under it, a range's grip
 * moves only its own end; grading hands the truth over as the host's release and only then is it drawn; a paired
 * spectrum shows how far the learner moved and the class's spread; the path effects run, and with less motion asked
 * for they are one still glow. SHOT_DIR keeps the screenshots (default test-results/axis-boards).
 */
const shots = process.env.SHOT_DIR ?? 'test-results/axis-boards'
const shot = (page: Page, name: string) => page.screenshot({ path: `${shots}/${name}.png` })

async function open(page: Page, query: string) {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/tests/fixtures/axis-boards.html?' + query)
  await page.waitForFunction(() => (window as any).axis?.ready === true)
  await page.waitForTimeout(400)
}
const mid = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })
async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 16 })
  await page.mouse.up()
  await page.waitForTimeout(250)
}
const chip = (page: Page, id: string) => page.evaluate(id => (window as any).axis.box('card-' + id), id)
const at = (page: Page, id: string) => page.evaluate(id => (window as any).axis.board.value.cards.find((card: any) => card.id === id)?.at ?? null, id)
const truthDrawn = (page: Page) => page.evaluate(() => document.querySelectorAll('[data-board-layer="axis-truth"]').length)

test('a timeline chip lands on the year under it, snapped; the truth is drawn only once graded', async ({ page }) => {
  await open(page, 'board=timeline')
  for (const [id, year] of [['watson', 2011], ['alexnet', 2012], ['alphago', 2016]] as const) {
    await drag(page, mid((await chip(page, id))!), await page.evaluate(y => (window as any).axis.pointFor(y), year + 0.35))
    expect(await at(page, id)).toBe(year)
  }
  expect(await truthDrawn(page)).toBe(0)
  const result = await page.evaluate(() => (window as any).axis.grade())
  expect(result.points).toBe(3)
  await page.waitForTimeout(1200)
  expect(await truthDrawn(page)).toBe(6)
  await shot(page, 'timeline-reveal')
})

test('a log estimate lands on the value under it; the class spread shows once answered', async ({ page }) => {
  await open(page, 'board=estimate')
  expect(await page.evaluate(() => document.querySelectorAll('[data-board-layer="axis-bin"]').length)).toBe(0)
  await drag(page, mid((await chip(page, 'guess'))!), await page.evaluate(() => (window as any).axis.pointFor(2e11)))
  expect(await at(page, 'guess')).toBe(2e11)
  expect(await page.evaluate(() => document.querySelectorAll('[data-board-layer="axis-bin"]').length)).toBeGreaterThan(4)
})

test('a range grip moves only its own end', async ({ page }) => {
  await open(page, 'board=range')
  await drag(page, mid((await chip(page, 'guess'))!), await page.evaluate(() => (window as any).axis.pointFor(12)))
  const before = await page.evaluate(() => (window as any).axis.board.value.cards[0].range)
  const grip = await page.evaluate(() => (window as any).axis.gripPoint('handle-hi-guess'))
  const to = await page.evaluate(() => (window as any).axis.pointFor(30))
  await drag(page, grip, { x: to.x, y: grip.y })
  const after = await page.evaluate(() => (window as any).axis.board.value.cards[0].range)
  expect(after[0]).toBe(before[0])
  expect(after[1]).toBe(30)
})

test('a paired spectrum shows how far you moved', async ({ page }) => {
  await open(page, 'board=spectrum&theme=dark')
  await drag(page, mid((await chip(page, 'me'))!), await page.evaluate(() => (window as any).axis.pointFor(70)))
  expect(await at(page, 'me')).toBe(70)
  await expect(page.locator('[data-board-layer="axis-shift-label"]')).toHaveText('You moved +45')
})

test('path effects run, and are one still glow with less motion', async ({ browser }) => {
  const moving = await browser.newPage()
  await open(moving, 'board=effects')
  await moving.evaluate(() => (window as any).axis.play('travel'))
  await moving.waitForTimeout(300)
  expect(await moving.evaluate(() => document.querySelectorAll('[data-sb-effect="travel"]').length)).toBe(1)
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const still = await context.newPage()
  await open(still, 'board=effects')
  await still.evaluate(() => (window as any).axis.play('travel'))
  await still.waitForTimeout(200)
  expect(await still.evaluate(() => document.querySelectorAll('[data-sb-effect="travel"]').length)).toBe(0)
  expect(await still.evaluate(() => [...document.querySelectorAll('[data-sb-effect="glow"]')].map(e => e.closest('[data-node-id]')?.getAttribute('data-node-id')))).toEqual(['n4'])
  await context.close()
})

test('on a dark course era the line, its years and the truth read from the board’s palette, with no host properties set', async ({ page }) => {
  await open(page, 'board=timeline&theme=dark')
  for (const [id, year] of [['watson', 2011], ['alexnet', 2013]] as const) {
    await drag(page, mid((await chip(page, id))!), await page.evaluate(y => (window as any).axis.pointFor(y), year + 0.35))
  }
  await page.evaluate(() => (window as any).axis.grade())
  await page.waitForTimeout(1200)
  // Contrast against the navy column (#0f1c33 lifted 6% toward #f4ecd8), from what the browser actually paints.
  const ratios = await page.evaluate(() => {
    const rgb = (s: string) => (s.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number)
    const lum = ([r, g, b]: number[]) => [r, g, b].map(c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0)
    const column = [0x0f + (0xf4 - 0x0f) * 0.06, 0x1c + (0xec - 0x1c) * 0.06, 0x33 + (0xd8 - 0x33) * 0.06]
    const ratio = (c: number[]) => { const [a, b] = [lum(c), lum(column)].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05) }
    const paint = (role: string, prop: 'stroke' | 'fill') => [...document.querySelectorAll(`[data-board-layer="${role}"]`)].map(e => ratio(rgb(getComputedStyle(e)[prop])))
    return { line: paint('axis-line', 'stroke'), ticks: paint('axis-tick', 'fill'), truth: paint('axis-truth-label', 'fill') }
  })
  expect(Math.min(...ratios.line)).toBeGreaterThanOrEqual(3)
  expect(Math.min(...ratios.ticks)).toBeGreaterThanOrEqual(4.5)
  expect(ratios.truth.length).toBe(6)
  expect(Math.min(...ratios.truth)).toBeGreaterThanOrEqual(4.5)
  await shot(page, 'timeline-reveal-dark')
})
