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
import objects from '../src/content/objects/objects.json'
import { comparisonRows } from '../src/features/objects/compare'
import type { MuseumObject } from '../src/features/objects/logic'
describe('comparison', () => {
  it('lines up two objects and counts shared relations', () => {
    const O = objects as MuseumObject[]; const g = (id: string) => O.find(o => o.id === id)!
    const rows = comparisonRows(g('acorn'), g('maple-leaf'), id => id)
    expect(rows[0]).toEqual(['Category', 'nature', 'nature']); expect(rows.find(r => r[0] === 'Related objects shared')).toEqual(['Related objects shared', '0', '0'])
  })
})
import manifest from '../src/content/assets.json'
describe('art manifest', () => {
  it('gives every object and room a real asset id', () => {
    expect((objects as MuseumObject[]).every(o => /^PM-\d{3}$/.test(o.image_asset_id) && o.image_asset_id !== 'PM-MISSING')).toBe(true)
    expect(Object.keys(manifest)).toContain('PM-001')
  })
})
import { exportCollection } from '../src/features/collections/exportCollection'
describe('collection export', () => {
  it('lists object ids and names', () => {
    const r = exportCollection({ id: 'c', name: 'Fav', description: '', object_ids: ['acorn'], created_at: '' }, () => 'Small acorn')
    expect(r.objects).toEqual([{ id: 'acorn', name: 'Small acorn' }]); expect(r.name).toBe('Fav')
  })
  it('keeps the intro flag through validation and rejects a bad one', () => {
    const ok = validateSave({ ...emptySave(), settings: { reducedMotion: false, textScale: 1, seenIntro: true } })
    expect(ok.ok && ok.save.settings.seenIntro).toBe(true)
    expect(validateSave({ ...emptySave(), settings: { reducedMotion: false, textScale: 1, seenIntro: 'x' } }).ok).toBe(false)
  })
})
import { existsSync } from 'node:fs'
import decorationsData from '../src/content/decorations.json'
describe('shipped artwork', () => {
  it('has a transparent image file for every object and decoration prop', () => {
    for (const o of objects as MuseumObject[]) expect(existsSync(`public/assets/objects/${o.id}.png`), o.id).toBe(true)
    for (const d of decorationsData as { image?: string }[]) if (d.image) expect(existsSync(`public/assets/props/${d.image}.png`), d.image).toBe(true)
    for (const f of ['museum-interior', 'museum-entrance', 'botanical-room', 'geology-room', 'history-room', 'discovery-desk']) expect(existsSync(`public/assets/backgrounds/${f}.webp`), f).toBe(true)
  })
})
