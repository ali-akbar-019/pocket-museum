export function ArtPlaceholder({ assetId, label }: { assetId: string; label: string }) {
  return <div className="placeholder" role="img" aria-label={`Placeholder for ${label}`}><span>{label}<br /><small>{assetId} awaiting artwork</small></span></div>
}
