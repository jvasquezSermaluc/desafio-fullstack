import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios'

const BASE_URL = '/api'

const http: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

const STATUS_MESSAGES: Record<number, string> = {
  400: 'Datos inválidos. Revisá los campos ingresados.',
  404: 'Usuario no encontrado.',
  409: 'El RUT o correo ya está registrado.',
  500: 'Error interno del servidor.',
}

export function parseAxiosError(error: AxiosError): Error {
  const status = error.response?.status
  const body = error.response?.data as Record<string, unknown> | undefined
  const errors = Array.isArray(body?.errors) ? (body.errors as string[]) : []

  const message =
    errors.length > 0
      ? errors.join(' • ')
      : body?.message
        ? String(body.message)
        : (status ? STATUS_MESSAGES[status] : undefined) ?? 'Error inesperado.'

  return new Error(message)
}

http.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => Promise.reject(parseAxiosError(error))
)

export default http
