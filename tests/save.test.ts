import { describe, it, expect } from 'vitest'
import { emptySave } from '../src/lib/storage'
import { validateSave } from '../src/lib/storage/validate'
import { addToCollection, createCollection, deleteCollection, removeFromCollection } from '../src/features/collections/customLogic'
describe('save validation', () => {
  it('round-trips a save through JSON', () => {
    const s = { ...emptySave(), discovered_object_ids: ['acorn'], curator_notes: { acorn: 'nice' } }
    const r = validateSave(JSON.parse(JSON.stringify(s))); expect(r.ok && r.save).toEqual(s)
  })
  it.each([[null], ['x'], [{}], [{ ...emptySave(), schema_version: 99 }], [{ ...emptySave(), discovered_object_ids: [1] }], [{ ...emptySave(), settings: { reducedMotion: 'y', textScale: 1 } }], [{ ...emptySave(), exhibitions: [{ id: 1 }] }]])('rejects invalid input %#', input => {
    expect(validateSave(input).ok).toBe(false)
  })
  it('removes duplicate discovered ids', () => {
    const r = validateSave({ ...emptySave(), discovered_object_ids: ['a', 'a'] }); expect(r.ok && r.save.discovered_object_ids).toEqual(['a'])
  })
})
describe('custom collections', () => {
  const t = '2026-12-15T00:00:00Z'; const base = { ...emptySave(), discovered_object_ids: ['acorn'] }
  it('creates, adds without duplicates, rejects undiscovered, removes and deletes', () => {
    expect(createCollection(base, 'c', '  ', t)).toBe(base)
    let s = createCollection(base, 'c', 'Favourites', t)
    s = addToCollection(addToCollection(s, 'c', 'acorn'), 'c', 'acorn'); expect(s.collections[0].object_ids).toEqual(['acorn'])
    expect(addToCollection(s, 'c', 'trilobite')).toBe(s)
    expect(removeFromCollection(s, 'c', 'acorn').collections[0].object_ids).toEqual([])
    expect(deleteCollection(s, 'c').collections).toEqual([])
  })
})
