import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useUserForm from '../../hooks/useUserForm'
import { User } from '../../types/user.types'

const mockUser: User = {
  id: 1,
  firstName: 'Jacqueline',
  lastName: 'Vasquez',
  rut: 16280087,
  dv: '6',
  birthDate: '2000-05-18T00:00:00Z',
  email: 'jacqueline@test.cl',
}

describe('useUserForm — modo create', () => {
  it('inicializa con campos vacíos', () => {
    const { result } = renderHook(() => useUserForm())
    expect(result.current.fields.firstName).toBe('')
    expect(result.current.mode).toBe('create')
  })

  it('handleChange actualiza el campo', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => result.current.handleChange('firstName', 'Juan'))
    expect(result.current.fields.firstName).toBe('Juan')
  })

  it('handleChange en rut solo acepta dígitos y calcula DV', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => result.current.handleChange('rut', '16280087abc'))
    expect(result.current.fields.rut).toBe('16280087')
    expect(result.current.fields.dv).toBe('6')
  })

  it('handleChange en rut limita a 8 dígitos', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => result.current.handleChange('rut', '123456789'))
    expect(result.current.fields.rut).toBe('12345678')
  })

  it('no calcula DV si rut tiene menos de 7 dígitos', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => result.current.handleChange('rut', '123456'))
    expect(result.current.fields.dv).toBe('')
  })

  it('validate retorna false con campos vacíos', () => {
    const { result } = renderHook(() => useUserForm())
    let valid: boolean
    act(() => { valid = result.current.validate() })
    expect(valid!).toBe(false)
    expect(result.current.errors.firstName).toBe('El nombre es requerido')
    expect(result.current.errors.password).toBe('La contraseña es requerida')
  })

  it('validate retorna false con email inválido', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => {
      result.current.handleChange('firstName', 'Juan')
      result.current.handleChange('lastName', 'Pérez')
      result.current.handleChange('rut', '16280087')
      result.current.handleChange('birthDate', '2000-01-01')
      result.current.handleChange('email', 'no-es-un-email')
      result.current.handleChange('password', 'Password1!')
    })
    let valid: boolean
    act(() => { valid = result.current.validate() })
    expect(valid!).toBe(false)
    expect(result.current.errors.email).toBe('El correo no es válido')
  })

  it('validate retorna true con todos los campos válidos', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => {
      result.current.handleChange('firstName', 'Juan')
      result.current.handleChange('lastName', 'Pérez')
      result.current.handleChange('rut', '16280087')
      result.current.handleChange('birthDate', '2000-01-01')
      result.current.handleChange('email', 'juan@test.cl')
      result.current.handleChange('password', 'Password1!')
    })
    let valid: boolean
    act(() => { valid = result.current.validate() })
    expect(valid!).toBe(true)
  })

  it('getCreateDTO retorna el DTO correcto', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => {
      result.current.handleChange('firstName', 'Juan')
      result.current.handleChange('lastName', 'Pérez')
      result.current.handleChange('rut', '16280087')
      result.current.handleChange('birthDate', '2000-01-01')
      result.current.handleChange('email', 'juan@test.cl')
      result.current.handleChange('password', 'Pass123!')
    })
    const dto = result.current.getCreateDTO()
    expect(dto.rut).toBe(16280087)
    expect(dto.dv).toBe('6')
    expect(dto.email).toBe('juan@test.cl')
  })

  it('reset limpia todos los campos', () => {
    const { result } = renderHook(() => useUserForm())
    act(() => result.current.handleChange('firstName', 'Juan'))
    act(() => result.current.reset())
    expect(result.current.fields.firstName).toBe('')
    expect(result.current.isDirty).toBe(false)
  })
})

describe('useUserForm — modo edit', () => {
  it('inicializa con datos del usuario', () => {
    const { result } = renderHook(() => useUserForm(mockUser))
    expect(result.current.fields.firstName).toBe('Jacqueline')
    expect(result.current.fields.dv).toBe('6')
    expect(result.current.mode).toBe('edit')
  })

  it('normaliza birthDate quitando la parte de hora', () => {
    const { result } = renderHook(() => useUserForm(mockUser))
    expect(result.current.fields.birthDate).toBe('2000-05-18')
  })

  it('validate no requiere password en modo edit', () => {
    const { result } = renderHook(() => useUserForm(mockUser))
    let valid: boolean
    act(() => { valid = result.current.validate() })
    expect(result.current.errors.password).toBeUndefined()
  })

  it('getUpdateDTO solo incluye campos con valor', () => {
    const { result } = renderHook(() => useUserForm(mockUser))
    const dto = result.current.getUpdateDTO()
    expect(dto.firstName).toBe('Jacqueline')
    expect(dto.password).toBeUndefined()
  })
})
