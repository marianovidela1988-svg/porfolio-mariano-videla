import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Debe coincidir con la clave que lee el script de index.html.
const STORAGE_KEY = 'tema'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function readSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

/**
 * Tema claro u oscuro.
 * La primera vez sigue la preferencia del dispositivo; cuando la persona elige,
 * la elección se guarda y se recuerda en las próximas visitas.
 */
export function useTheme() {
  // El script de index.html ya aplicó el tema correcto: se parte de ese estado.
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  // Mientras no haya una elección guardada, acompaña los cambios del dispositivo.
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      if (readSavedTheme()) return
      const next: Theme = event.matches ? 'dark' : 'light'
      applyTheme(next)
      setTheme(next)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sin acceso al almacenamiento: el tema cambia igual, solo que no se recuerda.
    }
  }

  return { theme, toggleTheme }
}
