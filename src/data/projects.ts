// Para un dato que todavía falta, usar COMPLETAR de './completar'.
// Proyectos que muestra la página. Para sumar uno, agregar un elemento a la lista `projects`.

export type Project = {
  /** Identificador único, sin espacios (se usa como ancla en la página). */
  id: string
  name: string
  /** Qué es, en una o dos oraciones. */
  summary: string
  technologies: string[]
  /** Link del video de YouTube (no listado). COMPLETAR si todavía no existe. */
  videoUrl: string
  /**
   * Código del proyecto:
   * - { visibility: 'public', url }: muestra el botón al repositorio (url puede ser COMPLETAR).
   * - { visibility: 'private' }: aclara que el código es privado y ofrece pedirlo por email.
   */
  code: { visibility: 'public'; url: string } | { visibility: 'private' }
  /** Muestra la estética de control de emisión ("AL AIRE", marco de video). Solo RunSync Live. */
  liveStyle?: boolean
  /** Texto del caso, opcional. */
  caseStudy?: {
    problem: string[]
    solution: {
      intro: string
      points: string[]
    }
    technicalDecision: string[]
  }
}

export const projects: Project[] = [
  {
    id: 'runsync-live',
    name: 'RunSync Live',
    summary:
      'Aplicación web para gestionar planillas de programación de una radio o canal de TV y avisar en tiempo real a quien está al aire.',
    technologies: ['Java 17', 'Spring Boot', 'PostgreSQL', 'React', 'Docker'],
    videoUrl: 'https://youtu.be/HsoeZAt96WQ',
    // Privado porque el servicio está por venderse: el código se muestra a pedido.
    code: { visibility: 'private' },
    liveStyle: true,
    caseStudy: {
      problem: [
        'En un canal de TV, las planillas de promociones, layers, memos y otras se manejaban en papel. Varias personas las editaban y debían coordinarse antes de imprimirlas. A veces se perdían o no llegaban al control. Los cambios del día se hacían con lapicera o reimprimiendo, y fuera del horario de los editores se dictaban por teléfono, con riesgo de malentendidos.',
      ],
      solution: {
        intro: 'RunSync Live reúne las planillas en una sola aplicación web:',
        points: [
          'Están ordenadas por día, sin papeles que se pierdan.',
          'Varios editores pueden trabajar y sus cambios se combinan.',
          'El operador recibe una alerta y ve resaltado exactamente qué cambió.',
          'Los cambios se publican desde la web, sin dictarlos por teléfono.',
          'Queda un historial de quién cambió qué y cuándo.',
        ],
      },
      technicalDecision: [
        'Si la conexión se corta al publicar, se puede reintentar sin duplicar el cambio, porque cada publicación tiene un identificador único.',
      ],
    },
  },
]

/**
 * Proyectos en preparación: se muestran como tarjeta con "Próximamente" y no se pueden abrir.
 * Cuando uno esté listo, pasarlo a `projects` con todos sus datos.
 */
export type UpcomingProject = {
  id: string
  name: string
}

export const upcomingProjects: UpcomingProject[] = [
  {
    id: 'gestion-de-stock',
    name: 'Sistema de Gestión de Stock Integrado con API REST y Automatización de Pedidos',
  },
]
