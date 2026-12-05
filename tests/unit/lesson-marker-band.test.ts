import { describe, expect, it } from 'vitest'
import "../../src/workshops/behaviour"
import { validateWorkshop } from "../../src/workshops/model"
import { estimateSample, spectrumSample } from '../../src/workshops/rules'
import { axisLayout, axisMarker, MARKER_HIT } from '../../src/boards/axis'
import { partNotes } from '../../src/boards/readouts'

// Course train c11 (coordinator's design call, 2026-12-05): drop cues' triangle markers kept, phone-layout's lesson band
// kept. A lesson board at desktop size keeps a chip's band (a chip and its stem: 81 + 44 = 125 at the lesson's 1.35); a
// marker taller than that fits it, its name and value just above a smaller triangle in the same note, the words at the
// lesson's size (19: about 12.6px where a course frames an estimate at 1440, the 12.5px floor).
const CHIP_BAND = Math.round(60 * 1.35) + 44
const placed = (board: ReturnType<typeof validateWorkshop>, at: number) => validateWorkshop({ ...board, cards: board.cards.map(c => ({ ...c, laneId: 'line', at })) })

describe('a lesson marker fits the chip band', () => {
  for (const [name, make, at] of [['estimate (log, long values)', estimateSample, 1.75e11], ['spectrum', spectrumSample, 40]] as const) {
    it(`${name}: the band stays ${CHIP_BAND}, waiting or answered; the marker stands in it, its words at 19`, () => {
      const waiting = validateWorkshop(make())
      const answered = placed(waiting, at)
      for (const board of [waiting, answered]) expect(axisLayout(board, { lesson: true }).bands.map(b => b.height)).toEqual([CHIP_BAND])
      const g = axisLayout(answered, { lesson: true })
      const band = g.bands[0]
      const part = g.parts.find(p => p.name.startsWith('card-'))!
      expect(part.marker).toBe(true)
      expect(part.y).toBeGreaterThanOrEqual(band.top)
      expect(part.y + part.height).toBeLessThanOrEqual(g.lineY)
      expect(part.fontSize).toBeGreaterThanOrEqual(19)
      // a finger's hit box, whatever the triangle's size
      expect(Math.min(part.width, part.height)).toBeGreaterThanOrEqual(MARKER_HIT)
      if (part.markerTri) {
        const t = part.markerTri
        expect(t.height).toBeLessThanOrEqual(Math.round(0.8 * CHIP_BAND))
        expect(t.x).toBeGreaterThanOrEqual(0); expect(t.x + t.width).toBeLessThanOrEqual(part.width)
        expect(t.y + t.height).toBe(part.height)
        // the words sit above the triangle: two lines at the font's size fit there
        expect(t.y).toBeGreaterThanOrEqual(Math.floor(2 * 1.3 * part.fontSize!))
        // the note's outline is the triangle where it stands (its tip at the box's foot, its middle)
        const note = partNotes([part], answered, { x: 0, y: 0 }, {})[0].options as { vectorPath: string }
        expect(note.vectorPath).toContain(`L ${t.x + t.width / 2} ${part.height}`)
      }
    })
  }
  it('the estimate sample is capped (its values are too long for a triangle the band holds); a phone and the editor are not', () => {
    const board = placed(validateWorkshop(estimateSample()), 1.75e11)
    expect(axisMarker(board, { lesson: true })?.tri).toBeTruthy()
    expect(axisMarker(board, { lesson: true, narrow: true, width: 548 })?.tri).toBeUndefined()
    expect(axisMarker(board, {})?.tri).toBeUndefined()
  })
})
