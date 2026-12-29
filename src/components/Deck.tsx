import { useState, type CSSProperties, type ReactNode } from 'react'

export type DeckSheet = {
  id: string
  content: ReactNode
}

type DeckProps = {
  sheets: DeckSheet[]
  selected: string
}

// Cuánto asoma cada hoja de abajo y cuántas se ven como máximo.
const PEEK_PX = 10
const MAX_VISIBLE_BELOW = 3
// Duración del deslizamiento y separación entre hojas cuando se mueven varias.
const DURATION_MS = 1100
const STAGGER_MS = 180

/**
 * Mazo de hojas: se ve la hoja elegida y asoman los bordes de las que siguen.
 * Al elegir una hoja de más abajo, las de encima se deslizan hacia abajo y salen de la vista;
 * al volver a una anterior, suben de nuevo y se apoyan arriba.
 * Cada hoja se desplaza por dentro si su contenido es largo.
 */
export function Deck({ sheets, selected }: DeckProps) {
  const selectedIndex = Math.max(
    0,
    sheets.findIndex((sheet) => sheet.id === selected),
  )

  // Hoja elegida antes, para saber qué hojas se mueven y en qué orden.
  const [move, setMove] = useState({ to: selectedIndex, from: selectedIndex })
  if (move.to !== selectedIndex) setMove({ to: selectedIndex, from: move.to })
  const from = move.to !== selectedIndex ? move.to : move.from

  return (
    <div className="relative h-full overflow-clip">
      {sheets.map((sheet, index) => {
        const depth = index - selectedIndex
        const isTop = depth === 0

        // Demora para que, si se mueven varias hojas, lo hagan una detrás de otra.
        let delay = 0
        if (selectedIndex > from && index >= from && index < selectedIndex) delay = (index - from) * STAGGER_MS
        if (selectedIndex < from && index >= selectedIndex && index < from) delay = (from - 1 - index) * STAGGER_MS

        let transform: string
        let opacity = 1
        if (depth < 0) {
          // Ya pasó: se fue hacia abajo, fuera de la vista.
          transform = 'translateY(calc(100% + 4rem))'
        } else {
          const visibleDepth = Math.min(depth, MAX_VISIBLE_BELOW)
          transform = `translateY(${visibleDepth * PEEK_PX}px) scale(${1 - visibleDepth * 0.025})`
          if (depth > MAX_VISIBLE_BELOW) opacity = 0
        }

        const style: CSSProperties = {
          zIndex: sheets.length - index,
          transform,
          opacity,
          transitionDelay: `${delay}ms`,
          transitionDuration: `${DURATION_MS}ms`,
        }

        return (
          <div
            key={sheet.id}
            // Las hojas que no están arriba no se pueden usar con teclado ni lectores de pantalla.
            inert={!isTop}
            aria-hidden={!isTop}
            className="absolute inset-x-0 top-3 mx-auto w-[min(64rem,calc(100%-1.5rem))] origin-bottom rounded-2xl border border-line bg-sheet shadow-[0_8px_30px_rgb(0_0_0/0.08)] transition-[transform,opacity] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none sm:top-5 sm:w-[min(64rem,calc(100%-3rem))]"
            style={{ ...style, bottom: `calc(${MAX_VISIBLE_BELOW * PEEK_PX}px + 0.75rem)` }}
          >
            {/* Las hojas de abajo se ven en blanco, como papel; el contenido aparece cuando la hoja queda arriba.
                La que se va hacia abajo conserva su contenido mientras se desliza. */}
            <div
              data-sheet-scroll
              className="h-full overflow-y-auto overscroll-contain rounded-2xl transition-opacity duration-600 [scrollbar-color:var(--line)_transparent] [scrollbar-width:thin] motion-reduce:transition-none"
              style={{ opacity: depth > 0 ? 0 : 1, transitionDelay: isTop ? `${Math.max(delay, 300)}ms` : '0ms' }}
            >
              {/* Si el contenido es corto, queda centrado de arriba abajo; si es largo, se desplaza. */}
              <div className="flex min-h-full flex-col justify-center">{sheet.content}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
