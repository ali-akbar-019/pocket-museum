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
  const [selected, setSelected] = useState<string | null>(null)
  const goTo = (cabId: string) => { setSelected(cabId); setTimeout(() => document.getElementById(`slot-${cabId}-0`)?.focus(), 0) }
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
    <Scene save={save} assetId={room.background_asset_id} label={room.name}>
      {room.cabinets.map(c => { const sl = cabinetSlots(save, room.id, c); const hs = c.hotspot
        return <button key={c.id} onClick={() => goTo(c.id)} aria-label={`${c.name}, ${sl.filter(Boolean).length} of ${c.slots} slots filled. Open its slots`}
          style={{ position: 'absolute', left: `${hs.x}%`, top: `${hs.y}%`, width: `${hs.w}%`, height: `${hs.h}%`, background: c.id === selected ? 'rgba(213,182,111,.25)' : 'transparent', border: c.id === selected ? '2px solid var(--mustard)' : '2px dashed rgba(57,55,47,.35)', borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 2, overflow: 'hidden', padding: 2 }}>
          {sl.filter((x): x is string => !!x).map(id => <img key={id} src={`${import.meta.env.BASE_URL}assets/objects/${id}.png`} alt="" style={{ height: '34%', maxWidth: '30%', objectFit: 'contain' }} onError={e => { e.currentTarget.style.display = 'none' }} />)}
        </button> })}
    </Scene>
    <p><small>Tap a dashed cabinet in the picture to choose what goes inside it.</small></p>
    {shown.length === 0 && <p>Your cabinets are empty. Discover objects, then choose what goes on show.</p>}
    <ul className="grid">{room.cabinets.map(c => { const slots = cabinetSlots(save, room.id, c); const st = cabinetState(slots)
      return <li key={c.id} className="plate" style={c.id === selected ? { outline: '3px solid var(--mustard)' } : undefined}>
        <img src={`${import.meta.env.BASE_URL}assets/props/cabinet-${c.kind}.png`} alt="" style={{ height: 120, width: 'auto', display: 'block' }} onError={e => { e.currentTarget.style.display = 'none' }} />
        <h3>{c.name}</h3><p>Status: {st.replace('_', ' ')} ({slots.filter(Boolean).length}/{c.slots})</p>
        {slots.map((id, i) => <p key={i}>
          <label>Slot {i + 1}{id && <> (<a href={`#/object/${id}`}>{nameOf(id)}</a>)</>}{' '}
            <select id={`slot-${c.id}-${i}`} value={id ?? ''} onChange={e => update(s => placeInCabinet(s, rooms, room.id, c.id, i, e.target.value || null))}>
              <option value="">Empty</option>{shown.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></label></p>)}
      </li> })}</ul>
  </section>
}
