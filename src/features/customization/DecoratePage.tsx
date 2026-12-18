import { useState } from 'react'
import decorations from '../../content/decorations.json'
import type { MuseumSave } from '../../lib/storage'
import { Scene } from './Scene'
import { applyDecoration, isUnlocked, removeDecoration, SLOT_LABELS, unlockText, type Decoration } from './logic'
const all = decorations as Decoration[]
export function DecoratePage({ save, update }: { save: MuseumSave; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const [preview, setPreview] = useState<string | null>(null)
  const shown = preview ? applyDecoration(save, all, preview) : save
  return <section>
    <h2>Decorate the museum</h2>
    <Scene save={shown} assetId="PM-001" label="Main hall" />
    <p aria-live="polite">{preview ? `Previewing ${all.find(d => d.id === preview)?.name}. Apply it to keep it.` : 'Choose an item to preview it.'}</p>
    {Object.keys(SLOT_LABELS).map(slot => <fieldset key={slot} className="plate" style={{ margin: '12px 0' }}>
      <legend>{SLOT_LABELS[slot]}</legend>
      <ul className="grid">{all.filter(d => d.slot === slot).map(d => { const open = isUnlocked(d, save); const on = save.decorations.includes(d.id)
        return <li key={d.id}>
          {d.image && <img src={`${import.meta.env.BASE_URL}assets/props/${d.image}.png`} alt="" style={{ height: 56, width: 'auto', display: 'block' }} onError={ev => { ev.currentTarget.style.display = 'none' }} />}
          <strong>{d.name}</strong>{on && ' (in use)'}
          {!open && <p>Locked. {unlockText(d, save)}.</p>}
          {open && <p><button onClick={() => setPreview(d.id)}>Preview</button>{' '}
            <button onClick={() => { update(s => applyDecoration(s, all, d.id)); setPreview(null) }}>Apply</button></p>}
        </li> })}</ul>
      {!['wallpaper', 'floor', 'cabinet_style'].includes(slot) && <button onClick={() => { update(s => removeDecoration(s, all, slot)); setPreview(null) }}>Remove {SLOT_LABELS[slot].toLowerCase()}</button>}
    </fieldset>)}
  </section>
}
