import { Deck, type DeckSheet } from './components/Deck'
import { Header } from './components/Header'
import { sections } from './data/sections'
import { useSelectedSection } from './hooks/useSelectedSection'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

const sectionIds = sections.map((section) => section.id)

function App() {
  const { selected, detail, select } = useSelectedSection(sectionIds)

  // Hojas del mazo, en el mismo orden que la navegación.
  const sheets: DeckSheet[] = [
    { id: 'inicio', content: <Hero /> },
    { id: 'sobre-mi', content: <About /> },
    { id: 'tecnologias', content: <Skills /> },
    {
      id: 'proyectos',
      content: <Projects openId={selected === 'proyectos' ? detail : null} onOpen={(id) => select('proyectos', id)} />,
    },
    { id: 'contacto', content: <Contact /> },
  ]

  return (
    // La página ocupa exactamente la pantalla y no se desplaza; se desplaza cada hoja por dentro.
    // overflow-clip (y no hidden) evita que el navegador corra la vista al abrir un link a una sección.
    <div className="flex h-dvh flex-col overflow-clip bg-desk">
      {/* Para teclado: el primer Tab permite saltar el encabezado e ir directo al contenido. */}
      <a
        href="#contenido"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('contenido')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-lg focus:bg-page focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Saltar al contenido
      </a>
      <Header active={selected} onSelect={select} />
      <main id="contenido" tabIndex={-1} className="min-h-0 flex-1 outline-none">
        <Deck sheets={sheets} selected={selected} />
      </main>
    </div>
  )
}

export default App
