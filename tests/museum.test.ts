import { describe, it, expect } from 'vitest'
import { emptySave } from '../src/lib/storage'
import rooms from '../src/content/rooms/rooms.json'
import objects from '../src/content/objects/objects.json'
import { cabinetSlots, cabinetState, placeInCabinet, unlockProgress, type Room } from '../src/features/museum/logic'
import type { MuseumObject } from '../src/features/objects/logic'
const R = rooms as Room[]; const all = objects as MuseumObject[]
const s0 = { ...emptySave(), discovered_object_ids: ['acorn', 'maple-leaf', 'feather', 'amethyst'] }
describe('museum floor', () => {
  it('main hall is open; others unlock by category count', () => {
    expect(unlockProgress(R[0], all, s0).unlocked).toBe(true)
    expect(unlockProgress(R.find(r => r.id === 'botanical')!, all, s0)).toEqual({ have: 3, need: 3, unlocked: true })
    expect(unlockProgress(R.find(r => r.id === 'geology')!, all, s0).unlocked).toBe(false)
  })
  it('places objects, moves them, and refuses undiscovered ones', () => {
    let s = placeInCabinet(s0, R, 'main', 'main-tall', 0, 'acorn')
    s = placeInCabinet(s, R, 'botanical', 'bot-tall', 1, 'acorn')
    expect(cabinetSlots(s, 'main', R[0].cabinets[0])[0]).toBeNull()
    expect(cabinetSlots(s, 'botanical', R[1].cabinets[0])[1]).toBe('acorn')
    expect(placeInCabinet(s, R, 'main', 'main-tall', 0, 'trilobite')).toBe(s)
  })
  it('reports cabinet state', () => {
    expect(cabinetState([null, null])).toBe('empty'); expect(cabinetState(['a', null])).toBe('partially_filled'); expect(cabinetState(['a', 'b'])).toBe('complete')
  })
})
describe('hotspots', () => {
  it('keeps every cabinet hotspot inside the picture', () => {
    for (const r of R) for (const c of r.cabinets) { const h = c.hotspot; expect(h.x).toBeGreaterThanOrEqual(0); expect(h.y).toBeGreaterThanOrEqual(0); expect(h.x + h.w).toBeLessThanOrEqual(100); expect(h.y + h.h).toBeLessThanOrEqual(100) }
  })
})
