// Pictures of notes that stand, from every side and in 2D, and what a STEP file holds of them: node tests/harness/solid-view/stand-pictures.mjs <folder>
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { DEVICES } from './speed.mjs'
const { chromium } = createRequire(import.meta.url)('playwright'), out = process.argv[2]
const port = 5900 + Math.floor(Math.random() * 90), cacheDir = `${os.tmpdir()}/solid-standing-${port}`
process.env.PORT = String(port)
const server = await createServer({ configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)), cacheDir, logLevel: 'error' })
await server.listen()
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chromium', args: DEVICES.strong.args })
for (const name of ['owner', 'cloudMap', 'arch', 'chosen', 'bracket']) {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
  page.on('pageerror', (e) => console.log(name, 'error', e.message.slice(0, 300)))
  page.on('console', (m) => { if (m.type() === 'error') console.log(name, m.text().slice(0, 300)) })
  await page.goto(`http://localhost:${port}/tests/harness/solid-view/index.html?bare&two&wait&slate=standing-${name}`)
  await page.waitForFunction(() => window.harness?.ready, null, { timeout: 120000 })
  await page.evaluate(() => { window.harness.mount() })
  const rest = async () => { await page.waitForFunction(() => { const { view } = window.harness; return document.querySelector('.sbv')?.dataset.state === 'still' && view.opened && !view.anim && !view.wantsPaint }, null, { timeout: 60000 }); await page.waitForTimeout(500) }
  for (const side of ['corner', 'top', 'front']) { if (side !== 'corner') await page.evaluate((s) => window.harness.view.view(s), side); await rest(); await page.screenshot({ path: `${out}/${name}-${side}.png` }) }
  if (name === 'owner') { await page.evaluate(() => { window.harness.view.view('corner'); window.harness.view.select(['db']) }); await rest(); await page.screenshot({ path: `${out}/${name}-chosen.png` }) }
  console.log(name, JSON.stringify(await page.evaluate(async () => (await window.harness.engine.build({ slate: window.harness.slate })).parts.map((p) => [p.id, p.body?.kind ?? '-', Math.round(p.thickness), p.mesh && p.mesh.indices.length / 3]))))
  if (name === 'owner' || name === 'bracket') console.log('FILES', name, JSON.stringify(await page.evaluate(async () => {
    const { engine, slate } = window.harness, out = {}
    for (const format of ['step', 'stl', '3mf', 'glb', 'dxf']) try {
      const file = await engine.write({ slate: { ...slate, options: { ...slate.options, space3d: slate.options.space3d ?? { v: 1, mmPerUnit: 1, unit: 'mm' } } }, format }), bytes = file.bytes ?? file.data ?? file.text, text = typeof bytes === 'string' ? bytes : new TextDecoder().decode(bytes)
      out[format] = { keys: Object.keys(file).join(), size: bytes.length, cylinders: (text.match(/CYLINDRICAL_SURFACE/g) ?? []).length, planes: (text.match(/=PLANE/g) ?? []).length, radii: [...text.matchAll(/CYLINDRICAL_SURFACE\('',#\d+,([\d.]+)/g)].map((m) => m[1]).join() }
    } catch (error) { out[format] = String(error?.message ?? error).slice(0, 200) }
    out.check = (await engine.check({ slate, for: 'print' }).catch((e) => String(e))).parts
    return out
  })))
  await page.evaluate(() => { document.getElementById('host').style.display = 'none'; document.getElementById('two').style.visibility = 'visible' }); await page.waitForTimeout(400)
  await page.screenshot({ path: `${out}/${name}-2d.png` })
}
await browser.close(); await server.close(); fs.rmSync(cacheDir, { recursive: true, force: true })
