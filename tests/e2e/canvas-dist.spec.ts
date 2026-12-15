import { test, expect, type Page } from '@playwright/test'

/**
 * The built slateboxjs/canvas (dist/canvas.mjs, as the site serves it): a selected note's handles are a chunk of their
 * own (core/resizeRotateLazy.ts) and are drawn as the main entry draws them, and the room's half of Collab
 * (core/collabRoom.ts) is never fetched by a slate that joins no room (tests/unit/canvas-first-load.test.ts holds the
 * first load's size). ?src= draws the same slate with another entry, to compare.
 */
const fetched = (page: Page) => page.evaluate(() => performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname))
const selectFirst = async (page: Page, src: string) => {
  await page.goto('/tests/fixtures/canvas-dist.html?src=' + src)
  await expect(page.locator('body')).toHaveAttribute('data-drawn', 'true', { timeout: 30000 })
  await page.evaluate(() => { const slate = (window as any).slate; slate.selectNode(slate.nodes.allNodes[0]) })
  await expect(page.locator('#slate .svg_select_handle_rot_knob')).toHaveCount(1, { timeout: 10000 })
  return page.evaluate(() => [...document.querySelectorAll('#slate [class*=svg_select]')].map(el => el.getAttribute('class')).sort())
}

test('a note selected on the built canvas gets the handles the main entry draws; a slate that joins no room never fetches the room', async ({ page }) => {
  const main = await selectFirst(page, '/src/index.ts')
  const built = await selectFirst(page, '/dist/canvas.mjs')
  expect(built).toEqual(main)
  const loaded = await fetched(page)
  expect(loaded.some(path => /\/dist\/canvas-canvas-[^/]+\.mjs$/.test(path)), 'the built canvas loaded').toBe(true)
  expect(loaded.some(path => /\/dist\/canvas-ResizeRotate-[^/]+\.mjs$/.test(path)), 'the handles came as their own chunk').toBe(true)
  expect(loaded.filter(path => /canvas-collabRoom-/.test(path)), 'no room, no room code').toEqual([])
})
