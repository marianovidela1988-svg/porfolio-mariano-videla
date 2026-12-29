import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { sections, type SectionId } from '../data/sections'
import { ThemeToggle } from './ThemeToggle'

// Todas las secciones, Inicio incluida, son pestañas.
const navSections = sections

type HeaderProps = {
  active: SectionId
  onSelect: (id: SectionId) => void
}

/** Encabezado: pestañas de las secciones con la activa marcada, y botón de tema. */
export function Header({ active, onSelect }: HeaderProps) {
  const select = (id: SectionId) => (event: MouseEvent) => {
    // El mazo cambia de hoja en lugar de que el navegador salte al ancla.
    event.preventDefault()
    onSelect(id)
  }

  return (
    <header className="relative z-10 border-b border-line bg-page">
      {/* Una sola fila: pestañas a la izquierda y botón de tema a la derecha.
          Si en celular no entran, las pestañas se deslizan de costado; los bordes se desvanecen para que se note. */}
      <div className="mx-auto flex max-w-5xl items-center gap-3 py-3 pr-4 sm:gap-6 sm:px-6">
        <nav
          aria-label="Secciones"
          className="min-w-0 flex-1 scroll-pr-8 scroll-pl-4 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-2rem),transparent)] [scrollbar-width:none] sm:[mask-image:none]"
        >
          <NavLinks active={active} onSelect={select} />
        </nav>
        <div className="shrink-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

type NavLinksProps = {
  active: SectionId
  onSelect: (id: SectionId) => (event: MouseEvent) => void
}

type Indicator = {
  left: number
  right: number
  top: number
  height: number
  visible: boolean
  /** Hacia dónde se mueve: 1 a la derecha, -1 a la izquierda, 0 aparece sin deslizarse. */
  direction: 1 | -1 | 0
}

// Duración del deslizamiento y cuánto tarda en salir el borde trasero.
const DURATION_MS = 280
const TRAILING_DELAY_MS = 110

function NavLinks({ active, onSelect }: NavLinksProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())
  const previousIndex = useRef(-1)
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    right: 0,
    top: 0,
    height: 0,
    visible: false,
    direction: 0,
  })

  const activeIndex = navSections.findIndex((section) => section.id === active)
  const activeIndexRef = useRef(activeIndex)

  /** Ubica la burbuja alrededor del link activo. Con `from` se desliza desde esa pestaña; sin él, se ubica de golpe. */
  const measure = (index: number, from = -1) => {
    const list = listRef.current
    const link = index >= 0 ? linkRefs.current.get(navSections[index].id) : undefined
    if (!list || !link) {
      setIndicator((current) => ({ ...current, visible: false, direction: 0 }))
      return
    }

    // Posición del link dentro del contenedor de la navegación.
    const box = list.getBoundingClientRect()
    const target = link.getBoundingClientRect()
    const direction = from < 0 || from === index ? 0 : index > from ? 1 : -1
    setIndicator({
      left: target.left - box.left,
      right: box.right - target.right,
      top: target.top - box.top,
      height: target.height,
      visible: true,
      direction,
    })
  }

  // Al cambiar de pestaña: deslizarse desde la anterior.
  // En celular, si las pestañas no entran, se corre la barra para que la activa quede a la vista.
  useLayoutEffect(() => {
    measure(activeIndex, previousIndex.current)
    const link = activeIndex >= 0 ? linkRefs.current.get(navSections[activeIndex].id) : undefined
    link?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
    previousIndex.current = activeIndex
    activeIndexRef.current = activeIndex
    // eslint-disable-next-line react-hooks/exhaustive-deps -- measure solo usa refs y setState
  }, [activeIndex])

  // Si cambia el tamaño (por ejemplo, al cargar la fuente o girar el celular), reubicar sin animación.
  // El primer aviso llega apenas se empieza a observar y se ignora, para no cortar un deslizamiento.
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    let first = true
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false
        return
      }
      measure(activeIndexRef.current)
    })
    observer.observe(list)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- se crea una sola vez
  }, [])

  // El borde delantero sale primero y el trasero lo alcanza después.
  // Hacia la derecha el delantero es el derecho; hacia la izquierda, el izquierdo.
  const slide = indicator.direction !== 0
  const leftDelay = indicator.direction === 1 ? TRAILING_DELAY_MS : 0
  const rightDelay = indicator.direction === -1 ? TRAILING_DELAY_MS : 0
  const indicatorStyle: CSSProperties = {
    left: indicator.left,
    right: indicator.right,
    top: indicator.top,
    height: indicator.height,
    opacity: indicator.visible ? 1 : 0,
    transitionProperty: slide ? 'left, right, opacity' : 'opacity',
    transitionDuration: `${DURATION_MS}ms`,
    transitionDelay: slide ? `${leftDelay}ms, ${rightDelay}ms, 0ms` : '0ms',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  }

  return (
    <div ref={listRef} className="relative w-max">
      {/* Burbuja de la pestaña activa, detrás del texto. Sin animación si el dispositivo pide menos movimiento. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full bg-accent/15 motion-reduce:transition-none!"
        style={indicatorStyle}
      />

      <ul className="relative flex gap-1 pr-8 pl-4 sm:px-0">
        {navSections.map((section) => {
          const isActive = section.id === active
          return (
            <li key={section.id}>
              <a
                ref={(element) => {
                  if (element) linkRefs.current.set(section.id, element)
                  else linkRefs.current.delete(section.id)
                }}
                href={`#${section.id}`}
                onClick={onSelect(section.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`block rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:no-underline sm:px-3.5 ${
                  isActive ? 'text-accent hover:text-accent' : 'text-muted hover:bg-surface hover:text-fg'
                }`}
              >
                {section.label}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
