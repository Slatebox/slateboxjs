import { expect, test, type Browser, type Page } from '@playwright/test'
import { needsRelay, RELAY_WS } from "./relay.shared";

// What a person changes after their slate is drawn and before their page has its live room, through the standalone relay
// (tests/collab-server-standalone.cjs, started by playwright.config.ts). The room is held back until the change is made,
// as a slow connection does. It used to reach the store only: a teammate did not see it, and where the room held a whole
// slate (an undo) the page was drawn again without it. Rules and every other case: tests/unit/CollabEarlyEdits.test.ts.

test.beforeEach(async () => { await needsRelay() });

type Store = { json: string }

/** One person's page. `held`: the page has its slate, and its room only once `letIn` is called. */
async function open(browser: Browser, room: string, store: Store, held = false) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } })
  const page = await context.newPage()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(String(error)))
  await page.exposeFunction('hostSave', (json: string) => { store.json = json })
  await page.goto('/test.html')
  await page.waitForFunction(() => (window as any).Slatebox)
  await page.evaluate(async ({ room, load, relay, held }) => {
    const host = document.createElement('div')
    host.id = 'slateCanvas'
    host.style.cssText = 'width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff'
    document.body.appendChild(host)
    const w = window as any
    const wait = new Promise<void>((ok) => { w.letIn = ok })
    if (!held) w.letIn()
    const facade = new w.Slatebox.slate(
      { container: 'slateCanvas', id: room, allowCollaboration: false },
      { onInitCollaboration: async () => { await wait; return { websocketUrl: relay, websocketParams: {}, userName: 'x', color: '#3366ff' } },
        onStoredNotes: () => JSON.parse(load || '{"nodes":[]}').nodes.map((n: any) => n.options.id),
        onSlateChanged: () => w.hostSave(facade.exportJSON()) }
    )
    await facade.init()
    w.slate = facade.v2
    if (load) await facade.loadJSON(load)
    else {
      const slate = w.slate
      slate.beginRemoteApply()
      const notes = [['A', 100], ['B', 500]].map(([id, x]) => slate.addNode({ id, x, y: 100, width: 140, height: 80, text: id }))
      await Promise.all(notes.map((n: any) => n.ready))
      slate.endRemoteApply()
      const json = facade.exportJSON()
      await w.hostSave(json)
      await facade.loadJSON(json)
    }
    void w.slate.collab.init({ roomName: room })
  }, { room, load: store.json, relay: RELAY_WS, held })
  const joined = async () => {
    await page.waitForFunction(() => (window as any).slate.collab.synced, undefined, { timeout: 20000 })
    await page.waitForTimeout(500)
  }
  if (!held) await joined()
  return { context, page, errors, letIn: async () => { await page.evaluate(() => (window as any).letIn()); await joined() } }
}

const notes = (page: Page) => page.evaluate(() => Object.fromEntries((window as any).slate.getAllNodes().map((n: any) => [n.id, n.options.text])))
const stored = (store: Store) => Object.fromEntries(JSON.parse(store.json).nodes.map((n: any) => [n.options.id, n.options.text]))
const add = (page: Page, id: string, text: string) => page.evaluate(async ({ id, text }) => {
  await (window as any).slate.addNode({ id, text, x: 300, y: 300, width: 140, height: 80 }).ready
}, { id, text })

for (const edited of [false, true]) test(`a note added before the page has its room stays, for everyone, after a teammate's undo${edited ? ' and one more change' : ''}`, async ({ browser }) => {
  test.setTimeout(90_000)
  const room = 'early-edits-' + Math.random().toString(36).slice(2)
  const store: Store = { json: '' }
  const ana = await open(browser, room, store)
  await add(ana.page, 'taken', 'Taken back')
  await ana.page.evaluate(async () => {
    const { undoRedo } = (window as any).slate
    undoRedo.flushPending();
    (window as any).slate.undo()
    await undoRedo.whenRestored()
  })
  await expect.poll(() => stored(store)).toEqual({ A: 'A', B: 'B' })
  if (edited) {
    await add(ana.page, 'later', 'Later')
    await expect.poll(() => stored(store)).toEqual({ A: 'A', B: 'B', later: 'Later' })
  }
  const all: Record<string, string> = { A: 'A', B: 'B', ...(edited ? { later: 'Later' } : {}), ben: 'By Ben' }
  const ben = await open(browser, room, store, true)
  try {
    await add(ben.page, 'ben', 'By Ben')
    await expect.poll(() => stored(store)).toEqual(all)
    await ben.letIn()
    await expect.poll(() => notes(ana.page), 'a teammate sees it without a reload').toEqual(all)
    await ben.page.waitForTimeout(1500)
    expect(await notes(ben.page), 'it is still on the page').toEqual(all)
    expect(stored(store), 'and in the store').toEqual(all)
    const later = await open(browser, room, store)
    expect(await notes(later.page), 'and for someone who comes later').toEqual(all)
    await later.context.close()
    expect([...ana.errors, ...ben.errors]).toEqual([])
  } finally {
    await Promise.all([ana, ben].map((one) => one.context.close()))
  }
})

test('a note whose page closed before it had the room is there for whoever opens the slate next; what was undone is not', async ({ browser }) => {
  test.setTimeout(90_000)
  const room = 'early-closed-' + Math.random().toString(36).slice(2)
  const store: Store = { json: '' }
  const ana = await open(browser, room, store)
  await add(ana.page, 'taken', 'Taken back')
  await expect.poll(() => stored(store)).toEqual({ A: 'A', B: 'B', taken: 'Taken back' })
  // (someone opened the slate now, with the note that is about to be undone, and is slow to have the room)
  const slow = await open(browser, room, { ...store }, true)
  await ana.page.evaluate(async () => {
    const { undoRedo } = (window as any).slate
    undoRedo.flushPending();
    (window as any).slate.undo()
    await undoRedo.whenRestored()
  })
  await add(ana.page, 'later', 'Later')
  await expect.poll(() => stored(store)).toEqual({ A: 'A', B: 'B', later: 'Later' })
  // The store does not always say which whole slate of the room it has.
  const unmarked = JSON.parse(store.json)
  delete unmarked.options.collabBaseline
  store.json = JSON.stringify(unmarked)
  const ben = await open(browser, room, store, true)
  await add(ben.page, 'ben', 'By Ben')
  const all = { A: 'A', B: 'B', later: 'Later', ben: 'By Ben' }
  await expect.poll(() => stored(store)).toEqual(all)
  await ben.context.close()
  try {
    const next = await open(browser, room, store)
    await next.page.waitForTimeout(1000)
    expect(await notes(next.page)).toEqual(all)
    expect(stored(store)).toEqual(all)
    await expect.poll(() => notes(ana.page), 'and who has the slate open sees it').toEqual(all)
    await slow.letIn()
    await expect.poll(() => notes(slow.page), 'the undone note goes').toEqual(all)
    expect([...ana.errors, ...next.errors, ...slow.errors]).toEqual([])
    await next.context.close()
  } finally {
    await Promise.all([ana, slow].map((one) => one.context.close()))
  }
})
