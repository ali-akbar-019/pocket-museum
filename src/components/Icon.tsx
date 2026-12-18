export const CATEGORY_ICONS: Record<string, string> = { nature: 'flower', geology: 'crystal', history: 'pocket-watch', art: 'palette', science: 'magnifying-glass', mysteries: 'fossil' }
/** Decorative icon: the text next to it carries the meaning, so it is hidden from screen readers. */
export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return <img src={`${import.meta.env.BASE_URL}assets/icons/${name}.png`} alt="" aria-hidden="true" width={size} height={size} style={{ verticalAlign: 'middle', marginRight: 6 }} onError={e => { e.currentTarget.style.display = 'none' }} />
}
