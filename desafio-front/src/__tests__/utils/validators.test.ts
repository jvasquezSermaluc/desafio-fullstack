import { describe, it, expect } from 'vitest'
import { calcularDV, isValidRut } from '../../utils/validators'

describe('calcularDV', () => {
  it('returns correct DV for standard RUT', () => {
    expect(calcularDV(16280087)).toBe('6')
  })

  it('returns K when remainder is 10', () => {
    // rut=6 → sum=6*2=12, 12%11=1, 11-1=10 → K
    expect(calcularDV(6)).toBe('K')
  })

  it('returns 0 when remainder is 11', () => {
    // rut=31 → digits reversed [1,3], sum=1*2+3*3=11, 11%11=0, 11-0=11 → 0
    expect(calcularDV(31)).toBe('0')
  })

  it('is deterministic for the same input', () => {
    expect(calcularDV(12345678)).toBe(calcularDV(12345678))
  })
})

describe('isValidRut', () => {
  it('returns true for valid RUT', () => {
    expect(isValidRut(16280087, '6')).toBe(true)
  })

  it('returns false for wrong DV', () => {
    expect(isValidRut(16280087, '5')).toBe(false)
  })

  it('returns false for empty DV', () => {
    expect(isValidRut(16280087, '')).toBe(false)
  })

  it('is case-insensitive for K', () => {
    expect(isValidRut(6, 'k')).toBe(true)
    expect(isValidRut(6, 'K')).toBe(true)
  })
})
