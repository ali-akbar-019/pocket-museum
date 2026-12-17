import type { MuseumSave } from '../../lib/storage'
export const createCollection = (s: MuseumSave, id: string, name: string, now: string): MuseumSave => {
  const n = name.trim(); return n ? { ...s, collections: [...s.collections, { id, name: n, description: '', object_ids: [], created_at: now }] } : s
}
const edit = (s: MuseumSave, id: string, fn: (ids: string[]) => string[]): MuseumSave => ({ ...s, collections: s.collections.map(c => (c.id === id ? { ...c, object_ids: fn(c.object_ids) } : c)) })
export const addToCollection = (s: MuseumSave, id: string, objectId: string): MuseumSave =>
  s.discovered_object_ids.includes(objectId) ? edit(s, id, ids => (ids.includes(objectId) ? ids : [...ids, objectId])) : s
export const removeFromCollection = (s: MuseumSave, id: string, objectId: string) => edit(s, id, ids => ids.filter(x => x !== objectId))
export const deleteCollection = (s: MuseumSave, id: string): MuseumSave => ({ ...s, collections: s.collections.filter(c => c.id !== id) })
