import type { MuseumSave, RoomState } from '../../lib/storage'
import type { MuseumObject } from '../objects/logic'
export interface Cabinet { id: string; name: string; kind: string; slots: number; hotspot: { x: number; y: number; w: number; h: number } }
export interface Room { id: string; name: string; background_asset_id: string; unlock: { category: string; count: number } | null; cabinets: Cabinet[] }
export type CabinetState = 'empty' | 'partially_filled' | 'complete'
export function unlockProgress(room: Room, all: MuseumObject[], s: MuseumSave) {
  if (!room.unlock) return { have: 0, need: 0, unlocked: true }
  const have = all.filter(o => o.category_id === room.unlock!.category && s.discovered_object_ids.includes(o.id)).length
  return { have, need: room.unlock.count, unlocked: have >= room.unlock.count }
}
export const cabinetSlots = (s: MuseumSave, roomId: string, c: Cabinet): (string | null)[] => {
  const saved = s.rooms.find(r => r.room_id === roomId)?.cabinets[c.id] ?? []
  return Array.from({ length: c.slots }, (_, i) => (saved[i] && s.discovered_object_ids.includes(saved[i]!) ? saved[i]! : null))
}
export function cabinetState(slots: (string | null)[]): CabinetState {
  const n = slots.filter(Boolean).length
  return n === 0 ? 'empty' : n === slots.length ? 'complete' : 'partially_filled'
}
/** Places an object in a slot. An object is displayed in one place at a time, so it moves if already on show. */
export function placeInCabinet(s: MuseumSave, rooms: Room[], roomId: string, cabinetId: string, slot: number, objectId: string | null): MuseumSave {
  const room = rooms.find(r => r.id === roomId); const cab = room?.cabinets.find(c => c.id === cabinetId)
  if (!room || !cab || slot < 0 || slot >= cab.slots) return s
  if (objectId && !s.discovered_object_ids.includes(objectId)) return s
  const states = new Map<string, RoomState>(s.rooms.map(r => [r.room_id, { room_id: r.room_id, cabinets: { ...r.cabinets } }]))
  for (const rs of states.values()) for (const k of Object.keys(rs.cabinets)) rs.cabinets[k] = rs.cabinets[k].map(x => (x === objectId ? null : x))
  const rs = states.get(roomId) ?? { room_id: roomId, cabinets: {} }
  const cur = [...(rs.cabinets[cabinetId] ?? [])]; while (cur.length < cab.slots) cur.push(null)
  cur[slot] = objectId; rs.cabinets[cabinetId] = cur; states.set(roomId, rs)
  return { ...s, rooms: [...states.values()] }
}
