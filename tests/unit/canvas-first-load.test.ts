// What a page that only draws slates fetches first from slateboxjs/canvas (dist/canvas.mjs and the chunk it shares
// with its parts), measured as slatebox.com measures it (the site's scripts/build-engine.sh takes the whitespace
// out with esbuild, tests/smoke.sh gzips each file at level 9): the homepage's first seconds may cost at most
// 132,000 bytes of engine JavaScript (assets/engine/MANIFEST.json firstSeconds). The engine holds itself tighter: lowered
// 2026-12-15 to the measured 122,841 plus 2,000 (perf/canvas-bytes-and-tbt-1215: a selected note's handles and the room's
// half of Collab left the first load). Run against the committed dist.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const HOMEPAGE_FIRST_SECONDS = 124_841
// vitest runs from the package root (vitest.config.ts), where dist/ is.
const root = process.cwd()
const dist = join(root, 'dist')
const files = () => ['canvas.mjs', ...readdirSync(dist).filter(name => /^canvas-canvas-.*\.mjs$/.test(name))]
// esbuild runs in a plain Node process (the unit tests' jsdom breaks its TextEncoder check).
const MEASURE = `
const fs = require('node:fs'), zlib = require('node:zlib'), esbuild = require('esbuild')
let total = 0
for (const file of process.argv.slice(1)) {
  const code = esbuild.transformSync(fs.readFileSync(file, 'utf8'), { minifyWhitespace: true, format: 'esm', target: 'es2020', legalComments: 'none' }).code
  total += zlib.gzipSync(code, { level: 9 }).length
}
process.stdout.write(String(total))`
const firstLoad = (names: string[]) =>
  Number(execFileSync(process.execPath, ['-e', MEASURE, ...names.map(name => join(dist, name))], { cwd: root, encoding: 'utf8' }))

describe('slateboxjs/canvas first load', () => {
  it('is one entry and one shared chunk', () => {
    expect(files()).toHaveLength(2)
  })
  it('stays within the homepage budget (gzip -9 of the whitespace-stripped files)', () => {
    const total = firstLoad(files())
    expect(total).toBeLessThanOrEqual(HOMEPAGE_FIRST_SECONDS)
  })
  it('fetches the routing around notes and the end handles on first use, not first', () => {
    const shared = files().map(name => readFileSync(join(dist, name), 'utf8')).join('\n')
    expect(readdirSync(dist).some(name => /^canvas-orthoRoute-.*\.mjs$/.test(name))).toBe(true)
    expect(readdirSync(dist).some(name => /^canvas-handles-.*\.mjs$/.test(name))).toBe(true)
    expect(shared).toMatch(/import\(["']\.\/canvas-orthoRoute-[^"']+\.mjs["']\)/)
    expect(shared).toMatch(/import\(["']\.\/canvas-handles-[^"']+\.mjs["']\)/)
  })
  it('fetches the zoom control, the effects and the path effects on first use, not first', () => {
    const shared = files().map(name => readFileSync(join(dist, name), 'utf8')).join('\n')
    for (const part of ['ZoomSlider', 'effects', 'pathEffects']) {
      expect(readdirSync(dist).some(name => new RegExp(`^canvas-${part}-.*\\.mjs$`).test(name))).toBe(true)
      expect(shared).toMatch(new RegExp(`import\\(["']\\./canvas-${part}-[^"']+\\.mjs["']\\)`))
    }
    // The zoom control's drawing and the path effects' dashes arrive with their chunks.
    expect(shared).not.toContain('slatebox-zoom-slider')
    expect(shared).not.toContain('stroke-dasharray", "10 14"')
  })
  it('fetches the infographic note code, the note paint and the paper grain on first use, not first', () => {
    const shared = files().map(name => readFileSync(join(dist, name), 'utf8')).join('\n')
    for (const part of ['noteExtras', 'Paint']) {
      expect(readdirSync(dist).some(name => new RegExp(`^canvas-${part}-.*\\.mjs$`).test(name))).toBe(true)
      expect(shared).toMatch(new RegExp(`import\\(["']\\./canvas-${part}-[^"']+\\.mjs["']\\)`))
    }
    // The paper grain's CSS tile (backgroundGrain.ts) and the role attributes (Artwork.ts) arrive with those chunks.
    expect(shared).not.toContain('stitchTiles="stitch"')
    expect(shared).not.toContain('data-sb-role')
  })
  it("fetches a selected note's handles and the room's half of Collab on first use, not first", () => {
    const shared = files().map(name => readFileSync(join(dist, name), 'utf8')).join('\n')
    for (const part of ['ResizeRotate', 'collabRoom']) {
      expect(readdirSync(dist).some(name => new RegExp(`^canvas-${part}-.*\\.mjs$`).test(name))).toBe(true)
      expect(shared).toMatch(new RegExp(`import\\(["']\\./canvas-${part}-[^"']+\\.mjs["']\\)`))
    }
    // The select and resize plugins' handles, and the room's provider and map, arrive with those chunks.
    // What is changed before the room is there comes with the room's code (heldEdits.ts).
    expect(readdirSync(dist).some(name => /^canvas-heldEdits-.*\.mjs$/.test(name))).toBe(true)
    expect(shared).not.toContain('layHeld')
    expect(shared).not.toContain('_selectHandler')
    expect(shared).not.toContain('_resizeHandler')
    expect(shared).not.toContain('collabPackages')
    expect(shared).not.toContain('connection-close')
  })
  it("fetches a group selection's rotate knob, the knob's drawing and the coordinate readout on first use, not first", () => {
    const shared = files().map(name => readFileSync(join(dist, name), 'utf8')).join('\n')
    for (const part of ['groupRotate', 'coordinateReadout']) {
      expect(readdirSync(dist).some(name => new RegExp(`^canvas-${part}-.*\\.mjs$`).test(name))).toBe(true)
      expect(shared).toMatch(new RegExp(`import\\(["']\\./canvas-${part}-[^"']+\\.mjs["']\\)`))
    }
    // The knob's drawing (RotateKnob.ts) is the chunk the knob shares with a note's handles; the guides, the angle beside
    // the pointer and straightening (turning.ts) come when a pointer reaches a knob.
    expect(readdirSync(dist).some(name => /^canvas-turning-.*\.mjs$/.test(name))).toBe(true)
    expect(readdirSync(dist).some(name => /^canvas-RotateKnob-.*\.mjs$/.test(name))).toBe(true)
    expect(shared).not.toContain('svg_select_handle_rot_knob')
    expect(shared).not.toContain('slatebox-rotate-readout')
    expect(shared).not.toContain('Rotate selection')
    // The dev-only readout's box and first words (opt-in showCoordinates) arrive with its chunk.
    expect(shared).not.toContain('zoom: 1.00')
  })
})
