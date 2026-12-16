import { describe, it, expect } from 'vitest'
import { emptySave } from '../src/lib/storage'
import objects from '../src/content/objects/objects.json'
import { discoverObject, filterObjects, pickUndiscovered, progress, type MuseumObject } from '../src/features/objects/logic'
const all = objects as MuseumObject[]
describe('collection logic', () => {
  it('has 30+ objects across 6 categories with unique ids', () => {
    expect(all.length).toBeGreaterThanOrEqual(30)
    expect(new Set(all.map(o => o.id)).size).toBe(all.length)
    expect(new Set(all.map(o => o.category_id)).size).toBe(6)
  })
  it('does not duplicate discoveries', () => {
    const s = discoverObject(discoverObject(emptySave(), 'acorn'), 'acorn')
    expect(s.discovered_object_ids).toEqual(['acorn'])
  })
  it('never picks a discovered object', () => {
    const s = discoverObject(emptySave(), 'acorn')
    for (let i = 0; i < 50; i++) expect(pickUndiscovered(all, s)!.id).not.toBe('acorn')
  })
  it('search and filter only see discovered objects', () => {
    const s = discoverObject(discoverObject(emptySave(), 'acorn'), 'amethyst')
    expect(filterObjects(all, s, { query: 'nut' }).map(o => o.id)).toEqual(['acorn'])
    expect(filterObjects(all, s, { category: 'geology' }).map(o => o.id)).toEqual(['amethyst'])
    expect(filterObjects(all, s, { query: 'trilobite' })).toEqual([])
  })
  it('calculates progress from saved ids', () => {
    expect(progress(all, discoverObject(emptySave(), 'acorn'), 'nature')).toEqual({ found: 1, total: 8, remaining: 7 })
  })
})
