// Secciones de la página, en orden. El id es el ancla (#id) que usa la navegación.
export const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const

export type SectionId = (typeof sections)[number]['id']

export function sectionLabel(id: SectionId): string {
  return sections.find((section) => section.id === id)!.label
}
