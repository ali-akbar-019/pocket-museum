import { useState } from 'react'
import roomsData from '../../content/rooms/rooms.json'
import objects from '../../content/objects/objects.json'
import { Scene } from '../customization/Scene'
import type { MuseumObject } from '../objects/logic'
import type { MuseumSave } from '../../lib/storage'
import { cabinetSlots, cabinetState, placeInCabinet, unlockProgress, type Room } from './logic'
const rooms = roomsData as Room[]; const all = objects as MuseumObject[]
export function MuseumFloor({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const [roomId, setRoomId] = useState('main')
  const room = rooms.find(r => r.id === roomId)!
  const shown = all.filter(o => save.discovered_object_ids.includes(o.id))
  const nameOf = (id: string | null) => all.find(o => o.id === id)?.name
  return <section>
    <h2>Museum floor</h2>
    <nav aria-label="Rooms"><ul style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 0, listStyle: 'none' }}>
      {rooms.map(r => { const u = unlockProgress(r, all, save); return <li key={r.id}>
        <button aria-pressed={r.id === roomId} disabled={!u.unlocked} onClick={() => setRoomId(r.id)}>
          {r.name}{!u.unlocked && ` (locked: find ${u.need - u.have} more ${r.unlock!.category} objects)`}</button></li> })}
    </ul></nav>
    <Scene save={save} assetId={room.background_asset_id} label={room.name} />
    {shown.length === 0 && <p>Your cabinets are empty. Discover objects, then choose what goes on show.</p>}
    <ul className="grid">{room.cabinets.map(c => { const slots = cabinetSlots(save, room.id, c); const st = cabinetState(slots)
      return <li key={c.id} className="plate">
        <img src={`${import.meta.env.BASE_URL}assets/props/cabinet-${c.kind}.png`} alt="" style={{ height: 120, width: 'auto', display: 'block' }} onError={e => { e.currentTarget.style.display = 'none' }} />
        <h3>{c.name}</h3><p>Status: {st.replace('_', ' ')} ({slots.filter(Boolean).length}/{c.slots})</p>
        {slots.map((id, i) => <p key={i}>
          <label>Slot {i + 1}{id && <> (<a href={`#/object/${id}`}>{nameOf(id)}</a>)</>}{' '}
            <select value={id ?? ''} onChange={e => update(s => placeInCabinet(s, rooms, room.id, c.id, i, e.target.value || null))}>
              <option value="">Empty</option>{shown.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></label></p>)}
      </li> })}</ul>
  </section>
}
