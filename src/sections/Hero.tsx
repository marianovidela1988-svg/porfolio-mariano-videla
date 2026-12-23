import { profile } from '../data/profile'

/** Sección "Inicio". Se completa en el paso 6. */
export function Hero() {
  return (
    <section id="inicio" aria-label="Inicio" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="text-4xl sm:text-5xl">{profile.name}</h1>
      </div>
    </section>
  )
}
