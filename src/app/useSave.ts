import { useCallback, useState } from 'react'
import { localStorageService, type MuseumSave } from '../lib/storage'
export function useSave() {
  const [state, setState] = useState(() => localStorageService.load())
  const update = useCallback((fn: (s: MuseumSave) => MuseumSave) => {
    setState(prev => { const save = fn(prev.save); const ok = localStorageService.write(save); return { save, available: prev.available && ok } })
  }, [])
  return { save: state.save, available: state.available, update }
}
