import { describe, it, expect } from 'vitest'
import { emptySave } from '../src/lib/storage'
import { SLOT_COUNT, createExhibition, deleteExhibition, sanitizeLayout, setSlot, swapSlots } from '../src/features/exhibitions/logic'
const disc = ['acorn', 'amethyst', 'prism']; const t = '2026-12-15T00:00:00Z'
const fresh = () => createExhibition(emptySave(), 'ex1', t).exhibition
describe('exhibitions', () => {
  it('creates with empty slots and persists multiple', () => {
    const r = createExhibition(createExhibition(emptySave(), 'a', t).save, 'b', t)
    expect(r.save.exhibitions).toHaveLength(2); expect(r.exhibition.display_layout).toHaveLength(SLOT_COUNT)
  })
  it('places, moves and swaps objects', () => {
    let e = setSlot(fresh(), 0, 'acorn', disc, t); e = setSlot(e, 3, 'acorn', disc, t)
    expect(e.display_layout[0]).toBeNull(); expect(e.display_layout[3]).toBe('acorn')
    e = swapSlots(setSlot(e, 1, 'prism', disc, t), 1, 3, disc, t)
    expect(e.display_layout.slice(0, 4)).toEqual([null, 'acorn', null, 'prism']); expect(e.object_ids).toEqual(['acorn', 'prism'])
  })
  it('rejects undiscovered objects and restores a valid layout', () => {
    expect(setSlot(fresh(), 0, 'trilobite', disc, t).display_layout[0]).toBeNull()
    expect(sanitizeLayout(['acorn', 'acorn', 'trilobite'], disc).slice(0, 3)).toEqual(['acorn', null, null])
  })
  it('deletes an exhibition', () => {
    expect(deleteExhibition(createExhibition(emptySave(), 'a', t).save, 'a').exhibitions).toEqual([])
  })
})
