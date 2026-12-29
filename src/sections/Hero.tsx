import { profile } from '../data/profile'

/** Sección "Inicio": nombre, puesto, frase y botón para descargar el CV. */
export function Hero() {
  return (
    <section id="inicio" aria-label="Inicio" className="py-16 text-center sm:py-24">
      <div className="px-6 sm:px-10">
        <h1 className="text-4xl sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl font-semibold text-muted sm:text-2xl">{profile.role}</p>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty sm:text-xl">{profile.tagline}</p>

        <div className="mt-10">
          <a href={profile.cvUrl} download="CV Mariano Videla.pdf" className="btn-primary">
            <DownloadIcon />
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  )
}
