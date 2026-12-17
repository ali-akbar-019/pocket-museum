import { describe, it, expect } from 'vitest'
import { emptySave } from '../src/lib/storage'
import decorations from '../src/content/decorations.json'
import objects from '../src/content/objects/objects.json'
import cats from '../src/content/categories/categories.json'
import { applyDecoration, currentFor, removeDecoration, unlockText, type Decoration } from '../src/features/customization/logic'
import { newlyReached, reached } from '../src/features/customization/milestones'
import type { MuseumObject } from '../src/features/objects/logic'
const D = decorations as Decoration[]; const O = objects as MuseumObject[]
const withN = (n: number) => ({ ...emptySave(), discovered_object_ids: O.slice(0, n).map(o => o.id) })
describe('decorations', () => {
  it('uses free defaults, refuses locked items and explains why', () => {
    const s = withN(2)
    expect(currentFor(s, D, 'wallpaper')?.id).toBe('wp-cream')
    expect(applyDecoration(s, D, 'wp-sage')).toBe(s)
    expect(unlockText(D.find(d => d.id === 'wp-sage')!, s)).toBe('Find 3 more objects to unlock')
  })
  it('applies one item per slot and removes optional ones only', () => {
    let s = applyDecoration(applyDecoration(withN(12), D, 'wp-sage'), D, 'wp-blue')
    expect(s.decorations).toEqual(['wp-blue'])
    s = applyDecoration(s, D, 'plant-fern'); expect(removeDecoration(s, D, 'plant').decorations).toEqual(['wp-blue'])
    expect(removeDecoration(s, D, 'wallpaper')).toBe(s)
  })
})
describe('milestones', () => {
  it('detects newly reached milestones', () => {
    const r = (n: number) => reached(O, withN(n), cats)
    expect(newlyReached(r(4), r(5)).map(m => m.id)).toContain('total-5')
    expect(r(8).map(m => m.id)).toContain('cat-nature')
  })
})
