import { CURRENT_SCHEMA_VERSION, type MuseumSave } from './index'
export type ValidateResult = { ok: true; save: MuseumSave } | { ok: false; error: string }
type Rec = Record<string, unknown>
const isRec = (x: unknown): x is Rec => typeof x === 'object' && x !== null && !Array.isArray(x)
const strs = (x: unknown): x is string[] => Array.isArray(x) && x.every(i => typeof i === 'string')
/** Validates and migrates an untrusted save. A rejected save never touches current progress. */
export function validateSave(input: unknown): ValidateResult {
  const bad = (error: string): ValidateResult => ({ ok: false, error })
  if (!isRec(input)) return bad('This file is not a Pocket Museum save.')
  const v = input.schema_version
  if (typeof v !== 'number' || !Number.isInteger(v) || v < 1) return bad('The save has no valid version number.')
  if (v > CURRENT_SCHEMA_VERSION) return bad('This save was made by a newer version of Pocket Museum.')
  if (!strs(input.discovered_object_ids)) return bad('The list of discovered objects is invalid.')
  if (!strs(input.decorations)) return bad('The decorations list is invalid.')
  const { collections, exhibitions, rooms, curator_notes, settings } = input
  if (!Array.isArray(collections) || !collections.every(c => isRec(c) && typeof c.id === 'string' && typeof c.name === 'string' && strs(c.object_ids))) return bad('The custom collections are invalid.')
  if (!Array.isArray(exhibitions) || !exhibitions.every(e => isRec(e) && typeof e.id === 'string' && typeof e.name === 'string' && Array.isArray(e.display_layout) && e.display_layout.every(x => x === null || typeof x === 'string'))) return bad('The exhibitions are invalid.')
  if (!Array.isArray(rooms) || !rooms.every(r => isRec(r) && typeof r.room_id === 'string' && isRec(r.cabinets) && Object.values(r.cabinets).every(c => Array.isArray(c) && c.every(x => x === null || typeof x === 'string')))) return bad('The museum rooms are invalid.')
  if (!isRec(curator_notes) || !Object.values(curator_notes).every(n => typeof n === 'string')) return bad('The curator notes are invalid.')
  if (!isRec(settings) || typeof settings.reducedMotion !== 'boolean' || typeof settings.textScale !== 'number' || settings.textScale < 0.8 || settings.textScale > 1.6 || (settings.seenIntro !== undefined && typeof settings.seenIntro !== 'boolean')) return bad('The settings are invalid.')
  // Version 1 is current, so no migration steps yet. Add `if (v < 2) {...}` blocks here when the schema changes.
  return { ok: true, save: {
    schema_version: CURRENT_SCHEMA_VERSION,
    discovered_object_ids: [...new Set(input.discovered_object_ids)],
    decorations: input.decorations,
    collections: collections.map(c => ({ description: '', created_at: '', ...c })) as MuseumSave['collections'],
    exhibitions: exhibitions.map(e => ({ description: '', theme: 'Mixed curiosities', object_ids: [], created_at: '', updated_at: '', ...e })) as MuseumSave['exhibitions'],
    rooms: rooms as MuseumSave['rooms'],
    curator_notes: curator_notes as Record<string, string>,
    settings: { reducedMotion: settings.reducedMotion, textScale: settings.textScale, ...(settings.seenIntro ? { seenIntro: true } : {}) },
  } }
}
