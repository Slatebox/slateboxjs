// One set of slates for everything built on src/design, each with what a check of its pages must find.
//
//   import { designFixtures, fixture, measure } from '../fixtures/design/index.mjs'
//
// A fixture:
//   id, about   what it is and what it catches
//   slate       a stored slate
//   pages       by page id: size in slate units, and what checkPage finds with `measure` below: issues as
//               [code, level, ...note ids] and unchecked as [what, note id], in any order.
// The numbers are worked out by hand from `measure`: every letter is half its size wide, and a line is 1.3 of its size
// high. Between them the ten hold every stored field (tests/unit/design/fixtures.test.ts holds the set to itself).
// @ts-check

/** Every letter is half the size wide. @param {string} line @param {Record<string, any>} options @param {number} size */
export const measure = (line, options, size) => [...line].length * size * (0.5 + (Number(options.letterSpacing) || 0))

/** @param {string} id @param {number} x @param {number} y @param {number} width @param {number} height @param {Record<string, any>} [options] */
const note = (id, x, y, width, height, options = {}) => ({
  options: {
    id, name: id, text: '', xPos: x, yPos: y, width, height, shape: 'rectangle', vectorPath: 'rectangle', backgroundColor: 'transparent', borderColor: '#333333', borderWidth: 0, opacity: 1,
    fontFamily: 'Manrope', fontSize: 40, foregroundColor: '#111111', fontColor: '#111111', textXAlign: 'middle', textYAlign: 'middle', ...options,
  },
  relationships: { associations: [] },
})
/** Words with no fill. @param {string} color */
const words = (color) => ({ foregroundColor: color, fontColor: color })
/** @param {string} id @param {number} x @param {number} y @param {{ unit: string, w: number, h: number, [more: string]: any }} page @param {Record<string, any>} [options] */
const page = (id, x, y, page, options = {}) => {
  const per = page.unit === 'in' ? 96 : page.unit === 'mm' ? 96 / 25.4 : 1
  const units = (/** @type {number} */ n) => Math.round(n * per * 1000) / 1000
  return note(id, x, y, units(page.w), units(page.h), { backgroundColor: '#ffffff', page: { v: 1, ...page }, ...options })
}
/** @param {string} url @param {number} w @param {number} h */
const photo = (url, w, h) => ({ image: `/files/${url}`, imageOrigWidth: w, imageOrigHeight: h, imageFit: 'cover', photo: { url: `/files/${url}`, width: w, height: h } })
/** @param {string} pageId @param {any[]} notes */
const on = (pageId, notes) => notes.map((each) => ({ ...each, options: { ...each.options, pageId } }))
/** @param {string} name @param {any[]} nodes */
const slate = (name, nodes) => ({ options: { id: 's1', name }, nodes })

const MENU = { v: 1, name: 'Spring', tokens: { paper: '#fff7ec', ink: '#2b2d42', accent: '#b5179e', accent2: '#3a86ff', soft: '#ffe5d9', headFont: 'Abril Fatface', textFont: 'Manrope', corner: 24 } }
const LONG = 'one two three four five six seven eight nine ten eleven'

/** @typedef {{ size: [number, number], issues: string[][], unchecked: string[][] }} PageFacts */
/** @typedef {{ id: string, about: string, slate: any, pages: Record<string, PageFacts> }} DesignFixture */

/** @type {Array<() => DesignFixture>} */
const makers = [
  () => ({
    id: 'post', about: 'A square post with nothing wrong: words on a panel, a photo, a margin.',
    slate: slate('Opening', [
      page('p', 100, 50, { unit: 'px', w: 1080, h: 1080, margin: 60 }, { backgroundColor: '#fdf8ef', pageName: 'Post' }),
      ...on('p', [
        note('panel', 160, 110, 960, 420, { backgroundColor: '#1d3557', partName: 'Panel' }),
        note('headline', 200, 160, 880, 200, { ...words('#ffffff'), text: 'Grand opening', fontSize: 96, textFit: 'shrink', partName: 'Headline', slot: 'words' }),
        note('when', 200, 380, 880, 100, { ...words('#ffffff'), text: 'Saturday at 10', fontSize: 48 }),
        note('photo', 160, 560, 960, 500, { ...photo('shop.jpg', 1920, 1000), partName: 'Photo', slot: 'picture' }),
      ]),
    ]),
    pages: { p: { size: [1080, 1080], issues: [], unchecked: [] } },
  }),
  () => ({
    id: 'story', about: 'A tall story with safe lines: one line of words in the part the app covers, one cut by the edge.',
    slate: slate('Story', [
      page('p', 0, 0, { unit: 'px', w: 1080, h: 1920, margin: 40, safe: 'story' }, { backgroundColor: '#ffe8d6' }),
      ...on('p', [
        note('title', 90, 300, 900, 200, { text: 'New hours', fontSize: 120 }),
        note('link', 90, 1300, 900, 100, { text: 'slatebox.com', fontSize: 48 }),
        note('date', 90, 1880, 900, 80, { text: 'June 4', fontSize: 48 }),
      ]),
    ]),
    pages: { p: { size: [1080, 1920], issues: [['past_safe', 'warn', 'link'], ['cut_off', 'stop', 'date']], unchecked: [] } },
  }),
  () => ({
    id: 'flyer', about: 'A letter page to print, with bleed and a look of its own: the photo runs past the edge on purpose, and is sharp.',
    slate: slate('Market', [
      page('p', 0, 0, { unit: 'in', w: 8.5, h: 11, bleed: 0.125, margin: 0.5 }, { backgroundColor: MENU.tokens.paper, styleRefs: { fill: 'paper' }, look: MENU }),
      ...on('p', [
        note('photo', -12, -12, 840, 500, photo('stall.jpg', 2560, 1524)),
        note('title', 48, 520, 720, 100, { ...words(MENU.tokens.ink), text: 'Farmers market', fontSize: 72, fontFamily: 'Abril Fatface', styleRefs: { text: 'ink', font: 'headFont' } }),
        note('body', 48, 640, 720, 200, { text: 'Every Sunday', fontSize: 24 }),
      ]),
    ]),
    pages: { p: { size: [816, 1056], issues: [], unchecked: [] } },
  }),
  () => ({
    id: 'poster', about: 'A poster of 18 by 24 inches: one photo too small for it (142 to the inch), two just sharp enough (192), and words on a photo.',
    slate: slate('Poster', [
      page('p', 0, 0, { unit: 'in', w: 18, h: 24, dpi: 300 }),
      ...on('p', [
        note('back', 0, 0, 1728, 2304, { ...photo('sky.jpg', 2560, 3413), partName: 'Sky' }),
        note('title', 100, 100, 1528, 300, { ...words('#ffffff'), text: 'OPEN AIR', fontSize: 200 }),
        note('inset', 100, 1700, 800, 400, photo('band.jpg', 1600, 800)),
        note('close', 1000, 1700, 600, 400, { ...photo('crowd.jpg', 2400, 1600), imageCrop: { x: 0.25, y: 0.25, w: 0.5, h: 0.5 } }),
      ]),
    ]),
    pages: {
      p: { size: [1728, 2304], issues: [['not_sharp', 'stop', 'back'], ['not_sharp', 'warn', 'inset'], ['not_sharp', 'warn', 'close']], unchecked: [['contrast', 'title']] },
    },
  }),
  () => ({
    id: 'card', about: 'A business card in millimeters: two paragraphs in two sizes, with a leaf over them.',
    slate: slate('Card', [
      page('p', 0, 0, { unit: 'mm', w: 85, h: 55, bleed: 3, margin: 4 }),
      ...on('p', [
        note('name', 20, 40, 280, 70, { text: 'Ana Sørensen\nBaker', fontSize: 24, textLines: [null, { fontSize: 12, color: '#555555' }] }),
        note('phone', 20, 130, 280, 30, { text: '555 0100', fontSize: 16 }),
        note('leaf', 120, 40, 80, 80, { shape: 'ellipse', vectorPath: 'ellipse', backgroundColor: '#2a9d8f', partName: 'Leaf' }),
      ]),
    ]),
    pages: { p: { size: [321.26, 207.874], issues: [['overlap', 'warn', 'name', 'leaf']], unchecked: [] } },
  }),
  () => {
    const sheet = { unit: 'px', w: 1080, h: 1350, margin: 60 }
    const worn = { pageSet: 'menu', backgroundColor: MENU.tokens.paper, styleRefs: { fill: 'paper' } }
    const title = { ...words(MENU.tokens.ink), fontSize: 96, fontFamily: 'Abril Fatface', styleRefs: { text: 'ink', font: 'headFont' } }
    const button = { ...words('#ffffff'), text: 'Order', backgroundColor: MENU.tokens.accent, borderColor: MENU.tokens.accent2, borderWidth: 4, styleRefs: { fill: 'accent', border: 'accent2' } }
    return {
      id: 'carousel', about: 'A set of three pages that wear one look; the middle title was given its own color by hand, and the last button is locked.',
      slate: slate('Spring menu', [
        note('menu', -400, 0, 300, 200, { text: 'Spring menu', backgroundColor: '#ffffff', set: { v: 1, purpose: 'Posts for the first week' }, look: MENU }),
        page('p1', 0, 0, sheet, { ...worn, pageName: 'Cover', pageIndex: 1 }),
        page('p2', 1200, 0, sheet, { ...worn, pageName: 'Soups', pageIndex: 1.5 }),
        page('p3', 2400, 0, sheet, { ...worn, pageName: 'Order', pageIndex: 2 }),
        ...on('p1', [note('t1', 90, 200, 900, 200, { ...title, text: 'Spring menu' }), note('b1', 340, 1000, 400, 120, button)]),
        ...on('p2', [note('t2', 1290, 200, 900, 200, { ...title, ...words('#d00000'), text: 'Soups' })]),
        ...on('p3', [note('t3', 2490, 200, 900, 200, { ...title, text: 'Order by six' }), note('b3', 2740, 1000, 400, 120, { ...button, isLocked: true })]),
      ]),
      pages: Object.fromEntries(['p1', 'p2', 'p3'].map((id) => [id, { size: [1080, 1350], issues: [], unchecked: [] }])),
    }
  },
  () => ({
    id: 'starter', about: 'A starter nobody has filled: a words, a picture and a logo slot empty, one words slot filled.',
    slate: slate('Starter', [
      page('p', 0, 0, { unit: 'px', w: 1080, h: 1080 }),
      ...on('p', [
        note('shot', 100, 100, 880, 400, { backgroundColor: '#eeeeee', partName: 'Photo', slot: 'picture' }),
        note('slogan', 100, 560, 880, 120, { partName: 'Slogan', slot: 'words' }),
        note('place', 100, 700, 880, 120, { text: 'Main Street 5', partName: 'Place', slot: 'words' }),
        note('mark', 440, 860, 200, 120, { slot: 'logo' }),
      ]),
    ]),
    pages: { p: { size: [1080, 1080], issues: [['empty_slot', 'stop', 'shot'], ['empty_slot', 'stop', 'slogan'], ['empty_slot', 'stop', 'mark']], unchecked: [] } },
  }),
  () => ({
    id: 'long-words', about: 'Each way words can fit their box: too many for a fixed one, too many to shrink, filling one, growing, and laid out before.',
    slate: slate('Words', [
      page('p', 0, 0, { unit: 'px', w: 1080, h: 1080 }),
      ...on('p', [
        note('fixed', 100, 100, 400, 100, { text: LONG, textFit: 'fixed' }),
        note('laid', 600, 100, 400, 160, { text: 'Kept lines', textFit: 'fixed', textSet: { k: '1fxb6q373w3', size: 40, lines: ['Kept', 'lines'] } }),
        note('shrink', 100, 320, 200, 60, { text: LONG, textFit: 'shrink' }),
        note('fill', 100, 500, 880, 200, { text: 'Hello', textFit: 'fill' }),
        note('grow', 100, 800, 300, 60, { text: LONG, textFit: 'grow' }),
      ]),
    ]),
    pages: { p: { size: [1080, 1080], issues: [['words_too_long', 'stop', 'fixed'], ['words_too_long', 'stop', 'shrink']], unchecked: [] } },
  }),
  () => ({
    id: 'colors', about: 'Words too close in color to what is behind them: on paper, across a panel\'s edge, on a gradient. Large words pass at less, and words on a photo cannot be told.',
    slate: slate('Colors', [
      page('p', 0, 0, { unit: 'px', w: 1080, h: 1080 }),
      ...on('p', [
        note('faint', 100, 40, 880, 80, { ...words('#999999'), text: 'Small print', fontSize: 30 }),
        note('big', 100, 140, 880, 160, { ...words('#8a8a8a'), text: 'Big words', fontSize: 96 }),
        note('panel', 100, 320, 440, 120, { backgroundColor: '#222222' }),
        note('half', 100, 320, 880, 120, { text: 'Half and half' }),
        note('fade', 100, 480, 880, 120, { text: 'On a fade', fillGradient: { type: 'linear', angle: 90, stops: [{ offset: 0, color: '#ffffff' }, { offset: 1, color: '#1d3557' }] } }),
        note('photo', 100, 640, 880, 400, photo('field.jpg', 1760, 800)),
        note('caption', 100, 800, 880, 100, { ...words('#ffffff'), text: 'In the field' }),
      ]),
    ]),
    pages: { p: { size: [1080, 1080], issues: [['contrast', 'warn', 'faint'], ['contrast', 'warn', 'half'], ['contrast', 'warn', 'fade']], unchecked: [['contrast', 'caption']] } },
  }),
  () => ({
    id: 'later', about: 'What must do no harm: a field from a later version, a note whose page is gone, one on no page, words turned on their side, a badge grouped with the words it covers.',
    slate: slate('Later', [
      page('p', 0, 0, { unit: 'px', w: 1080, h: 1080, grain: 3 }),
      note('lost', 100, 100, 880, 100, { text: 'My page is gone', pageId: 'gone' }),
      note('free', 1200, 100, 200, 100, { text: 'On no page' }),
      ...on('p', [
        note('turned', 800, 400, 400, 60, { text: 'Turned words', fontSize: 48, rotate: { rotationAngle: 90 } }),
        note('sale', 100, 600, 500, 120, { text: 'Summer sale', fontSize: 80, groupId: 'g1' }),
        note('badge', 480, 560, 120, 120, { shape: 'ellipse', vectorPath: 'ellipse', backgroundColor: '#e63946', groupId: 'g1' }),
        note('vase', 100, 800, 200, 200, { ...photo('vase.jpg', 1200, 1200), imageCrop: { x: 0.1, y: 0.2, w: 0.5, h: 0.5, rotate: 12, flipX: true, flipY: false } }),
      ]),
    ]),
    pages: { p: { size: [1080, 1080], issues: [], unchecked: [] } },
  }),
]

/** The ten, made anew on each call, so a test may change them. @returns {DesignFixture[]} */
export const designFixtures = () => makers.map((make) => structuredClone(make()))
/** One of them. @param {string} id @returns {DesignFixture} */
export function fixture(id) {
  const found = designFixtures().find((each) => each.id === id)
  if (!found) throw new Error(`No design fixture ${id}.`)
  return found
}
