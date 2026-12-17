import { useParams } from 'react-router-dom'
import objects from '../../content/objects/objects.json'
import { ArtPlaceholder } from '../../components/ArtPlaceholder'
import { isDiscovered, type MuseumObject } from './logic'
import type { MuseumSave } from '../../lib/storage'
const all = objects as MuseumObject[]
export function ObjectDetail({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const { id = '' } = useParams()
  const o = all.find(x => x.id === id)
  if (!o || !isDiscovered(save, o.id)) return <section className="plate"><h2>Not in your collection yet</h2><p>This entry unlocks when you discover the object. <a href="#/discover">Go to the Discovery room</a></p></section>
  const related = o.related_object_ids.map(r => all.find(x => x.id === r)).filter((x): x is MuseumObject => !!x && isDiscovered(save, x.id))
  return <article>
    <h2>{o.name}</h2>
    <ArtPlaceholder assetId={o.image_asset_id} label={o.name} objectId={o.id} />
    <h3>About</h3><p>{o.description}</p>
    <h3>History</h3><p>{o.historical_information}</p>
    <h3>Interesting facts</h3><ul>{o.interesting_facts.map(f => <li key={f}>{f}</li>)}</ul>
    <h3>Discovery</h3><p>{o.discovery_condition} Rarity: {o.rarity}.</p>
    <h3>Curator notes</h3>
    <label>Your notes <textarea rows={4} style={{ display: 'block', width: '100%' }} value={save.curator_notes[o.id] ?? ''} onChange={e => update(s => ({ ...s, curator_notes: { ...s.curator_notes, [o.id]: e.target.value } }))} /></label>
    {related.length > 0 && <><h3>Related objects</h3><ul>{related.map(r => <li key={r.id}><a href={`#/object/${r.id}`}>{r.name}</a></li>)}</ul></>}
  </article>
}
