import { useState } from 'react'
import objects from '../../content/objects/objects.json'
import type { MuseumObject } from '../objects/logic'
import type { MuseumSave } from '../../lib/storage'
import { SLOT_COUNT, THEMES, createExhibition, deleteExhibition, sanitizeLayout, setSlot, swapSlots, updateExhibition } from './logic'
const all = objects as MuseumObject[]
type Update = (f: (s: MuseumSave) => MuseumSave) => void
export function ExhibitionStudio({ save, update }: { save: MuseumSave; update: Update }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [confirming, setConfirming] = useState(false)
  const ex = save.exhibitions.find(e => e.id === selected) ?? null
  const disc = save.discovered_object_ids
  const now = () => new Date().toISOString()
  const create = () => { const id = 'ex-' + Date.now().toString(36); update(s => createExhibition(s, id, now()).save); setSelected(id) }
  const edit = (fn: Parameters<typeof updateExhibition>[2]) => ex && update(s => updateExhibition(s, ex.id, fn))
  const layout = ex ? sanitizeLayout(ex.display_layout, disc) : []
  const name = (id: string | null) => all.find(o => o.id === id)?.name ?? ''
  return <section>
    <h2>Exhibition studio</h2>
    <button className="btn" onClick={create}>New exhibition</button>
    {save.exhibitions.length === 0 && <p>No exhibitions yet. Start one and arrange up to {SLOT_COUNT} objects.</p>}
    <ul className="grid">{save.exhibitions.map(e => <li key={e.id} className="plate">
      <h3>{e.name}</h3><p>{e.object_ids.length} of {SLOT_COUNT} slots filled</p>
      <button onClick={() => { setSelected(e.id); setConfirming(false) }} aria-pressed={e.id === selected}>Edit</button>
    </li>)}</ul>
    {ex && <div className="plate">
      <h3>Editing: {ex.name}</h3>
      <p><label>Title <input value={ex.name} onChange={v => edit(e => ({ ...e, name: v.target.value, updated_at: now() }))} /></label></p>
      <p><label>Theme <select value={ex.theme} onChange={v => edit(e => ({ ...e, theme: v.target.value, updated_at: now() }))}>{THEMES.map(t => <option key={t}>{t}</option>)}</select></label></p>
      <p><label>Description <textarea rows={3} style={{ display: 'block', width: '100%' }} value={ex.description} onChange={v => edit(e => ({ ...e, description: v.target.value, updated_at: now() }))} /></label></p>
      {disc.length === 0 && <p>Discover some objects first, then you can place them here.</p>}
      <ol className="grid">{layout.map((id, i) => <li key={i} className="plate">
        <strong>Slot {i + 1}: {id ? name(id) : 'empty'}</strong>
        <p><label>Object <select value={id ?? ''} onChange={v => edit(e => setSlot(e, i, v.target.value || null, disc, now()))}>
          <option value="">Empty</option>
          {all.filter(o => disc.includes(o.id)).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select></label></p>
        <button disabled={i === 0} onClick={() => edit(e => swapSlots(e, i, i - 1, disc, now()))}>Move earlier</button>{' '}
        <button disabled={i === SLOT_COUNT - 1} onClick={() => edit(e => swapSlots(e, i, i + 1, disc, now()))}>Move later</button>
      </li>)}</ol>
      <p>Changes save automatically.</p>
      {!confirming ? <button onClick={() => setConfirming(true)}>Delete exhibition</button>
        : <><button onClick={() => { update(s => deleteExhibition(s, ex.id)); setSelected(null); setConfirming(false) }}>Confirm delete</button>{' '}<button onClick={() => setConfirming(false)}>Keep it</button></>}
    </div>}
  </section>
}
