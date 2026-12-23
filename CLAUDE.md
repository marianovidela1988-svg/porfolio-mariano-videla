# Porfolio de Mariano Videla: planificación

Versión 2, 23/12/2026. Objetivo: conseguir trabajo como Desarrollador Backend Java Junior.

## Cómo trabajar
- Respetar las decisiones de este documento.
- No resolver los puntos pendientes sin preguntar antes.
- Avanzar paso a paso, con cambios chicos y concretos.
- No inventar datos, textos personales ni links: usar un marcador visible "COMPLETAR".

## Decisiones tomadas

### Técnica y despliegue
- React + TypeScript + Vite.
- Sin backend y sin base de datos.
- Publicación como Static Site gratuito en Render.
- Repositorio y nombre del servicio: porfolio-mariano-videla.
  - GitHub: https://github.com/marianovidela1988-svg/porfolio-mariano-videla
  - Sitio publicado: https://porfolio-mariano-videla.onrender.com/ (Render vuelve a publicar con cada push a main).
- Información y proyectos en archivos del frontend, de forma que sumar un proyecto sea fácil.
- Estilos con Tailwind CSS.
- Inter cargada con @fontsource (incluida en el sitio, sin Google Fonts).
- CV para descargar: public/cv-mariano-videla.pdf.

### Diseño general
- Una sola página.
- Tema claro y oscuro con botón. La primera vez usa la preferencia del dispositivo; después recuerda la elección.
- Solo en español.
- Estilo neutro fuera de la sección de RunSync Live: base blanca o gris muy oscuro según el tema.
- Azul como único color de acento, para botones y links.
- Tipografía Inter en todo el sitio.

## Secciones

### 1. Inicio
- Nombre: Mariano Videla.
- Puesto: Desarrollador Backend Java Junior.
- Frase: "Construyo aplicaciones web con Java y Spring Boot, pensadas para resolver problemas reales."
- Botón "Descargar CV", con la versión sin teléfono.
- No mencionar la TV en esta sección.

### 2. Sobre mí
Usar este texto:

Soy Técnico Universitario en Programación (UTN, Facultad Regional Mendoza) y me especializo en desarrollo backend con Java y Spring Boot.

Trabajo hace más de 16 años como operador de control central en televisión, donde aprendí a resolver problemas en vivo, bajo presión y coordinando con equipos técnicos. De esa experiencia nació RunSync Live, una aplicación que avisa al instante, a quien está al aire, cada cambio en la programación.

Hoy busco mi primera experiencia como desarrollador, para aportar esa responsabilidad y seguir creciendo.

### 3. Tecnologías
Sin barras, porcentajes ni estrellas.
- Backend: Java, Spring Boot, Spring Security, JPA/Hibernate.
- Frontend: React, TypeScript, JavaScript.
- Bases de datos: PostgreSQL, MySQL, MongoDB.
- Herramientas: Git, GitHub, Docker, Postman.
- Aparte y con menos peso visual: "También trabajé con: Python, FastAPI".

### 4. Proyectos
Por ahora solo **RunSync Live**. El segundo proyecto se suma después de mejorarlo.

- Qué es: aplicación web para gestionar planillas de programación de una radio o canal de TV y avisar en tiempo real a quien está al aire.
- Tecnologías: Java 17, Spring Boot, PostgreSQL, React, Docker.
- Presentarlo con el texto del caso (abajo). No nombrar al canal.
- Demostración: video de 1 a 2 minutos, con subtítulos, en YouTube (no listado) e insertado en la página. Dos ventanas lado a lado: el editor publica, el operador recibe la alerta, ve la celda en amarillo y la apaga.
- Botón al repositorio de GitHub.
- Estética de control de emisión **solo en esta sección** (por ejemplo, un indicador "AL AIRE" y un marco para el video), sutil y legible. Rojo para "AL AIRE" y amarillo para los cambios.

#### Texto del caso

**El problema**

En un canal de TV, las planillas de promociones, layers, memos y otras se manejaban en papel. Varias personas las editaban y debían coordinarse antes de imprimirlas. A veces se perdían o no llegaban al control. Los cambios del día se hacían con lapicera o reimprimiendo, y fuera del horario de los editores se dictaban por teléfono, con riesgo de malentendidos.

**La solución**

RunSync Live reúne las planillas en una sola aplicación web:

- Están ordenadas por día, sin papeles que se pierdan.
- Varios editores pueden trabajar y sus cambios se combinan.
- El operador recibe una alerta y ve resaltado exactamente qué cambió.
- Los cambios se publican desde la web, sin dictarlos por teléfono.
- Queda un historial de quién cambió qué y cuándo.

**Una decisión técnica**

Si la conexión se corta al publicar, se puede reintentar sin duplicar el cambio, porque cada publicación tiene un identificador único.

### 5. Contacto
Solo links, sin formulario y sin teléfono.
- Email: marianovidela1988@gmail.com
- LinkedIn: https://www.linkedin.com/in/mariano-videla/
- GitHub: https://github.com/marianovidela1988-svg

## Descartado
- Backend y base de datos propios del porfolio.
- Demo interactiva de RunSync (se puede sumar más adelante).
- Formulario de contacto.
- Versión en inglés (por ahora).
- Estética de emisión en todo el sitio.

## Pendiente
- [ ] Grabar el video y obtener su link.
- [ ] Link del repositorio de RunSync Live (renombrado).

## Ya hecho
- README de RunSync Live.
- CV actualizado, en versión para postulaciones y versión web sin teléfono.
- Repositorio de RunSync Live renombrado.
- CV sin teléfono copiado al proyecto (public/cv-mariano-videla.pdf).
