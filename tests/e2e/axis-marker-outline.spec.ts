import { expect, test, type Page } from '@playwright/test'

/**
 * An axis marker is a rounded card with a small caret on its foot (owner, 2026-12-16: "a rounded rect with a small caret
 * at the bottom instead of a triangle ... a universal change"), on a course's "how sure are you?" stop read to the unit
 * (tests/fixtures/axis-boards.html?board=confidence): dragged and let go over 37 it reads 37 and its caret's point is
 * drawn on 37; its whole box takes the pointer; the canvas draws the outline the kit's own notes give (what a still,
 * the app's board room and a course's phone view draw from; the kitless first paint, workshopToSlate, draws no axis
 * markers) and its SVG export keeps it. On a course at desktop
 * size, on a phone's layout and on a team slate.
 */
async function open(page: Page, query: string) {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/tests/fixtures/axis-boards.html?' + query)
  await page.waitForFunction(() => (window as any).axis?.ready === true)
  await page.waitForTimeout(400)
}
const mid = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })

for (const [name, query] of [['a course', 'board=confidence&lesson'], ['a phone', 'board=confidence&lesson&narrow'], ['a team slate', 'board=confidence']] as const) {
  test(`${name}: the marker is a card with a caret, dropped at 37 it reads 37 and points at 37`, async ({ page }) => {
    await open(page, query)
    const from = mid((await page.evaluate(() => (window as any).axis.box('card-me')))!)
    const to = await page.evaluate(() => (window as any).axis.pointFor(37))
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    await page.mouse.move(to.x, to.y, { steps: 16 })
    await page.mouse.up()
    await page.waitForTimeout(400)
    const seen = await page.evaluate(async (query) => {
      const { markerPath } = await import('/src/boards/axis.ts' as any)
      const api = (window as any).axis
      const board = api.board.value
      const node = api.slate.nodes.allNodes.find((item: any) => item.options.id === 'card-me')
      const o = node.options
      const group = node.svgGroup.node as SVGGElement
      const hit = group.querySelector(':scope > [data-sb-hit]')
      // the caret's point on screen: the middle of the box's foot
      const r = group.getBoundingClientRect()
      const line = api.linePoint(37)
      // the picture of the same board drawn without the canvas (the kit's notes: what a slate's card, a still, the
      // server's board room and a course's phone view draw from)
      const lesson = new URLSearchParams(query).has('lesson')
      const server = api.kit.notes(board, api.layout, api.board.origin, { ...api.style, ...(lesson && { lesson: true }) })
        .find((item: any) => item.options.id === 'card-me')?.options
      const exported = new DOMParser().parseFromString(api.slate.svg({}), 'image/svg+xml')
      const exportedNote = exported.querySelector('[data-node-id="card-me"]')
      return {
        at: board.cards.find((card: any) => card.id === 'me').at,
        vectorPath: o.vectorPath, width: o.width, height: o.height, expected: markerPath(o.width, o.height),
        hit: hit ? { w: Number(hit.getAttribute('width')), h: Number(hit.getAttribute('height')), events: hit.getAttribute('pointer-events') } : null,
        tipX: r.x + r.width / 2, lineX: line.x,
        server: server ? { vectorPath: server.vectorPath, width: server.width, height: server.height, x: server.xPos, y: server.yPos, textYAlign: server.textYAlign } : null,
        canvas: { x: o.xPos ?? o.x, y: o.yPos ?? o.y, textYAlign: o.textYAlign },
        exportedPaths: exportedNote ? Array.from(exportedNote.querySelectorAll('path')).map(p => p.getAttribute('d') ?? '') : [],
      }
    }, query)
    expect(seen.at).toBe(37)
    // a rounded card and a caret: four rounded corners, straight sides, a point at the middle of the foot
    expect(seen.vectorPath).toBe(seen.expected)
    expect((seen.vectorPath.match(/Q/g) ?? []).length).toBe(4)
    expect(seen.vectorPath).toContain(` L ${seen.width / 2} ${seen.height} `)
    expect(seen.canvas.textYAlign).toBe('middle')
    // its whole box takes the pointer, at least a finger's 44 each way
    expect(seen.hit).toEqual({ w: seen.width, h: seen.height, events: 'all' })
    expect(Math.min(seen.width, seen.height)).toBeGreaterThanOrEqual(44)
    // its point is drawn over 37 on the line
    expect(Math.abs(seen.tipX - seen.lineX)).toBeLessThan(1.5)
    // the server's picture is drawn from the same outline, box and words' place
    expect(seen.server).toEqual({ vectorPath: seen.vectorPath, width: seen.width, height: seen.height, x: seen.server!.x, y: seen.server!.y, textYAlign: 'middle' })
    expect(Math.abs(seen.server!.x - seen.canvas.x)).toBeLessThan(0.5)
    expect(Math.abs(seen.server!.y - seen.canvas.y)).toBeLessThan(0.5)
    // the export keeps the card and caret (no triangle): a path with the four rounded corners
    expect(seen.exportedPaths.some(d => (d.match(/Q|C|A/gi) ?? []).length >= 4)).toBe(true)
    await page.screenshot({ path: test.info().outputPath('marker-37.png') })
  })
}

test('a phone: a finger drags the marker by the edge of its box, beside its caret, and drops it at 37', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium device input for real touch events')
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })
  const page = await context.newPage()
  await page.goto('/tests/fixtures/axis-boards.html?board=confidence&lesson&narrow')
  await page.waitForFunction(() => (window as any).axis?.ready === true)
  await page.waitForTimeout(400)
  const box = (await page.evaluate(() => (window as any).axis.box('card-me')))!
  // beside the caret, at the box's foot: outside the card and caret, inside the box a finger holds (hitBox)
  const from = { x: box.x + box.width * 0.15, y: box.y + box.height - 2 }
  const target = await page.evaluate(() => (window as any).axis.pointFor(37))
  // the finger lands that far from the box's middle, so the box's middle ends over 37
  const to = { x: target.x + (from.x - (box.x + box.width / 2)), y: target.y + (from.y - (box.y + box.height / 2)) }
  const cdp = await context.newCDPSession(page)
  const touch = (type: string, p?: { x: number; y: number }) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p.x, y: p.y, id: 1 }] : [] } as any)
  await touch('touchStart', from)
  for (let i = 1; i <= 16; i++) await touch('touchMove', { x: from.x + (to.x - from.x) * i / 16, y: from.y + (to.y - from.y) * i / 16 })
  await touch('touchEnd')
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => (window as any).axis.board.value.cards.find((card: any) => card.id === 'me').at)).toBe(37)
  await context.close()
})
