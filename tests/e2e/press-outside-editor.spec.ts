import { expect, test, type Page } from '@playwright/test'

// What a person types in a note is kept, whatever they press next. Everybody who fills a board clicks from one note
// straight onto the next: that press is the note's own (a drag may begin with it), so the browser takes no focus away by it.
// Real mouse at 1440 and real taps at 390, against the engine's own test page.

async function openBoard(page: Page, width: number, height: number) {
  await page.goto('/test.html')
  await page.evaluate(async ({ width, height }) => {
    const { Slate } = await import('/src/index.ts')
    const host = document.createElement('div')
    host.id = 'board'
    host.style.cssText = `position:fixed;left:0;top:60px;width:${width}px;height:${height - 60}px;background:white`
    // A host's bar: its button keeps the focus where it is, and works on the selected note.
    const bar = document.createElement('button')
    bar.textContent = 'Bold'
    bar.style.cssText = 'position:fixed;left:8px;top:8px;width:80px;height:40px'
    bar.addEventListener('mousedown', (ev) => ev.preventDefault())
    bar.addEventListener('click', () => { w.bold = w.board.getSelectedNodes().map((n: any) => n.id) })
    const chat = document.createElement('input')
    chat.setAttribute('aria-label', 'Chat')
    chat.style.cssText = 'position:fixed;left:110px;top:8px;width:120px;height:36px'
    document.body.replaceChildren(host, bar, chat)
    const w = window as any
    w.sent = []
    const board = new Slate(host, {
      viewPort: { originalWidth: width, originalHeight: height - 60 },
      showBirdsEye: false, showZoom: false, showMultiSelect: false,
      events: { onSlateChanged: (pkg: any) => w.sent.push(pkg) },
    })
    w.board = board
    const a = board.addNode({ id: 'a', x: 30, y: 60, width: 130, height: 80, text: 'Alpha' })
    const b = board.addNode({ id: 'b', x: 220, y: 60, width: 130, height: 80, text: 'Bravo' })
    const c = board.addNode({ id: 'c', x: 30, y: 400, width: 130, height: 80, text: 'Charlie' })
    await Promise.all([a.ready, b.ready, c.ready])
    a.relationships.addAssociation(c, { id: 'line' })
    await new Promise((resolve) => setTimeout(resolve, 700))
    w.sent.length = 0
  }, { width, height })
}

const editor = (page: Page) => page.locator('#board .sb-inline-editor')
const words = (page: Page) => page.evaluate(() => Object.fromEntries(JSON.parse((window as any).board.exportJSON()).nodes.map((n: any) => [n.options.id, n.options.text])))
const places = (page: Page) => page.evaluate(() => Object.fromEntries((window as any).board.nodes.allNodes.map((n: any) => [n.id, [n.options.x, n.options.y]])))
const said = (page: Page) => page.evaluate(() => (window as any).sent.filter((p: any) => p.type === 'onNodeTextChanged').map((p: any) => [p.data.id, p.data.text]))
const middle = async (page: Page, id: string) => {
  const box = (await page.locator(`#board g[data-node-id="${id}"]`).boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2] as const
}

for (const { width, height, touch } of [{ width: 1440, height: 900, touch: false }, { width: 390, height: 844, touch: true }]) {
  test.describe(`${width} px, ${touch ? 'by finger' : 'by mouse'}`, () => {
    test.use({ viewport: { width, height }, hasTouch: touch })

    const press = async (page: Page, x: number, y: number) => { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y) }
    const twice = async (page: Page, id: string) => {
      const [x, y] = await middle(page, id)
      if (touch) { await page.touchscreen.tap(x, y); await page.waitForTimeout(90); await page.touchscreen.tap(x, y) } else await page.mouse.dblclick(x, y)
      await expect(editor(page)).toBeFocused()
    }
    const typeIn = async (page: Page, id: string, text: string) => { await twice(page, id); await page.keyboard.type(text) }

    const ways: Record<string, (page: Page) => Promise<void>> = {
      'another note': async (page) => press(page, ...await middle(page, 'b')),
      'a line': async (page) => {
        const at = await page.evaluate(() => {
          const path = (window as any).board.element.querySelector('path[id*="line"], [data-connector-id="line"] path, path.connector') ?? [...(window as any).board.element.querySelectorAll('path')].find((p: any) => p.getTotalLength() > 150)
          const p = path.getPointAtLength(path.getTotalLength() / 2).matrixTransform(path.getScreenCTM())
          return [p.x, p.y] as [number, number]
        })
        await press(page, ...at)
      },
      'the empty slate': async (page) => press(page, width - 40, height - 60),
      'another field of the app': async (page) => press(page, 160, 26),
    }
    for (const [name, go] of Object.entries(ways)) {
      test(`a press on ${name} keeps the words, once`, async ({ page }) => {
        await openBoard(page, width, height)
        const before = await places(page)
        await typeIn(page, 'a', 'First send five')
        await go(page)
        await expect(editor(page)).toHaveCount(0)
        expect(await words(page)).toEqual({ a: 'First send five', b: 'Bravo', c: 'Charlie' })
        expect(await said(page)).toEqual([['a', 'First send five']])
        expect(await places(page), 'the press moved nothing').toEqual(before)
      })
    }

    test('from note to note, each opened by a double press: every note has its words, and the last field is open', async ({ page }) => {
      await openBoard(page, width, height)
      await typeIn(page, 'a', 'one')
      await typeIn(page, 'b', 'two')
      await typeIn(page, 'c', 'three')
      expect(await words(page)).toEqual({ a: 'one', b: 'two', c: 'Charlie' })
      await expect(editor(page)).toHaveText('three')
      await page.keyboard.press('Escape')
      expect(await words(page)).toEqual({ a: 'one', b: 'two', c: 'three' })
      expect(await said(page)).toEqual([['a', 'one'], ['b', 'two'], ['c', 'three']])
    })

    test('the press does what it says: the other note is selected; a button of the app works on the note being written in, its field open', async ({ page }) => {
      const selected = () => page.evaluate(() => (window as any).board.getSelectedNodes().map((n: any) => n.id))
      await openBoard(page, width, height)
      await typeIn(page, 'a', 'one')
      await press(page, 40, 28)
      await expect.poll(() => page.evaluate(() => (window as any).bold)).toEqual(['a'])
      await expect(editor(page)).toHaveText('one')
      await page.keyboard.type(' more')
      await press(page, ...await middle(page, 'b'))
      await expect.poll(selected).toEqual(['b'])
      expect((await words(page)).a).toBe('one more')
    })

    test('a word an input method has not finished (Japanese) is kept as it stands', async ({ page }) => {
      await openBoard(page, width, height)
      await twice(page, 'a')
      const keys = await page.context().newCDPSession(page)
      await keys.send('Input.imeSetComposition', { text: 'かん', selectionStart: 2, selectionEnd: 2 })
      await press(page, ...await middle(page, 'b'))
      await expect(editor(page)).toHaveCount(0)
      expect(await words(page)).toEqual({ a: 'かん', b: 'Bravo', c: 'Charlie' })
      expect(await said(page)).toEqual([['a', 'かん']])
    })

    test('is what is being typed on the slate already? No: only once the field is closed', async ({ page }) => {
      await openBoard(page, width, height)
      await typeIn(page, 'a', 'still writing')
      await page.waitForTimeout(2500)
      expect((await words(page)).a).toBe('Alpha')
      await page.keyboard.press('Escape')
      expect((await words(page)).a).toBe('still writing')
    })

    test('a press in the field sets the cursor and leaves it open; the words go back in one step of Undo', async ({ page }) => {
      await openBoard(page, width, height)
      await typeIn(page, 'a', 'First send five')
      await press(page, ...await middle(page, 'a'))
      await expect(editor(page)).toHaveText('First send five')
      expect(await said(page)).toEqual([])
      await press(page, ...await middle(page, 'b'))
      expect((await words(page)).a).toBe('First send five')
      await page.waitForTimeout(700)
      await page.evaluate(() => (window as any).board.undoRedo.undo())
      await expect.poll(async () => (await words(page)).a).toBe('Alpha')
    })

    test('a field nothing was typed in takes nobody\'s newer words back', async ({ page }) => {
      await openBoard(page, width, height)
      await twice(page, 'a')
      await page.evaluate(() => (window as any).board.collab.invoke({ type: 'onNodeTextChanged', data: { id: 'a', text: 'Bo wrote this' } }))
      await press(page, ...await middle(page, 'b'))
      await expect(editor(page)).toHaveCount(0)
      expect((await words(page)).a).toBe('Bo wrote this')
      expect(await said(page)).toEqual([])
    })
  })
}

test('by mouse: taking hold of another note, or of a handle of the note itself, keeps the words and does what it says', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openBoard(page, 1440, 900)
  const drag = async (x: number, y: number) => { await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 40, y + 60, { steps: 6 }); await page.mouse.up() }
  await page.mouse.dblclick(...await middle(page, 'a'))
  await page.keyboard.type('held')
  const before = await places(page)
  await drag(...await middle(page, 'b'))
  await expect(editor(page)).toHaveCount(0)
  expect((await words(page)).a).toBe('held')
  await expect.poll(async () => (await places(page)).b[1]).toBeGreaterThan(before.b[1] + 30)
  await page.mouse.dblclick(...await middle(page, 'a'))
  await page.keyboard.press('End')
  await page.keyboard.type(' twice')
  const box = (await page.locator('#board g[data-node-id="a"]').boundingBox())!
  await drag(box.x + box.width - 2, box.y + box.height - 2)
  await expect(editor(page)).toHaveCount(0)
  expect((await words(page)).a).toContain('twice')
})

// ---- what the words and the press are to Undo: two things done, two steps, in the order they happened
const history = (page: Page) => page.evaluate(() => (window as any).board.undoRedo.undoStack.map((r: any) => JSON.stringify(r.nodes.map((n: any) => [n.options.id, n.options.text, Math.round(n.options.xPos), Math.round(n.options.yPos), Math.round(n.options.width), n.options.fontWeight ?? '']))))
const undo = (page: Page) => page.evaluate(() => (window as any).board.undoRedo.undo())
const redo = (page: Page) => page.evaluate(() => (window as any).board.undoRedo.redo())
const pull = async (page: Page, x: number, y: number, dx = 90, dy = 120) => { await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y + dy, { steps: 8 }); await page.mouse.up() }
const corner = async (page: Page, id: string) => { const b = (await page.locator(`#board g[data-node-id="${id}"]`).boundingBox())!; return [b.x + b.width - 2, b.y + b.height - 2] as const }
const next: Record<string, (page: Page) => Promise<unknown>> = {
  'a drag of another note': async (page) => pull(page, ...await middle(page, 'b')),
  'a slow drag of another note': async (page) => { const [x, y] = await middle(page, 'b'); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 40, y + 50, { steps: 4 }); await page.waitForTimeout(700); await page.mouse.move(x + 90, y + 120, { steps: 4 }); await page.mouse.up() },
  'the corner of the note itself': async (page) => pull(page, ...await corner(page, 'a'), 60, 40),
  'a press on another note and a color at once': async (page) => { await page.mouse.click(...await middle(page, 'b')); await page.evaluate(() => { const w = (window as any).board; const pkg = { type: 'onNodeTextChanged', data: { id: 'b', fontWeight: 'bold' } }; w.collab.invoke(pkg); w.broadcast(pkg.type, pkg.data) }) },
  'a press on another note and Delete at once': async (page) => { await page.mouse.click(...await middle(page, 'b')); await page.keyboard.press('Delete') },
  'a press on another note, copied and pasted at once': async (page) => { await page.mouse.click(...await middle(page, 'b')); await page.keyboard.press('ControlOrMeta+c'); await page.keyboard.press('ControlOrMeta+v') },
  'a line drawn with its tool': async (page) => { await page.evaluate(() => { (window as any).board.startLineFrom('c') }); await page.mouse.click(...await middle(page, 'b')) },
  'a stroke of the pen': async (page) => { await page.evaluate(async () => { const m = await import('/src/index.ts') as any; m.startInkTool((window as any).board, { tool: 'pen' }) }); await page.waitForTimeout(200); await pull(page, 700, 500, 60, 40) },
}
for (const [name, act] of Object.entries(next)) test(`undo: words, then ${name}: two steps, the words last to go`, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openBoard(page, 1440, 900)
  await page.mouse.dblclick(...await middle(page, 'a'))
  await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('typed')
  const before = await history(page)
  await act(page)
  await page.waitForTimeout(900)
  await expect(editor(page)).toHaveCount(0)
  expect((await words(page)).a).toBe('typed')
  const after = await history(page)
  expect(after.length, after.slice(before.length - 1).join('\n')).toBe(before.length + 2)
  await undo(page); await page.waitForTimeout(300)
  expect((await words(page)).a).toBe('typed')
  expect((await words(page)).b).toBe('Bravo')
  await undo(page)
  await expect.poll(async () => (await words(page)).a).toBe('Alpha')
  await redo(page)
  await expect.poll(async () => (await words(page)).a).toBe('typed')
})

test('moving the slate leaves the field open: the middle button, one finger, two fingers, the first of them on another note too', async ({ browser }) => {
  const mouse = await browser.newContext({ viewport: { width: 1440, height: 900 } }), desk = await mouse.newPage()
  await openBoard(desk, 1440, 900)
  await desk.mouse.dblclick(...await middle(desk, 'a')); await desk.keyboard.type('typed')
  for (const [x, y] of [[800, 600], await middle(desk, 'b')]) { await desk.mouse.move(x, y); await desk.mouse.down({ button: 'middle' }); await desk.mouse.move(x + 60, y + 40, { steps: 5 }); await desk.mouse.up({ button: 'middle' }) }
  await expect(editor(desk)).toHaveText('typed')
  await mouse.close()
  for (const from of ['the bare canvas', 'another note']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }), page = await context.newPage()
    await openBoard(page, 390, 844)
    await page.mouse.dblclick(...await middle(page, 'a')); await page.keyboard.type('typed')
    const cdp = await context.newCDPSession(page)
    const touch = (type: string, points: number[][]) => cdp.send('Input.dispatchTouchEvent', { type: type as any, touchPoints: points.map(([x, y, id]) => ({ x, y, id })) })
    const [x, y] = from === 'another note' ? await middle(page, 'c') : [150, 700]
    await touch('touchStart', [[x, y, 1]]); await touch('touchStart', [[x, y, 1], [x + 110, y + 40, 2]])
    for (let i = 1; i < 8; i++) await touch('touchMove', [[x - i * 5, y, 1], [x + 110 + i * 5, y + 40, 2]])
    await touch('touchEnd', [])
    await page.waitForTimeout(300)
    await expect(editor(page), `two fingers from ${from}`).toHaveText('typed')
    if (from !== 'another note') {
      await touch('touchStart', [[200, 700, 1]]); for (let i = 1; i < 8; i++) await touch('touchMove', [[200, 700 - i * 9, 1]]); await touch('touchEnd', [])
      await expect(editor(page), 'one finger').toHaveText('typed')
    }
    // and one finger on another note still closes it, its words kept
    await page.touchscreen.tap(...await middle(page, 'b'))
    await expect(editor(page)).toHaveCount(0)
    expect((await words(page)).a).toBe('typed')
    await context.close()
  }
})

// A slate can live in a frame: a page of its own there, or drawn into the frame by the page around it. A press beside the
// open field keeps the words, and the drag that follows is a step of its own.
for (const how of ['its own page', 'drawn by the page around it']) test(`in a frame, ${how}: a press beside the open field keeps the words, and Undo takes them back`, async ({ page }) => {
  // (a note in a frame drawn from outside takes no drag: the canvas hears those in its own page)
  const own = how === 'its own page'
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 1000, height: 800 })
  await page.goto('/test.html')
  await page.evaluate(async () => {
    const frame = document.createElement('iframe')
    frame.id = 'inner'
    frame.src = '/test.html'
    frame.style.cssText = 'position:fixed;left:50px;top:40px;width:800px;height:700px;border:0'
    document.body.replaceChildren(frame)
    await new Promise((resolve) => { frame.onload = resolve })
  })
  const inner = page.frames()[1]
  const engine = own ? inner : page.mainFrame()
  await engine.evaluate(async () => {
    const { Slate } = await import('/src/index.ts' as any)
    const doc = (document.querySelector('#inner') as HTMLIFrameElement | null)?.contentDocument ?? document
    const host = doc.createElement('div')
    host.id = 'board'
    host.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:700px;background:white'
    doc.body.replaceChildren(host)
    const board = new Slate(host, { viewPort: { originalWidth: 800, originalHeight: 700 }, showBirdsEye: false, showZoom: false, showMultiSelect: false });
    (window as any).board = board
    const notes = [['a', 60, 100], ['b', 420, 100]].map(([id, x, y]) => board.addNode({ id, x, y, width: 140, height: 80, text: `${id} before` }))
    await Promise.all(notes.map((one) => one.ready))
    await new Promise((resolve) => setTimeout(resolve, 700))
  })
  const slate = page.frameLocator('#inner')
  const stands = () => engine.evaluate(() => JSON.parse((window as any).board.exportJSON()).nodes.map((n: any) => [n.options.text, Math.round(n.options.xPos)]))
  const middle = async (id: string) => { const box = (await slate.locator(`g[data-node-id="${id}"]`).boundingBox())!; return [box.x + box.width / 2, box.y + box.height / 2] as const }
  const start = await stands()
  await page.mouse.dblclick(...await middle('a'))
  await expect(slate.locator('.sb-inline-editor')).toBeFocused()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('Typed in the frame')
  const [x, y] = await middle('b')
  await page.mouse.move(x, y)
  await page.mouse.down()
  if (own) await page.mouse.move(x + 90, y + 60, { steps: 8 })
  await page.mouse.up()
  await expect(slate.locator('.sb-inline-editor')).toHaveCount(0)
  await page.waitForTimeout(600)
  const typed = await stands()
  expect(typed[0]).toEqual(['Typed in the frame', start[0][1]])
  if (own) expect(typed[1][1], 'the drag moved the note').toBeGreaterThan(start[1][1] + 40)
  const undo = () => engine.evaluate(() => (window as any).board.undo())
  if (own) {
    await undo()
    expect(await stands(), 'the drag goes first, the words stay').toEqual([['Typed in the frame', start[0][1]], start[1]])
  }
  await undo()
  expect(await stands(), 'then the words').toEqual(start)
  expect(errors).toEqual([])
})
