// What a strong device shows, before and after a change: nothing may look worse for being quicker.
//   node tests/harness/solid-view/pictures.mjs take <folder>      a picture of each slate from three sides, and of each step of the talks
//   node tests/harness/solid-view/pictures.mjs compare <a> <b>    → for each, how many pixels differ, and by how much at most (0 to 255)
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEVICES } from './speed.mjs'
const { chromium } = createRequire(import.meta.url)('playwright'), [what, a, b] = process.argv.slice(2)
const strong = await chromium.launch({ channel: 'chromium', args: DEVICES.strong.args })
if (what === 'take') {
  const port = 5900 + Math.floor(Math.random() * 90), cacheDir = `${os.tmpdir()}/solid-pictures-${port}`
  process.env.PORT = String(port)
  const server = await createServer({ configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)), cacheDir, logLevel: 'error' })
  await server.listen()
  fs.mkdirSync(a, { recursive: true })
  for (const query of ['slate=system', 'slate=system&dark', 'slate=part', 'slate=mixed', 'slate=pictures', 'slate=gradient', 'slate=long-words', 'slate=real&n=20', 'slate=real&n=200', 'slate=many&n=500', 'slate=system&phone', 'slate=talk-system&present', 'slate=talk-roadmap&present', 'slate=talk-part&present']) {
    const phone = query.includes('phone'), page = await (await strong.newContext(phone ? DEVICES.phone4.page : DEVICES.strong.page)).newPage(), name = query.replace(/[^a-z0-9]+/g, '-'), save = async (more) => { await page.waitForTimeout(400); await page.screenshot({ path: path.join(a, `${name}-${more}.png`) }) }
    await page.goto(`http://localhost:${port}/tests/harness/solid-view/index.html?bare&wait&${query}`)
    await page.waitForFunction(() => window.harness?.ready, null, { timeout: 120000 })
    const rest = () => page.waitForFunction(() => { const { view } = window.harness; return document.querySelector('.sbv')?.dataset.state === 'still' && (view.stage ? !view.stage.moving : view.opened && !view.anim && !view.wantsPaint) && !view.request }, null, { timeout: 120000 })
    if (query.includes('present')) {
      const steps = await page.evaluate(async () => { window.harness.mount(); return window.harness.steps.length })
      for (let i = 0; i < steps; i++) {
        await page.evaluate(async (i) => {
          const { harness } = window, step = harness.steps[i], to = { frame: step.frame, ...(step.move ? { rise: 1, tilt: step.tilt ?? (step.move === 'layers' ? 58 : 44), turn: step.turn ?? 18, lens: step.lens ?? 0.6, spread: step.move === 'layers' ? 1 : 0, look: step.look } : { rise: 0, tilt: 0, turn: 0, lens: 0, spread: 0 }) }, cast = step.move ? { lit: step.lit, hidden: step.hidden, flat: step.flat } : {}
          await harness.view.prepare(to, cast); harness.view.cast(cast); await harness.view.shot(to, { ms: 0 })
        }, i)
        await save(i)
      }
    } else {
      await page.evaluate(() => { window.harness.mount() })
      for (const side of ['corner', 'top', 'front']) { if (side !== 'corner') await page.evaluate((side) => window.harness.view.view(side), side); await rest(); await save(side) }
      await page.evaluate(() => { const { view, slate } = window.harness; view.view('corner'); view.select(slate.nodes.slice(0, 2).map((n) => String(n.options.id))) }); await rest(); await save('chosen')
    }
    await page.context().close()
  }
  await server.close(); fs.rmSync(cacheDir, { recursive: true, force: true })
} else {
  const page = await strong.newPage(), url = (file) => `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`
  for (const file of fs.readdirSync(a).filter((f) => f.endsWith('.png'))) {
    if (!fs.existsSync(path.join(b, file))) { console.log(file, 'missing'); continue }
    const [differ, most, share] = await page.evaluate(async (urls) => {
      const [p, q] = await Promise.all(urls.map(async (u) => { const image = new Image(); image.src = u; await image.decode(); const c = document.createElement('canvas'); c.width = image.width; c.height = image.height; const pen = c.getContext('2d'); pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height).data }))
      let differ = 0, most = 0
      for (let i = 0; i < p.length; i += 4) { const d = Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])); if (d > 2) differ++; if (d > most) most = d }
      return [differ, most, differ / (p.length / 4)]
    }, [url(path.join(a, file)), url(path.join(b, file))])
    console.log(file.padEnd(44), String(differ).padStart(8), String(most).padStart(4), `${(share * 100).toFixed(3)}%`)
  }
}
await strong.close()
