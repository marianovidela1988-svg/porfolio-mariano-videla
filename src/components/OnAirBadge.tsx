/** Indicador "AL AIRE", como la luz de un control de emisión. El punto late salvo que se pidan menos animaciones. */
export function OnAirBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
      <span className="size-2 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" />
      Al aire
    </span>
  )
}
