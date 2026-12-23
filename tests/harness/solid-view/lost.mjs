// What the 3D view does when the graphics card goes away, or was never there (some seconds):
//   node tests/harness/solid-view/lost.mjs [slate] [device of speed.mjs]
// Lost once and given back: the same picture again (`apart`: how far any color of any pixel is off, of 255). Lost for good, or none: the page is told, and shows a picture instead.
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { DEVICES } from './speed.mjs'
const { chromium } = createRequire(import.meta.url)('playwright')

const [slate = 'real:200', device = 'strong'] = process.argv.slice(2), [name, n] = slate.split(':'), it = DEVICES[device], port = 5900 + Math.floor(Math.random() * 90), cacheDir = `${os.tmpdir()}/solid-lost-${port}`
process.env.PORT = String(port)
const server = await createServer({ configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)), cacheDir, logLevel: 'error' })
await server.listen()
const open = async (args, init) => {
  const browser = await chromium.launch({ channel: 'chromium', args }), page = await (await browser.newContext(it.page)).newPage(), errors = []
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)))
  if (init) await page.addInitScript(init)
  await page.goto(`http://localhost:${port}/tests/harness/solid-view/index.html?bare&wait&slate=${name}${n ? `&n=${n}` : ''}${it.phone ? '&phone' : ''}`)
  await page.waitForFunction(() => window.harness?.ready, null, { timeout: 60000 })
  const told = () => page.evaluate(() => window.harness.calls.filter(([what]) => what === 'problem').map(([, code]) => code))
  return { browser, page, errors, told }
}
try {
  const { browser, page, errors, told } = await open(it.args), cdp = await page.context().newCDPSession(page), picture = async () => (await page.screenshot()).toString('base64')
  /** The most any color of any pixel differs, of 255. */
  const apart = (a, b) => page.evaluate(async (all) => {
    const [p, q] = await Promise.all(all.map(async (data) => { const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob()), pen = new OffscreenCanvas(image.width, image.height).getContext('2d'); pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, image.width, image.height).data }))
    return p.reduce((most, value, i) => Math.max(most, Math.abs(value - q[i])), 0)
  }, [a, b])
  await page.evaluate(() => window.harness.mount())
  const still = () => page.waitForFunction(() => { const { view } = window.harness; return document.querySelector('.sbv')?.dataset.state === 'still' && view.opened && !view.anim && !view.wantsPaint && !view.request && !view.dead }, null, { timeout: 60000 })
  await still(); await page.waitForTimeout(400)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: it.cpu })
  const before = await picture()
  const back = await page.evaluate(async () => {
    const { scene } = window.harness.view, card = window.card = scene.renderer.getContext().getExtension('WEBGL_lose_context'), said = (what) => new Promise((done) => scene.canvas.addEventListener(what, () => setTimeout(done), { once: true })), frames = scene.frames
    const gone = said('webglcontextlost'); card.loseContext(); await gone
    await new Promise((done) => setTimeout(done, 300))
    const whileGone = scene.frames - frames, here = said('webglcontextrestored'), from = performance.now(); card.restoreContext(); await here
    while (scene.frames === frames) await new Promise((done) => requestAnimationFrame(done))
    return { whileGone, ms: Math.round(performance.now() - from) }
  })
  await still(); await page.waitForTimeout(400)
  console.log(JSON.stringify({ slate, device, lost: 'once', ...back, apart: await apart(before, await picture()), told: await told() }))
  await page.evaluate(async () => { window.card.loseContext(); await new Promise((done) => setTimeout(done, 300)) })
  console.log(JSON.stringify({ slate, device, lost: 'again', told: await told(), errors })); await browser.close()
  const none = await open(it.args, () => { const real = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (kind, ...more) { return /webgl/.test(kind) ? null : real.call(this, kind, ...more) } })
  const threw = await none.page.evaluate(async () => { try { window.harness.mount() } catch (e) { return String(e.message) } await new Promise((done) => setTimeout(done, 300)); return null })
  console.log(JSON.stringify({ slate, device, lost: 'never there', threw, told: await none.told(), errors: none.errors })); await none.browser.close()
} finally { await server.close(); fs.rmSync(cacheDir, { recursive: true, force: true }) }
