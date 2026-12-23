// Información personal que muestra la página. Los textos salen de CLAUDE.md.

export type SkillGroup = {
  title: string
  items: string[]
}

export const profile = {
  name: 'Mariano Videla',
  role: 'Desarrollador Backend Java Junior',
  tagline: 'Construyo aplicaciones web con Java y Spring Boot, pensadas para resolver problemas reales.',
  // Archivo en la carpeta public/ (versión del CV sin teléfono).
  cvUrl: '/cv-mariano-videla.pdf',

  // Sección "Sobre mí": un elemento por párrafo.
  about: [
    'Soy Técnico Universitario en Programación (UTN, Facultad Regional Mendoza) y me especializo en desarrollo backend con Java y Spring Boot.',
    'Trabajo hace más de 16 años como operador de control central en televisión, donde aprendí a resolver problemas en vivo, bajo presión y coordinando con equipos técnicos. De esa experiencia nació RunSync Live, una aplicación que avisa al instante, a quien está al aire, cada cambio en la programación.',
    'Hoy busco mi primera experiencia como desarrollador, para aportar esa responsabilidad y seguir creciendo.',
  ],

  // Sección "Tecnologías".
  skills: [
    { title: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate'] },
    { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript'] },
    { title: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
    { title: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Postman'] },
  ] satisfies SkillGroup[],
  // Se muestra aparte y con menos peso visual.
  otherSkills: ['Python', 'FastAPI'],

  // Sección "Contacto": solo links, sin teléfono.
  contact: {
    email: 'marianovidela1988@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mariano-videla/',
    github: 'https://github.com/marianovidela1988-svg',
  },
}
