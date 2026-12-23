import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects } from '../data/projects'

/** Sección "Proyectos": una tarjeta por cada proyecto de src/data/projects.ts. */
export function Projects() {
  return (
    <Section id="proyectos">
      <div className="space-y-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
