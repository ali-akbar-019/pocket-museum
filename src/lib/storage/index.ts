export const CURRENT_SCHEMA_VERSION = 1
export const SAVE_KEY = 'pocket-museum:save'
export interface Exhibition { id: string; name: string; description: string; theme: string; object_ids: string[]; display_layout: (string | null)[]; created_at: string; updated_at: string }
export interface Collection { id: string; name: string; description: string; object_ids: string[]; created_at: string }
export interface RoomState { room_id: string; cabinets: Record<string, (string | null)[]> }
export interface MuseumSave { schema_version: number; discovered_object_ids: string[]; collections: Collection[]; exhibitions: Exhibition[]; rooms: RoomState[]; decorations: string[]; curator_notes: Record<string,string>; settings: { reducedMotion: boolean; textScale: number; seenIntro?: boolean } }
export const emptySave = (): MuseumSave => ({ schema_version: 1, discovered_object_ids: [], collections: [], exhibitions: [], rooms: [], decorations: [], curator_notes: {}, settings: { reducedMotion: false, textScale: 1 } })
export interface StorageService { load(): { save: MuseumSave; available: boolean }; write(s: MuseumSave): boolean }
export const localStorageService: StorageService = {
  load() {
    try { const raw = localStorage.getItem(SAVE_KEY); return { save: raw ? JSON.parse(raw) as MuseumSave : emptySave(), available: true } }
    catch { return { save: emptySave(), available: false } }
  },
  write(s) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); return true } catch { return false } }
}
