/**
 * Marcador para datos que todavía faltan (por ejemplo, un link).
 * La página lo muestra a la vista como "COMPLETAR" en lugar de inventar un valor.
 */
export const COMPLETAR = 'COMPLETAR'

export function isPending(value: string): boolean {
  return value === COMPLETAR
}
