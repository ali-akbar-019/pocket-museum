import { useState } from 'react'
import objects from '../../content/objects/objects.json'
import cats from '../../content/categories/categories.json'
import type { MuseumSave } from '../../lib/storage'
import { comparisonRows } from './compare'
import type { MuseumObject } from './logic'
const all = objects as MuseumObject[]
export function ComparePage({ save }: { save: MuseumSave }) {
  const found = all.filter(o => save.discovered_object_ids.includes(o.id))
  const [a, setA] = useState(''); const [b, setB] = useState('')
  const oa = found.find(o => o.id === a); const ob = found.find(o => o.id === b)
  const pick = (label: string, v: string, set: (s: string) => void) => <label>{label} <select value={v} onChange={e => set(e.target.value)}>
    <option value="">Choose...</option>{found.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
  return <section>
    <h2>Compare objects</h2>
    {found.length < 2 ? <p>Discover at least two objects to compare them.</p> : <>
      <p>{pick('First object', a, setA)} {pick('Second object', b, setB)}</p>
      {oa && ob && (oa.id === ob.id ? <p>Choose two different objects.</p> : <div style={{ overflowX: 'auto' }}><table className="plate" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <caption>Comparing {oa.name} and {ob.name}</caption>
        <thead><tr><th scope="col">Detail</th><th scope="col">{oa.name}</th><th scope="col">{ob.name}</th></tr></thead>
        <tbody>{comparisonRows(oa, ob, id => cats.find(c => c.id === id)?.name ?? id).map(([k, x, y]) => <tr key={k}><th scope="row" style={{ textAlign: 'left', verticalAlign: 'top' }}>{k}</th><td>{x}</td><td>{y}</td></tr>)}</tbody>
      </table></div>)}
    </>}
  </section>
}
