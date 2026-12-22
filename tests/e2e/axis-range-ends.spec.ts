import { expect, test, type Page } from '@playwright/test'

/**
 * Both ends of a range estimate drag on their own, as a course draws the board (lesson) and as a team slate does:
 * the low end and the high end with a mouse and with a finger, pulled by the chip's ends or by the bar's ends on the
 * line itself. TEST walk r2 (g): on a course the bar's ends on the line did nothing (only the chip's ends had grips).
 */
const shots = process.env.SHOT_DIR ?? 'test-results/axis-range-ends'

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
const range = (page: Page) => page.evaluate(() => (window as any).axis.board.value.cards[0].range as [number, number])
const point = (page: Page, v: number) => page.evaluate(v => (window as any).axis.pointFor(v), v)
const grip = (page: Page, name: string) => page.evaluate(n => (window as any).axis.gripPoint(n), name)
async function place(page: Page) {
  const chip = await page.evaluate(() => (window as any).axis.box('card-guess'))
  await drag(page, mid(chip), await point(page, 20))
  expect(await range(page)).toBeTruthy()
}
const slug = (name: string) => name.replace(/\W+/g, '-')

for (const [name, query] of [['a course (lesson)', 'board=range&theme=dark&lesson'], ['a team slate', 'board=range']] as const) {
  test(`on ${name} both ends of a range drag with a mouse`, async ({ page }) => {
    await open(page, query)
    await place(page)
    const [lo0, hi0] = await range(page)
    await page.screenshot({ path: `${shots}/${slug(name)}-placed.png` })
    const hi = (await grip(page, 'handle-hi-guess'))!
    await drag(page, hi, { x: (await point(page, hi0 + 10)).x, y: hi.y })
    expect(await range(page)).toEqual([lo0, hi0 + 10])
    const lo = (await grip(page, 'handle-lo-guess'))!
    await drag(page, lo, { x: (await point(page, lo0 - 5)).x, y: lo.y })
    expect(await range(page)).toEqual([lo0 - 5, hi0 + 10])
    await page.screenshot({ path: `${shots}/${slug(name)}-both-ends.png` })
  })
}

const line = (page: Page, v: number) => page.evaluate(v => (window as any).axis.linePoint(v), v)

for (const [name, query] of [['a course (lesson)', 'board=range&theme=dark&lesson'], ['a team slate', 'board=range']] as const) {
  test(`on ${name} the bar's ends on the line drag as the range's ends`, async ({ page }) => {
    await open(page, query)
    await place(page)
    const [lo0, hi0] = await range(page)
    const hi = await line(page, hi0)
    await drag(page, hi, { x: (await line(page, hi0 + 10)).x, y: hi.y })
    expect(await range(page)).toEqual([lo0, hi0 + 10])
    const lo = await line(page, lo0)
    await drag(page, lo, { x: (await line(page, lo0 - 5)).x, y: lo.y })
    expect(await range(page)).toEqual([lo0 - 5, hi0 + 10])
    await page.screenshot({ path: `${shots}/${slug(name)}-line-ends.png` })
  })
}

test('on a course the bar\'s ends on the line drag with a finger', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium device input for real touch events')
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await open(page, 'board=range&theme=dark&lesson')
  await place(page)
  const [lo0, hi0] = await range(page)
  const cdp = await context.newCDPSession(page)
  const swipe = async (from: { x: number; y: number }, toX: number) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from.x, y: from.y }] })
    for (let i = 1; i <= 12; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + (toX - from.x) * i / 12, y: from.y }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await page.waitForTimeout(300)
  }
  await swipe(await line(page, hi0), (await line(page, hi0 + 10)).x)
  expect(await range(page)).toEqual([lo0, hi0 + 10])
  await swipe(await line(page, lo0), (await line(page, lo0 - 5)).x)
  expect(await range(page)).toEqual([lo0 - 5, hi0 + 10])
  await context.close()
})

test('on a course each end of a range moves by keyboard once it is chosen (Tab, Space, Left and Right)', async ({ page }) => {
  await open(page, 'board=range&theme=dark&lesson')
  await place(page)
  const [lo0, hi0] = await range(page)
  for (const [end, key, want] of [['hi', 'ArrowRight', [lo0, hi0 + 0.5]], ['lo', 'ArrowLeft', [lo0 - 0.5, hi0 + 0.5]]] as const) {
    await page.evaluate(n => (document.querySelector(`[data-node-id="${CSS.escape(n)}"]`) as HTMLElement).focus(), 'handle-' + end + '-guess')
    await page.keyboard.press(' ')
    await page.keyboard.press(key)
    await page.waitForTimeout(200)
    expect(await range(page)).toEqual(want)
  }
})

test('on a course both ends of a range drag with a finger', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium device input for real touch events')
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await open(page, 'board=range&theme=dark&lesson')
  await place(page)
  const [lo0, hi0] = await range(page)
  const cdp = await context.newCDPSession(page)
  const swipe = async (from: { x: number; y: number }, toX: number) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from.x, y: from.y }] })
    for (let i = 1; i <= 12; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + (toX - from.x) * i / 12, y: from.y }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await page.waitForTimeout(300)
  }
  await swipe((await grip(page, 'handle-hi-guess'))!, (await point(page, hi0 + 10)).x)
  expect(await range(page)).toEqual([lo0, hi0 + 10])
  await swipe((await grip(page, 'handle-lo-guess'))!, (await point(page, lo0 - 5)).x)
  expect(await range(page)).toEqual([lo0 - 5, hi0 + 10])
  await context.close()
})
