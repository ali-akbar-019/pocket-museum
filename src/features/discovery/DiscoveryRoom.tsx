import { useState } from 'react'
import objects from '../../content/objects/objects.json'
import cats from '../../content/categories/categories.json'
import { ArtPlaceholder } from '../../components/ArtPlaceholder'
import { discoverObject, pickUndiscovered, progress, type MuseumObject } from '../objects/logic'
import { newlyReached, reached, type Milestone } from '../customization/milestones'
import type { MuseumSave } from '../../lib/storage'
const all = objects as MuseumObject[]
export function DiscoveryRoom({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const [found, setFound] = useState<MuseumObject | null>(null)
  const [celebrate, setCelebrate] = useState<Milestone[]>([])
  const p = progress(all, save)
  const open = () => {
    const o = pickUndiscovered(all, save)
    if (!o) return
    const next = discoverObject(save, o.id)
    update(s => discoverObject(s, o.id)); setFound(o)
    setCelebrate(newlyReached(reached(all, save, cats), reached(all, next, cats)))
  }
  return <section>
    <h2>Discovery room</h2>
    <p>{p.found} of {p.total} objects found.</p>
    {p.remaining === 0 ? <p>You have found everything in the catalog. More packs may come later.</p>
      : <button className="btn" onClick={open}>Open a sealed specimen box</button>}
    <div aria-live="polite">{found && <article key={found.id} className="plate reveal" style={{ marginTop: 16 }}>
      <h3>You found: {found.name}</h3>
      <ArtPlaceholder assetId={found.image_asset_id} label={found.name} objectId={found.id} />
      <p>{found.description}</p>
      <p><small>{cats.find(c => c.id === found.category_id)?.name}, {found.rarity}</small></p>
      <a href={`#/object/${found.id}`}>Read its full entry</a>
      {celebrate.map(m => <p key={m.id}><strong>Milestone: {m.label}.</strong></p>)}
    </article>}</div>
  </section>
}
