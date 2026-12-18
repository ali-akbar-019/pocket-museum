import { useState } from 'react'
import objects from '../../content/objects/objects.json'
import cats from '../../content/categories/categories.json'
import { filterObjects, progress, type MuseumObject, type SortKey } from '../objects/logic'
import { Icon, CATEGORY_ICONS } from '../../components/Icon'
import { reached } from '../customization/milestones'
import { CustomCollections } from './CustomCollections'
import type { MuseumSave } from '../../lib/storage'
const all = objects as MuseumObject[]
export function CollectionsPage({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const [query, setQuery] = useState(''); const [category, setCategory] = useState(''); const [sort, setSort] = useState<SortKey>('name')
  const list = filterObjects(all, save, { query, category: category || undefined, sort })
  const p = progress(all, save)
  return <section>
    <h2>Collections</h2>
    <p>{p.found} of {p.total} discovered, {p.remaining} still to find.</p>
    {reached(all, save, cats).length > 0 && <p><strong>Milestones:</strong> {reached(all, save, cats).map(m => m.label).join('; ')}.</p>}
    <ul style={{ display: 'flex', gap: 16, flexWrap: 'wrap', padding: 0, listStyle: 'none' }}>{cats.map(c => { const cp = progress(all, save, c.id); return <li key={c.id}><Icon name={CATEGORY_ICONS[c.id]} />{c.name}: {cp.found}/{cp.total}</li> })}</ul>
    <div role="search" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
      <label>Search <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <label>Category <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {cats.map(c => { const cp = progress(all, save, c.id); return <option key={c.id} value={c.id}>{c.name} ({cp.found}/{cp.total})</option> })}
      </select></label>
      <label>Sort <select value={sort} onChange={e => setSort(e.target.value as SortKey)}><option value="name">Name</option><option value="discovered">Discovery order</option></select></label>
    </div>
    {list.length === 0 && <p>{p.found === 0 ? 'Nothing here yet. Open a specimen box in the Discovery room.' : 'No discovered objects match. Try another search or category.'}</p>}
    <ul className="grid">
      {list.map(o => <li key={o.id} className="plate"><h3><a href={`#/object/${o.id}`}>{o.name}</a></h3><p>{o.description}</p></li>)}
      {!query && list.length > 0 && Array.from({ length: Math.min(p.remaining, 3) }, (_, i) => <li key={i} className="plate" style={{ opacity: .6 }}><h3>Undiscovered</h3><p>Still waiting to be found.</p></li>)}
    </ul>
    <CustomCollections save={save} update={update} />
  </section>
}
