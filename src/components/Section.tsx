import type { ReactNode } from 'react'
import { sectionLabel, type SectionId } from '../data/sections'

type SectionProps = {
  id: SectionId
  children?: ReactNode
  className?: string
}

/** Contenedor común de las secciones (cada una es una hoja del mazo): ancla, márgenes y título (h2). */
export function Section({ id, children, className = '' }: SectionProps) {
  const titleId = `${id}-titulo`

  return (
    <section id={id} aria-labelledby={titleId} className={`py-10 text-center sm:py-14 ${className}`}>
      <div className="px-6 sm:px-10">
        <h2 id={titleId} className="text-3xl">
          {sectionLabel(id)}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
