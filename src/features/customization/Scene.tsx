import decorations from '../../content/decorations.json'
import { ArtPlaceholder } from '../../components/ArtPlaceholder'
import type { MuseumSave } from '../../lib/storage'
import { currentFor, SLOT_LABELS, type Decoration } from './logic'
const all = decorations as Decoration[]
export function Scene({ save, assetId, label }: { save: MuseumSave; assetId: string; label: string }) {
  const wall = currentFor(save, all, 'wallpaper'); const floor = currentFor(save, all, 'floor')
  const extras = ['shelf', 'plant', 'lamp', 'frame'].map(s => currentFor(save, all, s)).filter((d): d is Decoration => !!d)
  return <figure style={{ margin: 0 }}>
    <div style={{ background: wall?.value, padding: 12, borderBottom: `24px solid ${floor?.value}` }}><ArtPlaceholder assetId={assetId} label={label} /></div>
    <figcaption><small>{wall?.name} walls, {floor?.name} floor{extras.length ? `, with ${extras.map(e => e.name.toLowerCase()).join(', ')}` : ''}.</small></figcaption>
  </figure>
}
export const slotLabel = (s: string) => SLOT_LABELS[s] ?? s
