import { ThemeToggle } from './components/ThemeToggle'

// Página de prueba provisoria para revisar los estilos base. Se reemplaza en el paso 5.
function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">Porfolio de Mariano Videla</h1>
        <ThemeToggle />
      </div>
      <p className="text-muted">Texto secundario con el color atenuado del tema.</p>
      <p>
        Texto normal con <a href="#">un link de ejemplo</a>.
      </p>
      <div className="rounded-xl border border-line bg-surface p-6">Una tarjeta de ejemplo.</div>
      <div className="flex gap-3">
        <a href="#" className="btn-primary">
          Botón principal
        </a>
        <button type="button" className="btn-secondary">
          Botón secundario
        </button>
      </div>
    </main>
  )
}

export default App
