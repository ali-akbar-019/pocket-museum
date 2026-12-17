import { useState } from 'react'
import objects from '../../content/objects/objects.json'
import type { MuseumObject } from '../objects/logic'
import type { MuseumSave } from '../../lib/storage'
import { exportCollection } from './exportCollection'
import { addToCollection, createCollection, deleteCollection, removeFromCollection } from './customLogic'
const all = objects as MuseumObject[]
export function CustomCollections({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const [name, setName] = useState(''); const [confirm, setConfirm] = useState<string | null>(null)
  const found = all.filter(o => save.discovered_object_ids.includes(o.id))
  return <section style={{ marginTop: 32 }}>
    <h2>My collections</h2>
    <p><label>New collection name <input value={name} onChange={e => setName(e.target.value)} /></label>{' '}
      <button disabled={!name.trim()} onClick={() => { update(s => createCollection(s, 'col-' + Date.now().toString(36), name, new Date().toISOString())); setName('') }}>Create collection</button></p>
    {save.collections.length === 0 && <p>No custom collections yet. Make one to group favourites your own way.</p>}
    <ul className="grid">{save.collections.map(c => <li key={c.id} className="plate">
      <h3>{c.name}</h3>
      <ul>{c.object_ids.map(id => <li key={id}>{all.find(o => o.id === id)?.name} <button onClick={() => update(s => removeFromCollection(s, c.id, id))}>Remove</button></li>)}</ul>
      {c.object_ids.length === 0 && <p>Empty.</p>}
      <label>Add object <select value="" onChange={e => e.target.value && update(s => addToCollection(s, c.id, e.target.value))}>
        <option value="">Choose...</option>{found.filter(o => !c.object_ids.includes(o.id)).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
      <p><button disabled={c.object_ids.length === 0} onClick={() => { const url = URL.createObjectURL(new Blob([JSON.stringify(exportCollection(c, id => all.find(o => o.id === id)?.name ?? id), null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = `collection-${c.id}.json`; a.click(); URL.revokeObjectURL(url) }}>Export collection</button></p>
      <p>{confirm === c.id ? <><button onClick={() => { update(s => deleteCollection(s, c.id)); setConfirm(null) }}>Confirm delete</button> <button onClick={() => setConfirm(null)}>Keep it</button></>
        : <button onClick={() => setConfirm(c.id)}>Delete collection</button>}</p>
    </li>)}</ul>
  </section>
}
