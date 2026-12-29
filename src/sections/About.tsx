import { Section } from '../components/Section'
import { profile } from '../data/profile'

/** Sección "Sobre mí": el texto de presentación, un párrafo por elemento. */
export function About() {
  return (
    <Section id="sobre-mi">
      <div className="mx-auto max-w-prose space-y-5 text-lg leading-relaxed text-pretty">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
