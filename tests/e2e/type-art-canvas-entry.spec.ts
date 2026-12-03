import { test, expect, type Page } from '@playwright/test'

/**
 * The canvas entry (slateboxjs/canvas) keeps its first load small: a slate without artwork never
 * fetches the artwork parser (ArtworkDraw.ts, the sanitizer) or the export modes, nor the note key
 * table. An artwork note fetches its drawing the first time it is drawn; an export in a mode fetches
 * the modes (exportSVGFile).
 */
const fetched = (page: Page) => page.evaluate(() => performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname))

test('artwork and the export modes load on first use in the canvas entry', async ({ page }) => {
  await page.goto('/tests/fixtures/canvas-entry.html?edit=1')
  await expect(page.locator('body')).toHaveAttribute('data-drawn', 'true', { timeout: 30000 })
  const first = await fetched(page)
  for (const part of ['/src/core/ArtworkDraw.ts', '/src/core/exportModes.ts', '/src/operations/artwork-sanitize.ts', '/src/operations/keys/node.ts']) {
    expect(first.filter(path => path.endsWith(part)), part + ' was in the first load').toEqual([])
  }
  const result = await page.evaluate(async () => {
    const slate = (window as any).slate
    const art = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10"><rect width="20" height="10" fill="#2a9d8f" data-sb-token-fill="bg"/></svg>'
    slate.nodes.add({ id: 'art1', x: 600, y: 60, width: 200, height: 200, svgContent: art, artwork: { fit: 'meet', align: 'xMidYMid', tokens: { bg: '#e11d48' }, viewBox: [0, 0, 20, 10], v: 1 } })
    const wait = (ms: number) => new Promise(r => setTimeout(r, ms))
    for (let i = 0; i < 50 && !slate.nodes.one('art1')?.nestedSvg; i++) await wait(100)
    const rect = slate.nodes.one('art1')?.nestedSvg?.node.querySelector('rect')
    const { exportSVGFile } = await import('/src/core/Export.ts')
    const report = await exportSVGFile(slate, { mode: 'designTools' })
    return { fill: rect?.getAttribute('fill'), aspect: slate.nodes.one('art1')?.nestedSvg?.node.querySelector('svg')?.getAttribute('preserveAspectRatio'), styleFree: !/<style|\sstyle=/.test(report.svg), warnings: report.warnings }
  })
  expect(result.fill).toBe('#e11d48')
  expect(result.aspect).toBe('xMidYMid meet')
  expect(result.styleFree).toBe(true)
  expect(result.warnings.join(' ')).not.toMatch(/not loaded yet/)
  const after = await fetched(page)
  expect(after.some(path => path.endsWith('/src/core/ArtworkDraw.ts'))).toBe(true)
  expect(after.some(path => path.endsWith('/src/core/exportModes.ts'))).toBe(true)
})
