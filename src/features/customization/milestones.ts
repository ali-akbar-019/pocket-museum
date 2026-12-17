import type { MuseumSave } from '../../lib/storage'
import { progress, type MuseumObject } from '../objects/logic'
export interface Milestone { id: string; label: string }
export function reached(all: MuseumObject[], s: MuseumSave, categories: { id: string; name: string }[]): Milestone[] {
  const out: Milestone[] = []
  const total = progress(all, s).found
  for (const n of [1, 5, 10, 20, all.length]) if (total >= n) out.push({ id: `total-${n}`, label: n === all.length ? `Complete catalog: all ${n} objects` : `${n} object${n === 1 ? '' : 's'} discovered` })
  for (const c of categories) { const p = progress(all, s, c.id); if (p.total > 0 && p.remaining === 0) out.push({ id: `cat-${c.id}`, label: `${c.name} complete` }) }
  return out
}
export const newlyReached = (before: Milestone[], after: Milestone[]) => after.filter(a => !before.some(b => b.id === a.id))
