import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Indica qué sección se está viendo según la posición de la página.
 * Una sección está activa cuando su borde superior pasó el primer tercio de la pantalla.
 * Al llegar al final de la página se activa la última (puede ser demasiado corta para llegar a ese punto).
 *
 * `select(id)` marca una sección enseguida (al tocar un link) e ignora el desplazamiento
 * hasta que termina, para no pasar por las secciones intermedias.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)
  const locked = useRef(false)
  const cancelUnlock = useRef<(() => void) | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      if (locked.current) return

      const line = window.innerHeight / 3
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current: string | null = null

      if (atBottom) {
        current = ids[ids.length - 1]
      } else {
        for (const id of ids) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top <= line) current = id
        }
      }

      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [ids])

  const select = useCallback((id: string) => {
    cancelUnlock.current?.()
    setActive(id)
    locked.current = true

    // Se libera cuando termina el desplazamiento suave (o a los 1,2 s si el navegador no avisa).
    const unlock = () => {
      locked.current = false
      cancel()
    }
    const cancel = () => {
      window.removeEventListener('scrollend', unlock)
      clearTimeout(timer)
      cancelUnlock.current = null
    }
    const timer = setTimeout(unlock, 1200)
    window.addEventListener('scrollend', unlock)
    cancelUnlock.current = cancel
  }, [])

  useEffect(() => () => cancelUnlock.current?.(), [])

  return { active, select }
}
