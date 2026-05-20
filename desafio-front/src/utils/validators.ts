/**
 * Calcula el dígito verificador de un RUT chileno.
 * Retorna '0'-'9' o 'K'.
 */
export function calcularDV(rut: number): string {
  const digits = String(rut).split('').reverse().map(Number)
  const factors = [2, 3, 4, 5, 6, 7]
  const sum = digits.reduce((acc, d, i) => acc + d * factors[i % 6], 0)
  const remainder = 11 - (sum % 11)
  if (remainder === 11) return '0'
  if (remainder === 10) return 'K'
  return String(remainder)
}

export function isValidRut(rut: number, dv: string): boolean {
  if (!rut || !dv) return false
  return calcularDV(rut) === dv.toUpperCase()
}
