import decorations from '../../content/decorations.json'
import { ArtPlaceholder } from '../../components/ArtPlaceholder'
import type { MuseumSave } from '../../lib/storage'
import { currentFor, isUnlocked, SLOT_LABELS, type Decoration } from './logic'
const all = decorations as Decoration[]
export function Scene({ save, assetId, label, children }: { save: MuseumSave; assetId: string; label: string; children?: React.ReactNode }) {
  const chosenFurniture = all.filter(d => d.slot === 'furniture' && save.decorations.includes(d.id) && isUnlocked(d, save))
  const wall = currentFor(save, all, 'wallpaper'); const floor = currentFor(save, all, 'floor')
  const extras0 = ['shelf', 'plant', 'lamp', 'frame', 'rug', 'clock', 'furniture'].map(s => currentFor(save, all, s)).filter((d): d is Decoration => !!d)
  const extras = [...extras0.filter(e => e.slot !== 'furniture'), ...chosenFurniture]
  return <figure style={{ margin: 0 }}>
    <div style={{ background: wall?.value, padding: 12, borderBottom: `24px solid ${floor?.value}` }}><div style={{ position: 'relative' }}><ArtPlaceholder assetId={assetId} label={label} />{children}</div></div>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end', padding: '8px 0' }}>{extras.filter(e => e.image).map(e => <img key={e.id} src={`${import.meta.env.BASE_URL}assets/props/${e.image}.png`} alt={e.name} style={{ height: 72, width: 'auto' }} onError={ev => { ev.currentTarget.style.display = 'none' }} />)}</div>
    <figcaption><small>{wall?.name} walls, {floor?.name} floor{extras.length ? `, with ${extras.map(e => e.name.toLowerCase()).join(', ')}` : ''}.</small></figcaption>
  </figure>
}
export const slotLabel = (s: string) => SLOT_LABELS[s] ?? s
