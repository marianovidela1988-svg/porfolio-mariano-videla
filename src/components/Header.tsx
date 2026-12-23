import { profile } from '../data/profile'
import { sections } from '../data/sections'
import { ThemeToggle } from './ThemeToggle'

/** Encabezado fijo: nombre, navegación por anclas y botón de tema. */
export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-6 py-3">
        <a href="#inicio" className="font-bold text-fg hover:text-fg hover:no-underline">
          {profile.name}
        </a>

        {/* Escritorio: nombre, navegación y botón de tema en una fila.
            Celular: nombre y botón arriba; la navegación abajo, con desplazamiento horizontal. */}
        <div className="sm:order-last">
          <ThemeToggle />
        </div>

        <nav aria-label="Secciones" className="order-last -mx-6 w-[calc(100%+3rem)] overflow-x-auto sm:order-none sm:mx-0 sm:ml-auto sm:w-auto">
          <ul className="flex gap-1 px-4 pt-2 sm:px-0 sm:pt-0">
            {sections.slice(1).map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-md px-2.5 py-2 sm:px-3 text-sm font-medium whitespace-nowrap text-muted hover:bg-surface hover:text-fg hover:no-underline"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
