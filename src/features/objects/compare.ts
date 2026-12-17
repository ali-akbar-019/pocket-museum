import type { MuseumObject } from './logic'
export function comparisonRows(a: MuseumObject, b: MuseumObject, categoryName: (id: string) => string): [string, string, string][] {
  return [['Category', categoryName(a.category_id), categoryName(b.category_id)], ['Rarity', a.rarity, b.rarity], ['Description', a.description, b.description],
    ['History', a.historical_information, b.historical_information], ['Interesting facts', a.interesting_facts.join(' '), b.interesting_facts.join(' ')],
    ['Related objects shared', String(a.related_object_ids.filter(x => b.related_object_ids.includes(x)).length), String(b.related_object_ids.filter(x => a.related_object_ids.includes(x)).length)]]
}
