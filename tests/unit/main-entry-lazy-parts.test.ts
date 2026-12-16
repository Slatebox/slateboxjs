// What the main entry (dist/slateboxjs.mjs) fetches on its own, after its first load: the room's half of Collab
// (collabRoom.ts, fetched once the page is idle: core/collabRoomLinkPrefetched.ts) and the dev-only coordinate readout
// (coordinateReadout.ts, fetched only when a host opts in to showCoordinates). An app's first load and a plain slate
// carry neither (scripts/check-bundle-budget.mjs holds their sizes). Run against the committed dist.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const dist = join(process.cwd(), 'dist')
const read = (name: string) => readFileSync(join(dist, name), 'utf8')
const staticImports = (text: string) =>
  [...text.matchAll(/(?:^|[;\n])\s*(?:import|export)\s[^;]*?from\s*["'](\.\/[^"']+)["']|(?:^|[;\n])\s*import\s*["'](\.\/[^"']+)["']/g)].map(m => (m[1] ?? m[2]).slice(2))
/** slateboxjs.mjs and every chunk it imports up front: what a page loads before the slate starts. */
const firstLoad = () => {
  const seen = new Set<string>(), queue = ['slateboxjs.mjs']
  while (queue.length) {
    const name = queue.shift()!
    if (seen.has(name)) continue
    seen.add(name)
    queue.push(...staticImports(read(name)))
  }
  return [...seen]
}

describe('the main entry', () => {
  it("fetches the room's half of Collab on its own, not with its first load", () => {
    const names = firstLoad()
    const text = names.map(read).join('\n')
    expect(readdirSync(dist).some(name => /^collabRoom-.*\.mjs$/.test(name))).toBe(true)
    expect(names.some(name => name.startsWith('collabRoom-'))).toBe(false)
    expect(read('slateboxjs.mjs')).toMatch(/import\(["']\.\/collabRoom-[^"']+\.mjs["']\)/)
    // The room's map and its relay's close handling arrive with that chunk.
    expect(text).not.toContain('collabPackages')
    expect(text).not.toContain('connection-close')
    expect(readFileSync(join(dist, readdirSync(dist).find(name => /^collabRoom-.*\.mjs$/.test(name))!), 'utf8')).toContain('collabPackages')
  })

  it('fetches the coordinate readout only on its own', () => {
    const names = firstLoad()
    const text = names.map(read).join('\n')
    expect(names.some(name => name.startsWith('coordinateReadout-'))).toBe(false)
    expect(read('slateboxjs.mjs')).toMatch(/import\(["']\.\/coordinateReadout-[^"']+\.mjs["']\)/)
    expect(text).not.toContain('zoom: 1.00')
  })

  it("keeps a group selection's rotate knob with the slate (the main entry's parts are there from the start)", () => {
    expect(read('slateboxjs.mjs')).toContain('Rotate selection')
  })
})
