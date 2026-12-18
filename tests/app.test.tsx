// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HashRouter } from 'react-router-dom'
import App from '../src/app/App'
const open = (hash: string) => { cleanup(); window.location.hash = hash; return render(<HashRouter><App /></HashRouter>) }
beforeEach(() => { localStorage.clear(); cleanup() })
describe('app flows', () => {
  it('discovers an object, keeps it after a reload, and lists it in collections', async () => {
    open('#/discover')
    await userEvent.click(screen.getByRole('button', { name: /open a sealed specimen box/i }))
    expect(await screen.findByText(/you found:/i)).toBeTruthy()
    open('#/collections')
    expect(screen.getByText(/1 of 30 discovered/i)).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('pocket-museum:save')!).discovered_object_ids).toHaveLength(1)
  })
  it('hides undiscovered object pages', () => {
    open('#/object/trilobite')
    expect(screen.getByText(/not in your collection yet/i)).toBeTruthy()
  })
  it('shows the curator welcome once and remembers it was dismissed', async () => {
    open('#/')
    await userEvent.click(screen.getByRole('button', { name: /thanks, i will take a look/i }))
    open('#/')
    expect(screen.queryByRole('button', { name: /thanks, i will take a look/i })).toBeNull()
  })
  it('creates an exhibition and keeps it after a reload', async () => {
    localStorage.setItem('pocket-museum:save', JSON.stringify({ schema_version: 1, discovered_object_ids: ['acorn'], collections: [], exhibitions: [], rooms: [], decorations: [], curator_notes: {}, settings: { reducedMotion: false, textScale: 1 } }))
    open('#/studio')
    await userEvent.click(screen.getByRole('button', { name: /new exhibition/i }))
    expect(await screen.findByText(/editing: untitled exhibition/i)).toBeTruthy()
    open('#/studio')
    expect(screen.getByText('Untitled exhibition')).toBeTruthy()
  })
  it('rejects a broken import and leaves the museum untouched', async () => {
    localStorage.setItem('pocket-museum:save', JSON.stringify({ schema_version: 1, discovered_object_ids: ['acorn'], collections: [], exhibitions: [], rooms: [], decorations: [], curator_notes: {}, settings: { reducedMotion: false, textScale: 1 } }))
    open('#/settings')
    const input = screen.getByLabelText(/import save/i) as HTMLInputElement
    const file = new File(['{"nope":true}'], 'bad.json', { type: 'application/json' }); (file as File & { text: () => Promise<string> }).text = async () => '{"nope":true}'
    fireEvent.change(input, { target: { files: [file] } })
    expect(await screen.findByText(/import rejected/i)).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('pocket-museum:save')!).discovered_object_ids).toEqual(['acorn'])
  })
})
describe('museum floor hotspots', () => {
  it('opens a cabinet from the picture and lets you put an object in it', async () => {
    localStorage.setItem('pocket-museum:save', JSON.stringify({ schema_version: 1, discovered_object_ids: ['acorn'], collections: [], exhibitions: [], rooms: [], decorations: [], curator_notes: {}, settings: { reducedMotion: false, textScale: 1 } }))
    open('#/museum')
    await userEvent.click(screen.getByRole('button', { name: /tall glass cabinet, 0 of 3 slots filled/i }))
    await new Promise(r => setTimeout(r, 10))
    const slot = document.getElementById('slot-main-tall-0') as HTMLSelectElement
    expect(document.activeElement).toBe(slot)
    await userEvent.selectOptions(slot, 'acorn')
    expect(screen.getByRole('button', { name: /tall glass cabinet, 1 of 3 slots filled/i })).toBeTruthy()
  })
})
