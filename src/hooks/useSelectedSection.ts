import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Sección que está arriba del mazo.
 * Se guarda en la dirección (#id): un link directo abre esa sección y el botón Atrás vuelve a la anterior.
 */
export function useSelectedSection<T extends string>(ids: readonly T[]) {
  const fromHash = useCallback((): T => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    return (ids as readonly string[]).includes(id) ? (id as T) : ids[0]
  }, [ids])

  const [selected, setSelected] = useState<T>(fromHash)
  const selectedRef = useRef(selected)
  useEffect(() => {
    selectedRef.current = selected
  }, [selected])

  useEffect(() => {
    const onPopState = () => setSelected(fromHash())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [fromHash])

  const select = useCallback((id: T) => {
    if (selectedRef.current === id) return
    window.history.pushState(null, '', `#${id}`)
    setSelected(id)
  }, [])

  return { selected, select }
}
