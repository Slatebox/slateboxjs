import { describe, expect, it } from 'vitest'
import { describeWorkshopEdits, validateWorkshop } from '../../src/workshops/model'
import { axisSnap, axisTicks, buildAxisComponent, estimateLine } from '../../src/workshops/rules'
import '../../src/workshops/behaviour'
import { catalog, catalogAddRequest, catalogEntry, catalogMatch, catalogPreset } from '../../src/workshops/catalog'
import { catalogSamples } from '../../src/workshops/samples'

// Round 2, E6 (axis part): timeline, estimate and spectrum in the library, each a real component a team adds to any
// slate by chat, MCP or exec, with what it teaches that a column can't and how a team uses it after a course.

describe('the axis entries take the edits they list', () => {
  it('every edit an axis entry lists is one an axis board takes; the edits it can’t take answer in a sentence', () => {
    for (const id of ['timeline', 'estimate', 'spectrum']) {
      const board = validateWorkshop(catalogPreset(id, undefined, catalogSamples))
      const described = describeWorkshopEdits(board)
      for (const edit of catalogEntry(id)!.edits) expect(described.find(item => item.kind === edit)?.accepted, id + ' ' + edit).toBe(true)
      expect(described.find(item => item.kind === 'set_lane_capacity')).toMatchObject({ accepted: false, refusal: 'An axis board keeps its line and its tray.' })
    }
  })

})

describe('add_component and the catalog: real components a team adds to any slate', () => {
  it('lists timeline, estimate and spectrum in learn, each with why it teaches better than a column and a team use', () => {
    for (const id of ['timeline', 'estimate', 'spectrum']) {
      const entry = catalogEntry(id)!
      expect(entry.group).toBe('learn')
      expect(entry.build).toEqual({ kind: 'axis', sample: id })
      expect(entry.teaches!.length).toBeGreaterThan(40)
      expect(entry.teamUse!.length).toBeGreaterThan(20)
      expect(entry.loop.src).toBe('/library/' + id + '.svg')
      expect(entry.multiPerSlate).toBe(true)
      expect(entry.add?.kind).toBe(id)
    }
    expect(catalog.map(entry => entry.id)).toEqual(expect.arrayContaining(['timeline', 'estimate', 'spectrum']))
  })

  it('a chat phrase resolves to the kind', () => {
    expect(catalogAddRequest('Add a timeline')).toEqual({ id: 'timeline' })
    expect(catalogAddRequest('Add a timeline about our launches')).toEqual({ id: 'timeline', topic: 'our launches' })
    expect(catalogAddRequest('add an estimate about cloud spend')).toEqual({ id: 'estimate', topic: 'cloud spend' })
    expect(catalogAddRequest('Add a spectrum')).toEqual({ id: 'spectrum' })
    expect(catalogMatch('something to see where everyone stands')?.entries[0]).toBe('spectrum')
    expect(catalogMatch('a board for planning poker sizing')?.entries[0]).toBe('estimate')
  })

  it('builds each add_component kind from its fields, through the one gate', () => {
    const t = buildAxisComponent({ kind: 'timeline', title: 'Our launches', range: [2019, 2026], unit: 'year', chips: ['Beta', 'v1', 'Mobile app'], rows: ['Web', 'Mobile'] })
    expect(t).toMatchObject({ kind: 'axis', title: 'Our launches', axis: { min: 2019, max: 2026, mode: 'place', rows: [{ id: 'web', label: 'Web' }, { id: 'mobile', label: 'Mobile' }] } })
    expect(t.cards.map(card => card.id)).toEqual(['beta', 'v1', 'mobile-app'])
    const e = buildAxisComponent({ kind: 'estimate', title: 'Cloud spend next quarter', scale: 'linear', min: 0, max: 200000, unit: 'number', range: true })
    expect(e.axis).toMatchObject({ mode: 'estimate', range: true, tick: 20000 })
    expect(e.behaviour!.rules.some(rule => rule.kind === 'axisSnap')).toBe(false)
    const s = buildAxisComponent({ kind: 'spectrum', title: 'Ready to ship?', labels: ['Not ready', 'Ship it'] })
    expect(s.axis!.labels).toEqual(['Not ready', 'Ship it'])
    expect(() => buildAxisComponent({ kind: 'timeline', title: 'Bad', range: [2026, 2019], unit: 'year' })).toThrow(/ends after it starts/)
  })

  it('lets a whole-number estimate land exactly on a whole answer', () => {
    // 4 to 32 characters: a tenth of the span is 2.8, so the default step (0.28 from 4) never reaches 16
    const e = buildAxisComponent({ kind: 'estimate', title: 'Password length', scale: 'linear', min: 4, max: 32, unit: 'number' })
    expect(e.axis!.tick).toBe(2)
    expect(e.behaviour!.rules.find(rule => rule.kind === 'axisSnap')).toMatchObject({ step: 1, severity: 'refuse' })
    expect(axisSnap(e, 16.04)).toBe(16)
    expect(axisTicks(e).map(t => t.at)).toContain(16)
    expect(estimateLine({ scale: 'linear', min: 0, max: 60, unit: 'percent' })).toEqual({ tick: 6 })
    expect(estimateLine({ scale: 'log', min: 1e6, max: 1e12, unit: 'number' })).toEqual({ tick: 1 })
    expect(estimateLine({ scale: 'linear', min: 0, max: 7, unit: 'number' })).toEqual({ tick: 1, step: 1 })
  })
})
