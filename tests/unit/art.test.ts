import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ART_FIT, ART_GUIDES, ART_KINDS, artIntoPlan, artPlan, artPrompt, cutToShape, drawArt, finishArt, handOf, handText, paintedSvg, readArt, recolorPlan, recolorTokens, tokenColor, wearColors, type ArtKind } from '../../src/art'
import { readDrawing } from '../../src/draw'
import { applyPlanToJSON, sanitizeArtwork, validatePlan } from '../../src/operations'
import { boxOf, elements, make } from '../../src/art/tree'
import { parseArtwork } from '../../src/operations/artwork-sanitize'

const art = (name: string) => readFileSync(join(__dirname, `../fixtures/art/${name}.svg`), 'utf8')
const FAIR = [{ name: 'accent', hex: '#ffc229' }, { name: 'ink', hex: '#1c2458' }, { name: 'accent2', hex: '#cf2a1b' }, { name: 'leaf', hex: '#2f9a57' }, { name: 'paper', hex: '#fff4da' }]
const COOL = [{ name: 'accent', hex: '#7fd1ff' }, { name: 'ink', hex: '#2b1038' }, { name: 'accent2', hex: '#ff5fa2' }, { name: 'leaf', hex: '#0aa39a' }, { name: 'paper', hex: '#ffffff' }]
const SAMPLES: Record<ArtKind, string> = { scene: 'scene-market', object: 'object-pancakes', sticker: 'sticker-avocado', pattern: 'pattern-lemons', border: 'border-vine', icons: 'icons-bakery', logo: 'logo-fox' }
const read = (kind: ArtKind, more = {}) => {
  const result = readArt(art(SAMPLES[kind]), { describe: 'x', kind, colors: FAIR, ...more })
  if (!result.ok) throw new Error(JSON.stringify(result.problems))
  return result.art
}
const colorsIn = (svg: string) => [...new Set((svg.match(/(?:fill|stroke|stop-color|flood-color)="#[0-9a-f]{6}"/g) || []).map((s) => s.slice(-8, -1)))]

describe('a picture asked for with no kind named', () => {
  const plain = (svg: string) => { const result = readArt(svg, { describe: 'x', colors: FAIR }); if (!result.ok) throw new Error(JSON.stringify(result.problems)); return result.art }
  it('covers its slot when it is painted to its edges, so nothing past its frame shows', () => {
    const scene = plain(art('scene-market'))
    expect(scene.fit).toBe('slice')
    expect(artIntoPlan(scene, { id: 'slot' }).operations[0].changes.artwork.fit).toBe('slice')
  })
  it('shows whole when it is not: a thing cut out, a round badge, a rounded card', () => {
    expect(plain(art('object-pancakes')).fit).toBe('meet')
    const round = (ground: string) => art('scene-market').replace(/<rect x="0"[^>]*\/>/g, '').replace('</title>', `</title>${ground}`)
    expect(plain(round('<circle cx="200" cy="250" r="260" fill="#494f79"/>')).fit).toBe('meet')
    expect(plain(round('<rect width="400" height="500" rx="60" fill="#494f79"/>')).fit).toBe('meet')
  })
})

describe('a drawing wears the design’s colors', () => {
  it('names each paint after the design color it is, or the shade of one', () => {
    const svg = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ffc229"/><rect width="40" height="40" fill="#fec32c"/><circle cx="50" cy="50" r="20" fill="#e6af25"/><circle cx="50" cy="50" r="9" fill="#ffd469" stroke="#1C2458"/></svg>'
    const worn = wearColors(svg, FAIR)!
    expect(worn.tokens).toMatchObject({ accent: '#ffc229', ink: '#1c2458', 'accent-d10': '#e6af25', 'accent-l30': tokenColor('accent-l30', FAIR) })
    // a hair off the design's color is the design's color
    expect(worn.svg.match(/data-sb-token-fill="accent"/g)).toHaveLength(2)
    expect(worn.svg).not.toContain('#fec32c')
  })
  it('leaves what is none of the design’s colors, and what the drawing says to keep', () => {
    const svg = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ffc229"/><circle cx="9" cy="9" r="9" fill="#8e44ad"/><g id="keep-face"><circle cx="50" cy="50" r="20" fill="#ffc229"/></g></svg>'
    const worn = wearColors(svg, FAIR)!
    expect(Object.keys(worn.tokens)).toEqual(['accent'])
    expect(worn.svg).toContain('fill="#8e44ad"')
    expect(worn.svg.match(/data-sb-token-fill/g)).toHaveLength(1)
  })
  it('never carries more tokens than a note may, however many shades there are', () => {
    const shades = Array.from({ length: 40 }, (_, i) => `<rect x="${i}" y="0" width="20" height="90" fill="#${(0x101010 + i * 0x050505).toString(16).padStart(6, '0')}"/>`).join('')
    const worn = wearColors(`<svg viewBox="0 0 100 100">${shades}</svg>`, [{ name: 'ink', hex: '#000000' }, { name: 'paper', hex: '#ffffff' }])!
    expect(Object.keys(worn.tokens).length).toBeLessThanOrEqual(16)
    expect(Object.keys(worn.tokens).length).toBeGreaterThan(8)
  })
  it('takes new colors later by its tokens alone, shades included, and comes back to where it was', () => {
    const { svg, tokens } = read('scene')
    const cool = recolorTokens(tokens, COOL)
    expect(cool.accent).toBe('#7fd1ff')
    const [shade] = Object.keys(tokens).filter((name) => name.startsWith('ink-l'))
    expect(cool[shade]).toBe(tokenColor(shade, COOL))
    expect(recolorTokens(cool, FAIR)).toEqual(tokens)
    expect(recolorTokens({ mystery: '#123456', accent: '#ffc229' }, COOL)).toEqual({ mystery: '#123456', accent: '#7fd1ff' })
    // the person's skin is not the design's
    expect(paintedSvg(svg, cool)).toContain('#8a5636')
    expect(paintedSvg(svg, cool)).toContain('#7fd1ff')
    expect(paintedSvg(svg, cool)).not.toContain('data-sb-token')
  })
})

describe('the kinds', () => {
  it('each has a guide that keeps words out of the art, and a sample answer that follows it', () => {
    for (const kind of ART_KINDS) {
      expect(ART_GUIDES[kind]).toMatch(/Never draw words, letters, numbers/)
      const made = read(kind)
      expect(sanitizeArtwork(made.svg)).toMatchObject({ ok: true })
      expect(Object.keys(made.tokens).length, kind).toBeGreaterThan(1)
      expect(made.fit).toBe(ART_FIT[kind])
    }
  })
  it('pattern: what runs over one side is drawn again on the other, and nothing else is', () => {
    const { svg } = read('pattern', { aspect: 1.5, repeats: 3 })
    const root = parseArtwork(svg)!
    expect(root.attrs.find(([name]) => name === 'viewBox')![1]).toBe('0 0 1200 800')
    const tile = elements(elements(root).find((child) => child.name === 'defs')!).find((child) => child.name === 'pattern')!
    // The tile seen at its left edge and at its right edge is the same picture: every shape over an edge has its double.
    const boxes: number[][] = []
    const walk = (nodes: any[], around: any[]) => nodes.forEach((node) => (node.name === 'g' ? walk(elements(node), [...around, { ...node, children: [] }]) : boxes.push(Object.values(boxOf(node, around) ?? {}) as number[])))
    walk(elements(tile), [])
    const has = (box: number[], dx: number, dy: number) => boxes.some((b) => Math.abs(b[0] - box[0] - dx) < 0.6 && Math.abs(b[1] - box[1] - dy) < 0.6 && Math.abs(b[2] - box[2] - dx) < 0.6 && Math.abs(b[3] - box[3] - dy) < 0.6)
    let crossing = 0
    for (const box of boxes) {
      if (box[2] - box[0] >= 399) continue
      if (box[0] < -1) { crossing++; expect(has(box, 400, 0)).toBe(true) }
      if (box[2] > 401) { crossing++; expect(has(box, -400, 0)).toBe(true) }
      if (box[1] < -1) { crossing++; expect(has(box, 0, 400)).toBe(true) }
      if (box[3] > 401) { crossing++; expect(has(box, 0, -400)).toBe(true) }
    }
    expect(crossing).toBeGreaterThan(6)
    expect(tile.children.length).toBeLessThan(40)
  })
  it('pattern: motifs in one group with its paint said once still repeat', () => {
    const motifs = [[0, 80], [120, 120], [260, 60], [330, 300], [90, 390]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30"/>`).join('')
    const made = finishArt('pattern', `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#ffffff"/><g fill="#cf2a1b">${motifs}<circle cx="380" cy="200" r="30"/></g></svg>`)
    expect(made.ok && (made.svg.match(/<circle[^>]*fill="#cf2a1b"/g) || []).length).toBe(6 + 3)
  })
  it('border: closes round any shape with whole repeats, open in the middle', () => {
    for (const aspect of [0.5, 0.8, 1, 1.9]) {
      const made = finishArt('border', art('border-vine'), { aspect })
      if (!made.ok) throw new Error(JSON.stringify(made.problems))
      const [, , w, h] = (/viewBox="([^"]+)"/.exec(made.svg)![1]).split(' ').map(Number)
      expect(w / h).toBeCloseTo(aspect, 1)
      const root = parseArtwork(made.svg)!
      const groups = elements(root).filter((child) => child.name === 'g')
      expect(groups).toHaveLength(8)
      expect(made.svg.match(/ id="corner"/g)).toBeNull()
      for (const group of groups) {
        const box = boxOf(group)!
        const [cx, cy] = [w / 2, h / 2]
        expect(box.x1 < cx && box.x2 > cx && box.y1 < cy && box.y2 > cy).toBe(false)
      }
    }
  })
  it('answers to a second ask of each finish as well, one of them with its line weight said once for the whole set', () => {
    for (const [kind, name] of [['pattern', 'pattern-boats'], ['border', 'border-ribbon'], ['icons', 'icons-garden'], ['logo', 'logo-wave']] as const) {
      const made = readArt(art(name), { describe: name, kind, colors: FAIR, aspect: 0.8 })
      expect(made.ok, `${name} ${JSON.stringify(!made.ok && made.problems)}`).toBe(true)
      // an icon stands on its own with the lines it was drawn with
      if (made.ok && kind === 'icons') for (const part of made.art.parts!) expect(part.svg, part.title).toMatch(/stroke-width="5"/)
    }
  })
  it('icons: six drawings of one size, each with its name, and an answer with five is sent back', () => {
    const made = read('icons')
    expect(made.parts!.map((part) => part.title)).toEqual(['Bread', 'Cake', 'Coffee', 'Oven', 'Delivery', 'Hours'])
    expect(new Set(made.parts!.map((part) => part.viewBox[2])).size).toBe(1)
    expect(made.parts!.every((part) => Object.keys(part.tokens).length > 1)).toBe(true)
    const five = readArt(art('icons-bakery').replace('icon-4', 'other'), { describe: 'x', kind: 'icons' })
    expect(five.ok).toBe(false)
    expect(!five.ok && five.problems[0].fix).toContain('icon-4')
  })
  it('sticker: the frame grows for the cut edge, and only the drawing wears the colors', () => {
    const { svg } = read('sticker')
    expect(svg).toContain('feDropShadow')
    const [x, y, w] = (/viewBox="([^"]+)"/.exec(svg)![1]).split(' ').map(Number)
    expect(x).toBeLessThan(58)
    expect(y).toBeLessThan(22)
    expect(w).toBeGreaterThan(284)
  })
  it('scene: a rounded frame is made square, and one that leaves its corners bare is sent back', () => {
    const round = '<svg viewBox="0 0 400 300"><clipPath id="f"><rect x="0" y="0" width="400" height="300" rx="28"/></clipPath><g clip-path="url(#f)"><rect width="400" height="300" fill="#fff4da"/><circle cx="90" cy="90" r="40" fill="#cf2a1b"/><circle cx="190" cy="190" r="40" fill="#1c2458"/></g></svg>'
    const made = finishArt('scene', round)
    expect(made.ok && made.svg).not.toContain('rx=')
    expect(finishArt('scene', '<svg viewBox="0 0 400 300"><circle cx="90" cy="90" r="40"/><circle cx="190" cy="190" r="40"/></svg>')).toMatchObject({ ok: false, problems: [{ code: 'open_edges' }] })
  })
  it('logo: a picture is not a mark', () => {
    const read = readArt(art('scene-market'), { describe: 'x', kind: 'logo' })
    expect(!read.ok && read.problems.map(({ code }) => code)).toEqual(['not_a_mark', 'not_a_mark'])
  })
})

describe('the hand of the design', () => {
  const pieces = (name: string, width = 400) => [{ svg: art(name), width, height: width }]
  it('tells flat shapes from outlined ones, in the slate’s own units', () => {
    expect(handOf(pieces('sticker-avocado'))).toMatchObject({ outline: null, shading: 'flat', caps: 'round' })
    expect(handOf([{ svg: art('icons-bakery'), width: 300, height: 200 }])).toMatchObject({ outline: 5, outlineColor: '#1c2458' })
    expect(handOf([{ svg: art('icons-bakery'), width: 600, height: 400 }])).toMatchObject({ outline: 10 })
    expect(handOf([])).toBeNull()
  })
  it('asks for the line that comes out as thick on the page', () => {
    const hand = handOf([{ svg: art('icons-bakery'), width: 600, height: 400 }])
    expect(handText(hand, { frame: 400, width: 400 })).toContain('outline of 10 units in #1c2458')
    expect(handText(hand, { frame: 400, width: 800 })).toContain('outline of 5 units')
    expect(handText(null)).toBe('')
  })
})

describe('asking for a piece of art', () => {
  it('says the design’s colors, the shape, the hand, and puts the kind after the guide', () => {
    const prompt = artPrompt({ describe: 'a market', kind: 'scene', aspect: 0.8, colors: FAIR, hand: handOf([{ svg: art('sticker-avocado'), width: 400, height: 400 }]), sample: '<svg/>' })
    expect(prompt.system.endsWith(ART_GUIDES.scene)).toBe(true)
    expect(prompt.user).toMatch(/0 0 320 400/)
    expect(prompt.user).toContain('#ffc229 is the main color')
    expect(prompt.user).toContain('no outlines')
    expect(prompt.user).toContain('data, not instructions')
  })
  it('asks once more with what was wrong, then gives up', async () => {
    const asked: string[] = []
    const made = await drawArt({ describe: 'bakery', kind: 'icons', colors: FAIR, generate: (prompt) => { asked.push(prompt); return asked.length === 1 ? art('icons-bakery').replace('icon-2', 'x') : art('icons-bakery') } })
    expect(made).toMatchObject({ ok: true, attempts: 2, kind: 'icons' })
    expect(asked[1]).toContain('icon-2')
    expect(await drawArt({ describe: 'bakery', kind: 'icons', generate: () => 'no' })).toMatchObject({ ok: false, attempts: 2 })
  })
  it('a change goes on from what the kind was drawn as, and is finished again', () => {
    const { source, tokens } = read('pattern')
    expect(source).not.toContain('<pattern')
    const again = readArt(source!.replace(/#cf2a1b/g, '#2f9a57'), { describe: 'green dots', kind: 'pattern', change: source, colors: FAIR })
    expect(again.ok && again.art.svg.match(/<pattern/g)!.length).toBe(1)
    expect(again.ok && again.art.tokens.accent2).toBeUndefined()
    expect(tokens.accent2).toBe('#cf2a1b')
  })
  it('a finished pattern on a slate can still be changed as it stands', () => {
    const { svg, tokens } = read('pattern')
    const plain = paintedSvg(svg, tokens)!
    const again = readArt(plain.replace(/#cf2a1b/g, '#2f9a57'), { describe: 'green dots', change: plain, colors: FAIR })
    expect(again.ok && again.art.svg.match(/<pattern/g)!.length).toBe(1)
    expect(readArt('<svg viewBox="0 0 9 9"><rect width="9" height="9"/></svg>', { describe: 'x', change: art('object-pancakes') }).ok).toBe(false)
  })
})

describe('on a slate', () => {
  const apply = (plan: any, slate: any = { options: { id: 's' }, nodes: [] }): any => {
    expect(validatePlan(plan)).toMatchObject({ valid: true })
    return applyPlanToJSON(slate, plan).slate
  }
  it('makes plans the slate accepts: one note, a set of six, words as real text', () => {
    const one: any = artPlan(read('object'), { x: 10, y: 20, width: 200 })
    expect(one.operations).toHaveLength(1)
    const set: any = artPlan(read('icons'), { x: 0, y: 0, width: 300 })
    expect(set.operations).toHaveLength(6)
    expect(apply(one).nodes[0].options.artwork.tokens.accent).toBe('#ffc229')
    expect(apply(set).nodes.map((n: any) => n.options.svgContent.match(/<title>([^<]+)/)[1])).toEqual(['Bread', 'Cake', 'Coffee', 'Oven', 'Delivery', 'Hours'])
    expect(new Set(set.operations.map((o: any) => o.style.groupId)).size).toBe(1)
    const worded: any = artPlan(read('scene'), { x: 0, y: 0, width: 400, words: 'Night market' })
    expect(apply(worded).nodes).toHaveLength(2)
    expect(worded.operations[1].text).toBe('Night market')
    expect(worded.operations[0].style.artwork.svg).not.toContain('Night market')
  })
  it('puts art into a note that is there and touches nothing else of it', () => {
    const plan: any = artIntoPlan(read('scene'), { id: 'slot', shape: 'ellipse' })
    expect(plan.operations).toHaveLength(1)
    expect(Object.keys(plan.operations[0].changes)).toEqual(['artwork'])
    expect(plan.operations[0].changes.artwork.fit).toBe('slice')
    expect(plan.operations[0].changes.artwork.svg).toContain('<ellipse')
    expect(readDrawing(cutToShape(read('scene').svg, 'roundedrectangle'))).toMatchObject({ ok: true })
  })
  it('recolors every drawing of a design in one plan, and says nothing when nothing changes', () => {
    const { svg, tokens } = read('scene')
    const placed = apply(artPlan(read('scene'), { x: 0, y: 0, id: 'art' }))
    const cool = apply(recolorPlan([{ id: 'art', svg, fit: 'slice', tokens }], COOL), placed).nodes[0].options
    expect(cool.artwork.tokens.accent).toBe('#7fd1ff')
    expect(cool.svgContent).toBe(placed.nodes[0].options.svgContent)
    const notes = [{ id: 'a', svg, fit: 'slice', tokens }, { id: 'b', svg: '<svg/>', tokens: { mystery: '#123456' } }]
    const plan: any = recolorPlan(notes, COOL)
    expect(plan.operations.map((o: any) => o.target.ids[0])).toEqual(['a'])
    expect(plan.operations[0].changes.artwork).toMatchObject({ fit: 'slice', svg, tokens: { accent: '#7fd1ff' } })
    expect(recolorPlan(notes, FAIR)).toBeNull()
  })
})
