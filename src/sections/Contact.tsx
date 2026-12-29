import { Section } from '../components/Section'
import { profile } from '../data/profile'

const { email, linkedin, github } = profile.contact

// Se muestra el link sin "https://" ni "www." para que sea más fácil de leer.
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const links = [
  { label: 'Email', value: email, href: `mailto:${email}`, external: false },
  { label: 'LinkedIn', value: shortUrl(linkedin), href: linkedin, external: true },
  { label: 'GitHub', value: shortUrl(github), href: github, external: true },
]

/** Sección "Contacto": solo links, sin formulario y sin teléfono. */
export function Contact() {
  return (
    <Section id="contacto">
      <ul className="grid gap-4 md:grid-cols-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external && { target: '_blank', rel: 'noreferrer' })}
              className="group relative flex h-full items-center justify-center rounded-xl border border-line bg-surface px-5 py-5 text-fg transition-colors hover:border-accent hover:text-fg hover:no-underline"
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-muted">{link.label}</span>
                <span className="mt-1 block text-[0.95rem] font-medium break-words group-hover:text-accent">{link.value}</span>
              </span>
              <ArrowIcon />
              {link.external && <span className="sr-only">(se abre en una pestaña nueva)</span>}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function ArrowIcon() {
  return (
    <svg
      className="absolute top-3 right-3 text-muted group-hover:text-accent"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}
