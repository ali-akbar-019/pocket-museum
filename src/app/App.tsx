import { useEffect } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { ArtPlaceholder } from '../components/ArtPlaceholder'
import { useSave } from './useSave'
import { DiscoveryRoom } from '../features/discovery/DiscoveryRoom'
import { CollectionsPage } from '../features/collections/CollectionsPage'
import { ExhibitionStudio } from '../features/exhibitions/ExhibitionStudio'
import { MuseumFloor } from '../features/museum/MuseumFloor'
import { DecoratePage } from '../features/customization/DecoratePage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { VisitorMode } from '../features/museum/VisitorMode'
import { ComparePage } from '../features/objects/ComparePage'
import { ObjectDetail } from '../features/objects/ObjectDetail'

const pages = [['/', 'Entrance'], ['/museum', 'Museum floor'], ['/collections', 'Collections'], ['/studio', 'Exhibition studio'], ['/decorate', 'Decorate'], ['/compare', 'Compare'], ['/visit', 'Visitor mode'], ['/discover', 'Discovery room'], ['/settings', 'Settings']]

function Entrance({ save, available }: { save: { discovered_object_ids: string[] }; available: boolean }) {
  const returning = save.discovered_object_ids.length > 0
  return <section className="hero">
    <div>
      <h1>Pocket Museum</h1>
      <p>{returning ? 'Welcome back. Your cabinets are just as you left them.' : 'A little place for wonderful things. Find your first object and start your collection.'}</p>
      <a className="btn" href="#/discover">{returning ? 'Find something new' : 'Open the discovery room'}</a>
      {!available && <p role="alert">Storage is unavailable, so progress may not persist.</p>}
    </div>
    <ArtPlaceholder assetId="PM-002" label="Museum entrance" />
  </section>
}
const Stub = ({ title, note }: { title: string; note: string }) => <section className="plate"><h2>{title}</h2><p>{note}</p></section>
export default function App() {
  const { save, available, update } = useSave()
  useEffect(() => { const r = document.documentElement; r.style.setProperty('--text-scale', String(save.settings.textScale)); r.dataset.reducedMotion = String(save.settings.reducedMotion) }, [save.settings])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Museum"><span className="brand">Pocket Museum</span>
      {pages.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
    </nav>
    <main id="main"><Routes>
      <Route path="/" element={<Entrance save={save} available={available} />} />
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
