import type { Exhibition, MuseumSave } from '../../lib/storage'
export const SLOT_COUNT = 6
export const THEMES = ['Mixed curiosities', 'Nature', 'Earth and stone', 'Little histories', 'Art and craft', 'Curious science', 'Unusual things']
export function createExhibition(s: MuseumSave, id: string, now: string): { save: MuseumSave; exhibition: Exhibition } {
  const exhibition: Exhibition = { id, name: 'Untitled exhibition', description: '', theme: THEMES[0], object_ids: [], display_layout: Array(SLOT_COUNT).fill(null), created_at: now, updated_at: now }
  return { save: { ...s, exhibitions: [...s.exhibitions, exhibition] }, exhibition }
}
/** Drops undiscovered or duplicate objects and pads/trims to SLOT_COUNT, so a bad layout never reaches the UI. */
export function sanitizeLayout(layout: (string | null)[], discovered: string[]): (string | null)[] {
  const seen = new Set<string>()
  const out = Array.from({ length: SLOT_COUNT }, (_, i) => {
    const id = layout[i] ?? null
    if (!id || !discovered.includes(id) || seen.has(id)) return null
    seen.add(id); return id
  })
  return out
}
const withLayout = (e: Exhibition, layout: (string | null)[], now: string): Exhibition => ({ ...e, display_layout: layout, object_ids: layout.filter((x): x is string => !!x), updated_at: now })
export function setSlot(e: Exhibition, index: number, objectId: string | null, discovered: string[], now: string): Exhibition {
  if (index < 0 || index >= SLOT_COUNT) return e
  if (objectId && !discovered.includes(objectId)) return e
  const layout = sanitizeLayout(e.display_layout, discovered).map(x => (x === objectId ? null : x))
  layout[index] = objectId
  return withLayout(e, layout, now)
}
export function swapSlots(e: Exhibition, a: number, b: number, discovered: string[], now: string): Exhibition {
  if (a < 0 || b < 0 || a >= SLOT_COUNT || b >= SLOT_COUNT) return e
  const layout = sanitizeLayout(e.display_layout, discovered); [layout[a], layout[b]] = [layout[b], layout[a]]
  return withLayout(e, layout, now)
}
export const updateExhibition = (s: MuseumSave, id: string, fn: (e: Exhibition) => Exhibition): MuseumSave => ({ ...s, exhibitions: s.exhibitions.map(e => (e.id === id ? fn(e) : e)) })
export const deleteExhibition = (s: MuseumSave, id: string): MuseumSave => ({ ...s, exhibitions: s.exhibitions.filter(e => e.id !== id) })
