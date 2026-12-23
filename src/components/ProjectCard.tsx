import { isPending } from '../data/completar'
import { profile } from '../data/profile'
import type { Project } from '../data/projects'
import { Pending } from './Pending'
import { VideoFrame } from './VideoFrame'

/** Tarjeta de un proyecto: qué es, tecnologías, video, caso y link al repositorio. */
export function ProjectCard({ project }: { project: Project }) {
  const live = project.liveStyle ?? false
  const titleId = `${project.id}-titulo`

  return (
    <article id={project.id} aria-labelledby={titleId} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h3 id={titleId} className="text-2xl sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 text-lg text-pretty">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-md border border-line bg-page px-3 py-1 text-sm font-medium">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="shrink-0 lg:max-w-60">
          <CodeLink project={project} />
        </div>
      </div>

      <div className="mt-8">
        <VideoFrame url={project.videoUrl} title={`Video de demostración de ${project.name}`} live={live} />
      </div>

      {project.caseStudy && (
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h4 className="text-lg font-bold">El problema</h4>
            <div className="mt-3 space-y-4 leading-relaxed text-pretty text-muted">
              {project.caseStudy.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold">La solución</h4>
            <p className="mt-3 leading-relaxed text-muted">{project.caseStudy.solution.intro}</p>
            <ul className="mt-3 space-y-2 leading-relaxed text-muted">
              {project.caseStudy.solution.points.map((point) => (
                <li key={point} className="flex gap-3">
                  {/* En RunSync Live el marcador es amarillo, como una celda con un cambio. */}
                  <span
                    className={`mt-2 size-2.5 shrink-0 rounded-xs ${live ? 'bg-yellow-400' : 'bg-accent'}`}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`rounded-xl border border-line bg-page p-5 md:col-span-2 ${live ? 'border-l-4 border-l-yellow-400' : ''}`}>
            <h4 className="text-lg font-bold">Una decisión técnica</h4>
            <div className="mt-2 space-y-4 leading-relaxed text-pretty text-muted">
              {project.caseStudy.technicalDecision.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

/** Botón al repositorio si el código es público; si es privado, aclaración y link para pedirlo por email. */
function CodeLink({ project }: { project: Project }) {
  const { code } = project

  if (code.visibility === 'private') {
    const subject = encodeURIComponent(`Código de ${project.name}`)
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">El código es privado; puedo mostrarlo en una entrevista.</p>
        <a href={`mailto:${profile.contact.email}?subject=${subject}`} className="btn-secondary">
          Pedir acceso al código
        </a>
      </div>
    )
  }

  if (isPending(code.url)) return <Pending what="link del repositorio" />

  return (
    <a href={code.url} target="_blank" rel="noreferrer" className="btn-primary">
      Ver repositorio en GitHub
    </a>
  )
}
