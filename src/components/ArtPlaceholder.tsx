import { useState } from 'react'
import assets from '../content/assets.json'
const manifest = assets as Record<string, { name: string; file: string }>
/** Shows real artwork when the file exists, otherwise a labelled placeholder. Object art lives at assets/objects/<object-id>.png. */
export function ArtPlaceholder({ assetId, label, objectId }: { assetId: string; label: string; objectId?: string }) {
  const [failed, setFailed] = useState(false)
  const file = objectId ? `objects/${objectId}.png` : manifest[assetId]?.file
  if (file && !failed) return <img src={`${import.meta.env.BASE_URL}assets/${file}`} alt={label} onError={() => setFailed(true)} style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
  return <div className="placeholder" role="img" aria-label={`Placeholder for ${label}`}><span>{label}<br /><small>{assetId} awaiting artwork</small></span></div>
}
