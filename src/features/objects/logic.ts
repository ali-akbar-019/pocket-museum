import type { MuseumSave } from '../../lib/storage'
export interface MuseumObject { id: string; name: string; category_id: string; description: string; historical_information: string; interesting_facts: string[]; rarity: string; image_asset_id: string; related_object_ids: string[]; discovery_condition: string }
export type SortKey = 'name' | 'discovered'
export const isDiscovered = (s: MuseumSave, id: string) => s.discovered_object_ids.includes(id)
export function discoverObject(s: MuseumSave, id: string): MuseumSave {
  return isDiscovered(s, id) ? s : { ...s, discovered_object_ids: [...s.discovered_object_ids, id] }
}
export function pickUndiscovered(all: MuseumObject[], s: MuseumSave, rng: () => number = Math.random): MuseumObject | null {
  const left = all.filter(o => !isDiscovered(s, o.id))
  return left.length ? left[Math.floor(rng() * left.length)] : null
}
/** Searches only discovered objects so undiscovered names are never revealed. */
export function filterObjects(all: MuseumObject[], s: MuseumSave, o: { category?: string; query?: string; sort?: SortKey }): MuseumObject[] {
  const q = (o.query ?? '').trim().toLowerCase()
  let list = all.filter(x => isDiscovered(s, x.id) && (!o.category || x.category_id === o.category) && (!q || (x.name + ' ' + x.description).toLowerCase().includes(q)))
  if (o.sort === 'discovered') list = [...list].sort((a, b) => s.discovered_object_ids.indexOf(a.id) - s.discovered_object_ids.indexOf(b.id))
  else list = [...list].sort((a, b) => a.name.localeCompare(b.name))
  return list
}
export function progress(all: MuseumObject[], s: MuseumSave, categoryId?: string) {
  const pool = categoryId ? all.filter(o => o.category_id === categoryId) : all
  const found = pool.filter(o => isDiscovered(s, o.id)).length
  return { found, total: pool.length, remaining: pool.length - found }
}
