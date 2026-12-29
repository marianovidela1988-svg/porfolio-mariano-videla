import { Section } from '../components/Section'
import { profile } from '../data/profile'

/** Sección "Tecnologías": grupos de etiquetas simples, sin barras, porcentajes ni estrellas. */
export function Skills() {
  return (
    <Section id="tecnologias">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {profile.skills.map((group) => (
          <div key={group.title} className="rounded-xl border border-line bg-surface p-5">
            <h3 className="text-lg">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-line bg-page px-3 py-1 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Aparte y con menos peso visual. */}
      <p className="mt-8 text-sm text-muted">También trabajé con: {profile.otherSkills.join(', ')}</p>
    </Section>
  )
}
