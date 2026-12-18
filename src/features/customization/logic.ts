import type { MuseumSave } from '../../lib/storage'
export interface Decoration { id: string; name: string; slot: string; unlock_count: number; value?: string; image?: string }
export const SLOT_LABELS: Record<string, string> = { wallpaper: 'Wallpaper', floor: 'Floor', cabinet_style: 'Display cabinets', shelf: 'Shelves', plant: 'Decorative plants', lamp: 'Lamps', frame: 'Frames', rug: 'Rugs', clock: 'Clocks', furniture: 'Furniture' }
const REQUIRED = ['wallpaper', 'floor', 'cabinet_style']
export const isUnlocked = (d: Decoration, s: MuseumSave) => s.discovered_object_ids.length >= d.unlock_count
export const unlockText = (d: Decoration, s: MuseumSave) => `Find ${d.unlock_count - s.discovered_object_ids.length} more objects to unlock`
export function applyDecoration(s: MuseumSave, all: Decoration[], id: string): MuseumSave {
  const d = all.find(x => x.id === id)
  if (!d || !isUnlocked(d, s)) return s
  const slotIds = all.filter(x => x.slot === d.slot).map(x => x.id)
  return { ...s, decorations: [...s.decorations.filter(x => !slotIds.includes(x)), id] }
}
export function removeDecoration(s: MuseumSave, all: Decoration[], slot: string): MuseumSave {
  if (REQUIRED.includes(slot)) return s
  const ids = all.filter(x => x.slot === slot).map(x => x.id)
  return { ...s, decorations: s.decorations.filter(x => !ids.includes(x)) }
}
/** Chosen decoration for a slot; wallpaper, floor and cabinets fall back to their free default. */
export function currentFor(s: MuseumSave, all: Decoration[], slot: string): Decoration | undefined {
  const chosen = all.find(d => d.slot === slot && s.decorations.includes(d.id) && isUnlocked(d, s))
  return chosen ?? (REQUIRED.includes(slot) ? all.find(d => d.slot === slot && d.unlock_count === 0) : undefined)
}
