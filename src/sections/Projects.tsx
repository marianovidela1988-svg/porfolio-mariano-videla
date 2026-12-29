import { useEffect, useRef, type MouseEvent } from 'react'
import { OnAirBadge } from '../components/OnAirBadge'
import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects, upcomingProjects, type Project } from '../data/projects'

type ProjectsProps = {
  /** Proyecto abierto (su id) o null para ver las tarjetas. */
  openId: string | null
  /** Abre un proyecto, o vuelve a las tarjetas con null. */
  onOpen: (id: string | null) => void
}

/**
 * Sección "Proyectos": una tarjeta por proyecto. Al tocar una se ve su contenido completo
 * (video y caso). Los proyectos en preparación muestran "Próximamente" y no se abren.
 */
export function Projects({ openId, onOpen }: ProjectsProps) {
  const open = projects.find((project) => project.id === openId)
  const topRef = useRef<HTMLDivElement>(null)

  // Al cambiar entre las tarjetas y un proyecto, la hoja vuelve arriba de todo.
  useEffect(() => {
    topRef.current?.closest('[data-sheet-scroll]')?.scrollTo({ top: 0 })
  }, [open])

  const go = (id: string | null) => (event: MouseEvent) => {
    event.preventDefault()
    onOpen(id)
  }

  return (
    <Section id="proyectos">
      <div ref={topRef}>
        {open ? (
          <div key={open.id} className="motion-safe:animate-[aparecer_400ms_ease-out]">
            <a href="#proyectos" onClick={go(null)} className="btn-secondary mb-8">
              <span aria-hidden="true">←</span> Volver a proyectos
            </a>
            <ProjectCard project={open} />
          </div>
        ) : (
          <ul className="grid gap-6 motion-safe:animate-[aparecer_400ms_ease-out] md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectTile project={project} href={`#proyectos/${project.id}`} onClick={go(project.id)} />
              </li>
            ))}
            {upcomingProjects.map((project) => (
              <li key={project.id}>
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line p-8 text-muted">
                  <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                    Próximamente
                  </span>
                  <h3 className="text-xl text-balance">{project.name}</h3>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

type ProjectTileProps = {
  project: Project
  href: string
  onClick: (event: MouseEvent) => void
}

/** Tarjeta de un proyecto en la lista: nombre, descripción, tecnologías y "Ver proyecto". */
function ProjectTile({ project, href, onClick }: ProjectTileProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-8 text-fg transition-colors hover:border-accent hover:text-fg hover:no-underline"
    >
      {project.liveStyle && <OnAirBadge />}
      <h3 className="text-2xl">{project.name}</h3>
      <p className="text-pretty text-muted">{project.summary}</p>
      <ul className="flex flex-wrap justify-center gap-2" aria-label="Tecnologías">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-md border border-line bg-page px-3 py-1 text-sm font-medium">
            {tech}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-2 font-semibold text-accent group-hover:text-accent-hover">
        Ver proyecto <span aria-hidden="true">→</span>
      </span>
    </a>
  )
}
