import type { ReactNode } from 'react'
import { sectionLabel, type SectionId } from '../data/sections'

type SectionProps = {
  id: SectionId
  children?: ReactNode
  className?: string
}

/** Contenedor común de las secciones: ancla, ancho máximo y título (h2). */
export function Section({ id, children, className = '' }: SectionProps) {
  const titleId = `${id}-titulo`

  return (
    <section id={id} aria-labelledby={titleId} className={`border-t border-line py-20 ${className}`}>
      <div className="mx-auto max-w-5xl px-6">
        <h2 id={titleId} className="text-3xl">
          {sectionLabel(id)}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
