import type { Collection } from '../../lib/storage'
export function exportCollection(c: Collection, nameOf: (id: string) => string) {
  return { pocket_museum_collection: 1, name: c.name, description: c.description, objects: c.object_ids.map(id => ({ id, name: nameOf(id) })) }
}
