import { useState } from 'react'
import roomsData from '../../content/rooms/rooms.json'
import objects from '../../content/objects/objects.json'
import { Scene } from '../customization/Scene'
import type { MuseumObject } from '../objects/logic'
import type { MuseumSave } from '../../lib/storage'
import { cabinetSlots, unlockProgress, type Room } from './logic'
const rooms = roomsData as Room[]; const all = objects as MuseumObject[]
/** Read-only tour: no editing controls, only inspection. */
export function VisitorMode({ save }: { save: MuseumSave }) {
  const [id, setId] = useState<string | null>(null)
  const open = rooms.filter(r => unlockProgress(r, all, save).unlocked)
  const sel = all.find(o => o.id === id && save.discovered_object_ids.includes(o.id))
  const inspect = (oid: string) => { const o = all.find(x => x.id === oid)!; return <li key={oid}><button onClick={() => setId(oid)} aria-pressed={oid === id}>{o.name}</button></li> }
  const anyOnShow = open.some(r => r.cabinets.some(c => cabinetSlots(save, r.id, c).some(Boolean))) || save.exhibitions.some(e => e.object_ids.length)
  return <section>
    <h2>Visitor mode</h2>
    <p>A quiet walk through the museum. Nothing here can be changed.</p>
    {!anyOnShow && <p>Nothing is on show yet. Place objects in cabinets or build an exhibition, then come back to visit.</p>}
    {open.map(r => { const shown = r.cabinets.flatMap(c => cabinetSlots(save, r.id, c)).filter((x): x is string => !!x)
      return shown.length > 0 && <article key={r.id} className="plate" style={{ margin: '16px 0' }}>
        <h3>{r.name}</h3><Scene save={save} assetId={r.background_asset_id} label={r.name} />
        <ul>{shown.map(inspect)}</ul></article> })}
    {save.exhibitions.filter(e => e.object_ids.length > 0).map(e => <article key={e.id} className="plate" style={{ margin: '16px 0' }}>
      <h3>{e.name}</h3><p><small>{e.theme}</small></p>{e.description && <p>{e.description}</p>}<ol>{e.object_ids.map(inspect)}</ol></article>)}
    <div aria-live="polite">{sel && <article className="plate"><h3>{sel.name}</h3><p>{sel.description}</p><p>{sel.historical_information}</p>
      <ul>{sel.interesting_facts.map(f => <li key={f}>{f}</li>)}</ul>
      {save.curator_notes[sel.id] && <p><strong>Curator's note:</strong> {save.curator_notes[sel.id]}</p>}</article>}</div>
  </section>
}
