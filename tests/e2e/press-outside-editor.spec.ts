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
