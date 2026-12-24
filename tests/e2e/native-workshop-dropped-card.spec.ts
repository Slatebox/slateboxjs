import { expect, test, type Page } from '@playwright/test'

/**
 * A card let go is seen where it lands (2026-12-24). A board draws its columns at the very back, whatever their place in
 * the slate's list, and a dragged note goes back under the next note of that list. For the last card of a column that is
 * the next column, so the card went behind every column: saved right, and unseen for the person who dropped it.
 */

async function open(page: Page, query: string) {
  await page.goto('/tests/fixtures/native-workshop.html' + query)
  await page.waitForFunction(() => (window as any).native?.ready === true)
  await page.waitForTimeout(150)
}

const middle = (page: Page, id: string) => page.evaluate(key => {
  const b = (window as any).native.box(key)
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 }
}, id)

/** The board's columns drawn over one of its cards, as "column over card": none, ever. */
const covering = (page: Page) => page.evaluate(() => {
  const all: any[] = (window as any).native.slate.getAllNodes()
  const named = (part: RegExp) => all.filter(n => part.test(n.id))
  return named(/^column-(?!q-)/).flatMap(column => named(/^card-/)
    .filter(card => card.svgGroup.node.compareDocumentPosition(column.svgGroup.node) & 4).map(card => `${column.id} over ${card.id}`))
})

/** The color on the screen just inside a note's top left corner, and the note's own fill. */
async function painted(page: Page, id: string) {
  const at = await page.evaluate(key => { const b = (window as any).native.box(key); return { x: Math.round(b.x + 9), y: Math.round(b.y + 9) } }, id)
  const png = (await page.screenshot({ clip: { ...at, width: 1, height: 1 } })).toString('base64')
  return page.evaluate(async ({ png, id }) => {
    const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!
    const hex = () => '#' + [...pen.getImageData(0, 0, 1, 1).data.slice(0, 3)].map(v => v.toString(16).padStart(2, '0')).join('')
    pen.drawImage(await createImageBitmap(await (await fetch('data:image/png;base64,' + png)).blob()), 0, 0)
    const screen = hex()
    pen.fillStyle = (window as any).native.slate.nodes.one(id).options.backgroundColor
    pen.fillRect(0, 0, 1, 1)
    return { screen, own: hex() }
  }, { png, id })
}

const list = (page: Page) => page.evaluate(() => (window as any).native.slate.getAllNodes().map((n: any) => n.id) as string[])
const laneOf = (page: Page, id: string) => page.evaluate(key => (window as any).native.board.value.cards.find((c: any) => c.id === key).laneId as string, id)

async function carry(page: Page, id: string, to: { x: number; y: number }) {
  const from = await middle(page, id)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 14 })
  await page.waitForTimeout(250) // the board has made room for it by now, so nothing is drawn again after the drop
}

async function seen(page: Page, id: string) {
  await page.waitForTimeout(700)
  expect(await covering(page)).toEqual([])
  const { screen, own } = await painted(page, id)
  expect(screen).toBe(own)
}

test('the last card of a column is seen in the column it is dropped in, and the saved order stays', async ({ page }) => {
  await open(page, '?tall&empty&fit')
  const before = await list(page)
  await seen(page, 'card-gamma')
  await carry(page, 'card-gamma', await middle(page, 'column-doing'))
  await page.mouse.up()
  await expect.poll(() => laneOf(page, 'gamma')).toBe('doing')
  await seen(page, 'card-gamma')
  expect(await list(page)).toEqual(before)
  expect(await page.evaluate(() => (window as any).native.log.changes.length)).toBe(1)
  // and once more, from there
  await carry(page, 'card-gamma', await middle(page, 'column-review'))
  await page.mouse.up()
  await expect.poll(() => laneOf(page, 'gamma')).toBe('review')
  await seen(page, 'card-gamma')
})

test('so is one its rules send back, one let go in its own column, and one given up with Escape', async ({ page }) => {
  await open(page, '?empty&fit')
  await carry(page, 'card-gamma', await middle(page, 'column-later')) // Gamma may never leave Now
  await page.mouse.up()
  await seen(page, 'card-gamma')
  expect(await laneOf(page, 'gamma')).toBe('now')
  const home = await middle(page, 'card-gamma')
  await carry(page, 'card-gamma', { x: home.x + 12, y: home.y + 16 })
  await page.mouse.up()
  await seen(page, 'card-gamma')
  await carry(page, 'card-gamma', await middle(page, 'column-later'))
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await seen(page, 'card-gamma')
})

test('a finger on a phone drops it in sight too', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium device input for real touch')
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  const page = await context.newPage(), device = await context.newCDPSession(page)
  // (to a column as tall as before: one that grows for the card is drawn again, which put the order right by chance)
  await open(page, '?wip&empty&fit')
  const from = await middle(page, 'card-alpha'), to = await middle(page, 'column-done')
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: { x: number; y: number }[]) => device.send('Input.dispatchTouchEvent', { type, touchPoints })
  await touch('touchStart', [from])
  for (let i = 1; i <= 10; i++) await touch('touchMove', [{ x: from.x + (to.x - from.x) * i / 10, y: from.y + (to.y - from.y) * i / 10 }])
  await page.waitForTimeout(250)
  await touch('touchEnd', [])
  await expect.poll(() => laneOf(page, 'alpha')).toBe('done')
  await page.waitForTimeout(700)
  expect(await covering(page)).toEqual([])
  await context.close()
})

for (const kind of ['lanes', 'budget', 'interview', 'map', 'release', 'tall', 'night', 'wip']) {
  test(`no column covers a card after any card is moved a little: ${kind}`, async ({ page }) => {
    await open(page, `?${kind}&empty&fit`)
    expect(await covering(page)).toEqual([])
    for (const id of (await list(page)).filter(name => name.startsWith('card-'))) {
      const at = await middle(page, id)
      await carry(page, id, { x: at.x + 14, y: at.y + 10 })
      await page.mouse.up()
      await page.waitForTimeout(500)
      expect(await covering(page), 'after ' + id).toEqual([])
    }
  })
}

test('an ordinary note made before the board stays over its columns', async ({ page }) => {
  await open(page, '?tall&fit')
  const order = () => page.evaluate(() => [...(window as any).native.slate.getAllNodes()]
    .sort((a: any, b: any) => (a.svgGroup.node.compareDocumentPosition(b.svgGroup.node) & 4 ? -1 : 1)).map((n: any) => n.id) as string[])
  const under = (ids: string[]) => ids.slice(0, ids.indexOf('plain')).filter(id => id.startsWith('column-')).sort()
  const before = under(await order())
  expect(before.length).toBe(4)
  const at = await middle(page, 'plain')
  await carry(page, 'plain', { x: at.x + 20, y: at.y - 12 })
  await page.mouse.up()
  await page.waitForTimeout(700)
  expect(under(await order())).toEqual(before)
})
