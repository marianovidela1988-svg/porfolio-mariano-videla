import { useCallback, useEffect, useRef, useState } from 'react'

type Location<T extends string> = {
  /** Sección que está arriba del mazo. */
  section: T
  /** Elemento abierto dentro de la sección (por ejemplo, un proyecto), o null. */
  detail: string | null
}

/**
 * Sección que está arriba del mazo y, opcionalmente, qué se abrió dentro de ella.
 * Se guarda en la dirección (#seccion o #seccion/detalle): un link directo abre esa vista
 * y el botón Atrás vuelve a la anterior.
 */
export function useSelectedSection<T extends string>(ids: readonly T[]) {
  const fromHash = useCallback((): Location<T> => {
    const [id, detail] = decodeURIComponent(window.location.hash.slice(1)).split('/')
    const valid = (ids as readonly string[]).includes(id)
    return { section: valid ? (id as T) : ids[0], detail: valid && detail ? detail : null }
  }, [ids])

  const [location, setLocation] = useState<Location<T>>(fromHash)
  const locationRef = useRef(location)
  useEffect(() => {
    locationRef.current = location
  }, [location])

  useEffect(() => {
    const onPopState = () => setLocation(fromHash())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [fromHash])

  /** Va a una sección; con `detail`, abre ese elemento dentro de ella. */
  const select = useCallback((section: T, detail: string | null = null) => {
    const current = locationRef.current
    if (current.section === section && current.detail === detail) return
    window.history.pushState(null, '', `#${section}${detail ? `/${detail}` : ''}`)
    setLocation({ section, detail })
  }, [])

  return { selected: location.section, detail: location.detail, select }
}
