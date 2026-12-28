// The studio look loads with the rulebook, never with the model a plain slate loads: here nothing has loaded it yet.
import { describe, expect, it } from 'vitest'
import { rulebookLoaded, studioBoard, validateWorkshop, workshopToSlate } from '../../src/workshops/model'
import { catalogPreset } from '../../src/workshops/catalog'
import { createStillRenderer } from '../../src/boards/still'

describe('a board in the studio look, on a page that has loaded no rulebook', () => {
  const path = () => validateWorkshop(studioBoard(catalogPreset('decision-path')))
  it('is read and kept without it, says what to load when it is drawn, and a plain board needs nothing', () => {
    expect(rulebookLoaded()).toBe(false)
    expect(path().look).toBe('studio')
    expect(path().behaviour).toBeUndefined()
    expect(() => workshopToSlate(path(), { native: true })).toThrow('Load slateboxjs/workshops/behaviour first')
    expect(() => workshopToSlate(validateWorkshop(catalogPreset('decision-path')), { native: true })).not.toThrow()
  })
  it('a card or a preview of it fetches the rulebook by itself', async () => {
    let fetched = 0
    const modules: any = { model: () => import('../../src/workshops/model'), boards: () => import('../../src/boards'), nest: () => import('../../src/boards/nest'),
      behaviour: () => { fetched++; return import('../../src/workshops/behaviour') }, Slate: async () => class {} }
    await createStillRenderer(modules).loadBoardKit(path())
    expect(fetched).toBe(1)
    expect(() => workshopToSlate(path(), { native: true })).not.toThrow()
  })
})
