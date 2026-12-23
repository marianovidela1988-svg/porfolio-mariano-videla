/** Marcador visible para un dato que falta: muestra "COMPLETAR" y qué falta. */
export function Pending({ what }: { what: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-muted px-4 py-2 text-sm font-semibold text-muted">
      COMPLETAR: {what}
    </span>
  )
}
