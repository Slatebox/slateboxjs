import { expect, test } from '@playwright/test'

/**
 * TEST v2.10.11 after-checks on the AI course's opening spectrum, drawn as a course draws it: at 1440 the marker waiting
 * in its tray hung 11px below the line's lighter band; at 390 the spread's "class median" label sat on the 50, 60 and
 * 70 under the line. In the browser, at both widths: the band holds the waiting marker, and once placed the spread's
 * labels clear every tick word, each other and the board's edges. SHOT_DIR keeps the screenshots.
 */
const shots = process.env.SHOT_DIR ?? 'test-results/axis-spread-band'
type Box = { x: number; y: number; r: number; b: number; t?: string }
const meet = (a: Box, b: Box) => a.x < b.r && b.x < a.r && a.y < b.b && b.y < a.b

for (const [w, h, narrow] of [[1440, 900, false], [390, 844, true]] as const) {
  test(`${w}: the tray marker inside the band; the spread's labels clear the ticks`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(`/tests/fixtures/axis-boards.html?board=ai-course&theme=opening&lesson${narrow ? '&narrow' : ''}`)
    await page.waitForFunction(() => (window as any).axis?.ready === true)
    await page.waitForTimeout(500)
    const rect = (id: string) => page.evaluate(id => { const r = document.querySelector(`[data-node-id="${id}"]`)!.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom } }, id)
    const band = await rect('column-line'), me = await rect('card-me')
    await page.screenshot({ path: `${shots}/tray-${w}.png` })
    // the waiting marker, tip and all, inside the line's lighter band
    expect(me.y).toBeGreaterThanOrEqual(band.y)
    expect(me.b).toBeLessThanOrEqual(band.b + 0.5)
    // placed at 50, the class median at 60: the spread and its labels
    const to = await page.evaluate(() => (window as any).axis.pointFor(50))
    await page.mouse.move((me.x + me.r) / 2, (me.y + me.b) / 2)
    await page.mouse.down()
    await page.mouse.move(to.x, to.y, { steps: 12 })
    await page.mouse.up()
    await expect.poll(() => page.evaluate(() => (window as any).axis.board.value.cards[0].at)).toBe(50)
    await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('svg text')].some(t => t.textContent === 'class median'))).toBe(true)
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${shots}/spread-${w}.png` })
    const texts: Box[] = await page.evaluate(() => [...document.querySelectorAll('svg text')].map(t => { const r = t.getBoundingClientRect(); return { t: t.textContent ?? '', x: r.x, y: r.y, r: r.right, b: r.bottom } }))
    const ticks = texts.filter(t => /^\d+$/.test(t.t!)), labels = texts.filter(t => t.t === 'you' || t.t === 'class median')
    expect(ticks.length).toBeGreaterThanOrEqual(11)
    expect(labels.map(l => l.t).sort()).toEqual(['class median', 'you'])
    const board = await rect('column-line')
    for (const label of labels) {
      for (const tick of ticks) expect(meet(label, tick), `"${label.t}" covers "${tick.t}"`).toBe(false)
      expect(label.x).toBeGreaterThanOrEqual(board.x)
      expect(label.r).toBeLessThanOrEqual(board.r)
    }
    expect(meet(labels[0], labels[1])).toBe(false)
  })
}
