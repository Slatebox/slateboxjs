// How 3D feels on a weak device, one row at a time (about a minute each):
//   node tests/harness/solid-view/speed.mjs <slate> <device> [json file]
//   slate: real:20, real:200, real:1000, many:500, or a talk: talk-system, talk-roadmap, talk-part
//   GRID=1: with the lines to work against (SolidViewOptions.grid), as the app has them.
//   device: see DEVICES. It starts the page itself (vite, a free port) and stops it.
// What it says is of two kinds: work (draws, triangles, pixels, uploads; the same on every run) and time (this machine's,
// slowed as the device says; compare only runs made beside each other).
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
const { chromium } = createRequire(import.meta.url)('playwright')

const SOFTWARE = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'], CHIP = [...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--enable-gpu', '--ignore-gpu-blocklist']
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, SMALL = { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }
export const DEVICES = {
  strong: { page: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, args: CHIP, cpu: 1 },
  laptop4: { page: SMALL, args: CHIP, cpu: 4 },
  'laptop4-nochip': { page: SMALL, args: SOFTWARE, cpu: 4 },
  phone4: { page: PHONE, args: CHIP, cpu: 4, phone: true },
  phone6: { page: PHONE, args: [...CHIP, '--js-flags=--max-old-space-size=256'], cpu: 6, phone: true },
  'phone6-nochip': { page: PHONE, args: [...SOFTWARE, '--js-flags=--max-old-space-size=256'], cpu: 6, phone: true },
}

/** In the page, before anything else: counts what is given to the graphics card, and what holds the page up. */
const count = () => {
  const G = WebGL2RenderingContext.prototype, w = { draws: 0, triangles: 0, pixels: 0, shadows: 0, uploads: 0, textures: 0, programs: 0 }
  window.work = w
  const wrap = (name, before) => { const real = G[name]; G[name] = function (...a) { before.call(this, ...a); return real.apply(this, a) } }
  wrap('drawElements', (mode, n) => { w.draws++; w.triangles += n / 3 })
  wrap('drawArrays', (mode, first, n) => { w.draws++; w.triangles += n / 3 })
  wrap('drawElementsInstanced', (mode, n, type, at, times) => { w.draws++; w.triangles += (n / 3) * times })
  // (asking the card where it draws would make it finish first: remembered here instead)
  let view = 0, off = null
  wrap('viewport', (x, y, wide, tall) => { view = wide * tall })
  wrap('bindFramebuffer', (target, to) => { off = to })
  wrap('clear', () => { if (!off) w.pixels += view; else w.shadows++ })
  const size = (a) => { const s = a[a.length - 1]; if (s?.byteLength) return s.byteLength; if (s?.width) return s.width * s.height * 4; return 0 }
  for (const name of ['texImage2D', 'texSubImage2D']) wrap(name, (...a) => { const b = size(a); if (b) { w.uploads += b; w.textures++ } })
  wrap('bufferData', (target, data) => { w.uploads += data?.byteLength ?? 0 })
  wrap('linkProgram', () => { w.programs++ })
  window.long = []
  new PerformanceObserver((list) => { for (const e of list.getEntries()) window.long.push([e.startTime, e.duration]) }).observe({ entryTypes: ['longtask'] })
}

/** In the page: does something for a while and says what it took. */
const kit = () => {
  const next = () => new Promise((r) => requestAnimationFrame(r)), q = (x, k) => (x.length ? +[...x].sort((a, b) => a - b)[Math.min(x.length - 1, Math.floor(x.length * k))].toFixed(1) : null)
  window.next = next
  // Every frame the page gets, for as long as it is open, and what was given to the card by then.
  const beats = []; (async () => { for (;;) beats.push(await next()) })()
  const now = () => ({ at: performance.now(), frames: window.harness?.view?.scene?.frames ?? 0, ...window.work })
  /** From one moment to another: frames drawn, the time between the page's own (half of them, most of them, the worst), the longest the page was held up, and the work. */
  const between = ({ at: from, ...a }, { at: to, ...b }) => {
    const mine = beats.filter((t) => t >= from - 40 && t <= to + 1), gaps = mine.slice(1).map((t, i) => t - mine[i]), long = window.long.filter(([at, ms]) => at + ms > from && at < to).map(([, ms]) => ms)
    return { ms: Math.round(to - from), gap: q(gaps, 0.5), p95: q(gaps, 0.95), worst: q(gaps, 1), freeze: Math.round(Math.max(0, ...long)), ...Object.fromEntries(Object.keys(a).map((k) => [k, Math.round(b[k] - a[k])])) }
  }
  window.now = now
  window.during = async (what) => { const from = now(), more = await what(), to = now(); await next(); await new Promise((r) => setTimeout(r, 60)); return more?.at ? [between(from, more), between(more, to)] : between(from, to) }
  window.rests = async (most = 60000) => { const end = performance.now() + most, { harness } = window; while (performance.now() < end) { const { view } = harness; if (document.querySelector('.sbv')?.dataset.state === 'still' && (view.stage ? !view.stage.moving : view.opened && !view.anim && !view.wantsPaint) && !view.request) return; await next() } }
}

export async function row(browser, origin, slate, device) {
  const it = DEVICES[device], [name, n] = slate.split(':'), talk = name.startsWith('talk-')
  const context = await browser.newContext(it.page), page = await context.newPage(), cdp = await context.newCDPSession(page), out = { slate, device, load: +os.loadavg()[0].toFixed(0) }
  const errors = []; page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)))
  await page.addInitScript(count); await page.addInitScript(kit)
  await page.goto(`${origin}/tests/harness/solid-view/index.html?bare&wait&slate=${name}${n ? `&n=${n}` : ''}${it.phone ? '&phone' : ''}${talk ? '&present' : ''}${process.env.GRID ? '&grid' : ''}`)
  await page.waitForFunction(() => window.harness?.ready, null, { timeout: 120000 })
  // The worker is asked something first: how long its file takes to start is the network's row, not this one's.
  await page.evaluate(() => window.harness.engine.build({ slate: { ...window.harness.slate, nodes: [] } }))
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: it.cpu })
  const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage'); return +((await cdp.send('Runtime.getHeapUsage')).usedSize / 1e6).toFixed(1) }
  out.heapBefore = await heap()
  if (talk) Object.assign(out, await page.evaluate(async (phone) => {
    const { harness } = window, out = {}, steps = harness.steps
    const shotOf = (step) => ({ frame: (phone && step.phone) || step.frame, ...(step.move ? { rise: 1, tilt: step.tilt ?? (step.move === 'layers' ? 58 : 44), turn: step.turn ?? 18, lens: step.lens ?? 0.6, spread: step.move === 'layers' ? 1 : 0, look: step.look } : { rise: 0, tilt: 0, turn: 0, lens: 0, spread: 0 }) })
    const castOf = (step) => (step.move ? { lit: step.lit, hidden: step.hidden, flat: step.flat } : {})
    out.ready = await window.during(async () => { harness.mount(); const k = steps.findIndex((s) => s.move); await harness.view.prepare(shotOf(steps[k]), castOf(steps[k])) })
    out.steps = []
    harness.view.cast({}); await harness.view.shot(shotOf(steps[0]), { ms: 0 })
    for (const step of steps.slice(1)) {
      const prepare = await window.during(async () => { await harness.view.prepare(shotOf(step), castOf(step)) })
      out.steps.push({ move: step.move ?? 'flat', prepareFreeze: prepare.freeze, ...(await window.during(async () => { harness.view.cast(castOf(step)); await harness.view.shot(shotOf(step)) })) })
    }
    out.idle = await window.during(() => new Promise((r) => setTimeout(r, 2500)))
    out.canvas = [harness.view.scene.canvas.width, harness.view.scene.canvas.height]
    out.problems = harness.calls.filter(([what]) => what === 'problem').map(([, code]) => code)
    return out
  }, Boolean(it.phone)))
  else {
    Object.assign(out, await page.evaluate(async () => {
      const { harness } = window, out = {}
      ;[out.open, out.flight] = await window.during(async () => {
        harness.mount(); const el = document.querySelector('.sbv')
        const seen = await new Promise((done) => { new MutationObserver((_, me) => { if (!el.style.visibility) { me.disconnect(); done(window.now()) } }).observe(el, { attributes: true }) })
        await window.next(); await window.rests(); return seen
      })
      const root = document.querySelector('.sbv'), at = { x: innerWidth / 2, y: innerHeight * 0.3 }
      const fire = (type, x, y, more = {}) => root.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', button: 2, buttons: 2, ...more }))
      out.turn = await window.during(async () => { fire('pointerdown', at.x, at.y); const from = performance.now(); let t; while ((t = performance.now() - from) < 2500) { await window.next(); fire('pointermove', at.x + Math.sin(t / 500) * 150, at.y + Math.sin(t / 900) * 60) } })
      out.turned = await window.during(async () => { fire('pointerup', at.x, at.y); await window.rests() })
      out.zoom = await window.during(async () => { const from = performance.now(); let t; while ((t = performance.now() - from) < 2500) { await window.next(); root.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, ctrlKey: true, clientX: innerWidth / 2, clientY: innerHeight / 2, deltaY: t < 1250 ? -14 : 14 })) } })
      out.zoomed = await window.during(() => window.rests())
      out.idle = await window.during(() => new Promise((r) => setTimeout(r, 2500)))
      out.canvas = [harness.view.scene.canvas.width, harness.view.scene.canvas.height]
      out.back = await window.during(() => harness.view.shot({ frame: harness.view.frame2d(), turn: 0, tilt: 0, rise: 0, lens: 0, spread: 0 }, { ms: 450 }))
      out.problems = harness.calls.filter(([what]) => what === 'problem').map(([, code]) => code)
      return out
    }))
    out.heapOpen = await heap()
    await page.evaluate(async () => { const { harness } = window; for (let i = 0; i < 10; i++) { harness.view.destroy(); harness.mount(); await window.rests() } harness.view.destroy() })
    out.heapAfterTen = await heap()
    out.contexts = await page.evaluate(() => document.querySelectorAll('.sbv').length)
  }
  if (errors.length) out.errors = errors
  await context.close()
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [slates = 'real:200', devices = 'laptop4', file] = process.argv.slice(2), port = 5600 + Math.floor(Math.random() * 300)
  process.env.PORT = String(port)
  const server = await createServer({ configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)), cacheDir: `${os.tmpdir()}/solid-speed-${port}`, logLevel: 'error' })
  await server.listen()
  try {
    for (const device of devices.split(',')) {
      const browser = await chromium.launch({ channel: 'chromium', args: DEVICES[device].args })
      for (const slate of slates.split(',')) {
        const said = await row(browser, `http://localhost:${port}`, slate, device).catch((e) => ({ slate, device, failed: String(e.message).slice(0, 400) }))
        console.log(JSON.stringify(said)); if (file) fs.appendFileSync(file, `${JSON.stringify(said)}\n`)
      }
      await browser.close()
    }
  } finally { await server.close(); fs.rmSync(`${os.tmpdir()}/solid-speed-${port}`, { recursive: true, force: true }) }
}
