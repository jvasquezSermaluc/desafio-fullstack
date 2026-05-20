import { describe, it, expect } from 'vitest'
import { AxiosError } from 'axios'
import { parseAxiosError } from '../../services/http'

function makeAxiosError(status?: number, data?: unknown): AxiosError {
  const error = new AxiosError('Request failed')
  if (status !== undefined) {
    error.response = {
      status,
      data,
      headers: {},
      config: {} as never,
      statusText: '',
    }
  }
  return error
}

describe('parseAxiosError', () => {
  it('usa errors[] cuando el body trae array', () => {
    const error = makeAxiosError(409, { errors: ['RUT duplicado', 'Email ya existe'] })
    expect(parseAxiosError(error).message).toBe('RUT duplicado • Email ya existe')
  })

  it('usa body.message cuando no hay errors[]', () => {
    const error = makeAxiosError(400, { message: 'Datos inválidos' })
    expect(parseAxiosError(error).message).toBe('Datos inválidos')
  })

  it('usa STATUS_MESSAGES para status conocidos cuando no hay body', () => {
    expect(parseAxiosError(makeAxiosError(400, {})).message).toBe(
      'Datos inválidos. Revisá los campos ingresados.'
    )
    expect(parseAxiosError(makeAxiosError(404, {})).message).toBe('Usuario no encontrado.')
    expect(parseAxiosError(makeAxiosError(409, {})).message).toBe(
      'El RUT o correo ya está registrado.'
    )
    expect(parseAxiosError(makeAxiosError(500, {})).message).toBe('Error interno del servidor.')
  })

  it('retorna "Error inesperado." para status desconocido sin body', () => {
    expect(parseAxiosError(makeAxiosError(418, {})).message).toBe('Error inesperado.')
  })

  it('retorna "Error inesperado." sin response', () => {
    expect(parseAxiosError(makeAxiosError()).message).toBe('Error inesperado.')
  })
})
