import { NavLink, Route, Routes } from 'react-router-dom'
import cats from '../content/categories/categories.json'
import { ArtPlaceholder } from '../components/ArtPlaceholder'
import { localStorageService } from '../lib/storage'

const pages = [['/', 'Entrance'], ['/museum', 'Museum floor'], ['/collections', 'Collections'], ['/studio', 'Exhibition studio'], ['/discover', 'Discovery room'], ['/settings', 'Settings']]

function Entrance() {
  const { save, available } = localStorageService.load()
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
function Collections() {
  return <section><h2>Collections</h2><ul className="grid">{cats.map(c => <li key={c.id} className="plate"><h3>{c.name}</h3><p>{c.description}</p></li>)}</ul></section>
}

export default function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Museum"><span className="brand">Pocket Museum</span>
      {pages.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
    </nav>
    <main id="main"><Routes>
      <Route path="/" element={<Entrance />} />
      <Route path="/museum" element={<Stub title="Museum floor" note="Rooms and cabinets arrive in phase 2." />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/studio" element={<Stub title="Exhibition studio" note="Exhibition builder arrives in phase 4." />} />
      <Route path="/discover" element={<Stub title="Discovery room" note="Object discovery arrives in phase 3." />} />
      <Route path="/settings" element={<Stub title="Settings" note="Save export, import, and accessibility options arrive in phase 6." />} />
    </Routes></main>
  </>
}
