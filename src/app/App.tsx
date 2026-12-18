import { useEffect } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { ArtPlaceholder } from '../components/ArtPlaceholder'
import { Icon } from '../components/Icon'
import { useSave } from './useSave'
import type { MuseumSave } from '../lib/storage'
import { DiscoveryRoom } from '../features/discovery/DiscoveryRoom'
import { CollectionsPage } from '../features/collections/CollectionsPage'
import { ExhibitionStudio } from '../features/exhibitions/ExhibitionStudio'
import { MuseumFloor } from '../features/museum/MuseumFloor'
import { DecoratePage } from '../features/customization/DecoratePage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { VisitorMode } from '../features/museum/VisitorMode'
import { ComparePage } from '../features/objects/ComparePage'
import { ObjectDetail } from '../features/objects/ObjectDetail'

const NAV_ICONS: Record<string, string> = { '/museum': 'cabinet', '/collections': 'notebook', '/studio': 'frame', '/discover': 'magnifying-glass', '/decorate': 'palette' }
const pages = [['/', 'Entrance'], ['/museum', 'Museum floor'], ['/collections', 'Collections'], ['/studio', 'Exhibition studio'], ['/decorate', 'Decorate'], ['/compare', 'Compare'], ['/visit', 'Visitor mode'], ['/discover', 'Discovery room'], ['/settings', 'Settings']]

function Entrance({ save, available, update }: { save: MuseumSave; available: boolean; update: (f: (s: MuseumSave) => MuseumSave) => void }) {
  const returning = save.discovered_object_ids.length > 0
  return <section className="hero">
    <div>
      <h1>Pocket Museum</h1>
      <p>{returning ? 'Welcome back. Your cabinets are just as you left them.' : 'A little place for wonderful things. Find your first object and start your collection.'}</p>
      <a className="btn" href="#/discover">{returning ? 'Find something new' : 'Open the discovery room'}</a>
      {!available && <p role="alert">Storage is unavailable, so progress may not persist.</p>}
    </div>
    <div>
      <ArtPlaceholder assetId="PM-002" label="Museum entrance" />
      {!returning && !save.settings.seenIntro && <aside className="plate" style={{ marginTop: 16 }} aria-label="Welcome from the curator">
        <ArtPlaceholder assetId="PM-006" label="The museum curator" />
        <p>Hello, and welcome. I look after this little museum. Open a specimen box in the Discovery room to find your first object, and I will keep it safe for you.</p>
        <button onClick={() => update(s => ({ ...s, settings: { ...s.settings, seenIntro: true } }))}>Thanks, I will take a look</button>
      </aside>}
    </div>
  </section>
}
const Stub = ({ title, note }: { title: string; note: string }) => <section className="plate"><h2>{title}</h2><p>{note}</p></section>
export default function App() {
  const { save, available, update } = useSave()
  useEffect(() => { const r = document.documentElement; r.style.setProperty('--text-scale', String(save.settings.textScale)); r.dataset.reducedMotion = String(save.settings.reducedMotion) }, [save.settings])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Museum"><span className="brand">Pocket Museum</span>
      {pages.map(([to, label]) => <NavLink key={to} to={to} end>{NAV_ICONS[to] && <Icon name={NAV_ICONS[to]} size={20} />}{label}</NavLink>)}
    </nav>
    <main id="main"><Routes>
      <Route path="/" element={<Entrance save={save} available={available} update={update} />} />
      <Route path="/museum" element={<MuseumFloor save={save} update={update} />} />
      <Route path="/collections" element={<CollectionsPage save={save} update={update} />} />
      <Route path="/decorate" element={<DecoratePage save={save} update={update} />} />
      <Route path="/compare" element={<ComparePage save={save} />} />
      <Route path="/visit" element={<VisitorMode save={save} />} />
      <Route path="/studio" element={<ExhibitionStudio save={save} update={update} />} />
      <Route path="/discover" element={<DiscoveryRoom save={save} update={update} />
      } />
      <Route path="/object/:id" element={<ObjectDetail save={save} update={update} />} />
      <Route path="/settings" element={<SettingsPage save={save} update={update} available={available} />} />
    </Routes></main>
  </>
}
