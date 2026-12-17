import { useState } from 'react'
import { emptySave, type MuseumSave } from '../../lib/storage'
import { validateSave } from '../../lib/storage/validate'
type Update = (f: (s: MuseumSave) => MuseumSave) => void
export function SettingsPage({ save, update, available }: { save: MuseumSave; update: Update; available: boolean }) {
  const [msg, setMsg] = useState(''); const [pending, setPending] = useState<MuseumSave | null>(null); const [resetting, setResetting] = useState(false)
  const set = (patch: Partial<MuseumSave['settings']>) => update(s => ({ ...s, settings: { ...s.settings, ...patch } }))
  const exportSave = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a'); a.href = url; a.download = `pocket-museum-save-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url)
    setMsg('Save exported.')
  }
  const pick = async (f: File | undefined) => {
    setPending(null); if (!f) return
    try {
      const r = validateSave(JSON.parse(await f.text()))
      if (r.ok) { setPending(r.save); setMsg('') } else setMsg(`Import rejected: ${r.error} Your current museum is unchanged.`)
    } catch { setMsg('Import rejected: the file is not valid JSON. Your current museum is unchanged.') }
  }
  return <section>
    <h2>Museum settings</h2>
    {!available && <p role="alert">Storage is unavailable, so progress may not persist. Use Export save to keep a copy.</p>}
    <fieldset className="plate"><legend>Comfort</legend>
      <p><label><input type="checkbox" checked={save.settings.reducedMotion} onChange={e => set({ reducedMotion: e.target.checked })} /> Reduce motion</label></p>
      <p><label>Text size <select value={save.settings.textScale} onChange={e => set({ textScale: Number(e.target.value) })}>
        <option value={1}>Standard</option><option value={1.15}>Large</option><option value={1.3}>Extra large</option></select></label></p>
    </fieldset>
    <fieldset className="plate" style={{ marginTop: 16 }}><legend>Save data</legend>
      <p><button onClick={exportSave}>Export save</button></p>
      <p><label>Import save <input type="file" accept="application/json,.json" onChange={e => { void pick(e.target.files?.[0]); e.target.value = '' }} /></label></p>
      {pending && <p>This file holds {pending.discovered_object_ids.length} discovered objects and {pending.exhibitions.length} exhibitions. Importing replaces your current museum.{' '}
        <button onClick={() => { update(() => pending); setPending(null); setMsg('Save imported.') }}>Replace my museum</button>{' '}<button onClick={() => setPending(null)}>Cancel</button></p>}
      <p role="status">{msg}</p>
    </fieldset>
    <fieldset className="plate" style={{ marginTop: 16 }}><legend>Reset progress</legend>
      <p>Removes discoveries, collections, exhibitions and decorations. Export a save first if you might want them back.</p>
      {!resetting ? <button onClick={() => setResetting(true)}>Reset progress</button>
        : <><button onClick={() => { update(s => ({ ...emptySave(), settings: s.settings })); setResetting(false); setMsg('Progress reset.') }}>Yes, reset everything</button>{' '}<button onClick={() => setResetting(false)}>Keep my museum</button></>}
    </fieldset>
  </section>
}
