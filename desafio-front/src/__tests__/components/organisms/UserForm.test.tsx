import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UserForm from '../../../components/organisms/users/UserForm'
import { ToastProvider } from '../../../context/toast.context'
import { User } from '../../../types/user.types'

const mockUser: User = {
  id: 1,
  firstName: 'Jacqueline',
  lastName: 'Vasquez',
  rut: 16280087,
  dv: '6',
  birthDate: '2000-05-18',
  email: 'jacqueline@test.cl',
}

const defaultProps = {
  createUser: vi.fn().mockResolvedValue(true),
  editUser: vi.fn().mockResolvedValue(true),
  onSuccess: vi.fn(),
  onCancel: vi.fn(),
}

const renderForm = (props = {}) =>
  render(
    <ToastProvider>
      <UserForm {...defaultProps} {...props} />
    </ToastProvider>
  )

describe('UserForm — modo create', () => {
  it('muestra título "Nuevo usuario"', () => {
    renderForm()
    expect(screen.getByText('Nuevo usuario')).toBeInTheDocument()
  })

  it('muestra errores de validación al submit con campos vacíos', async () => {
    renderForm()
    await userEvent.click(screen.getByText('Crear usuario'))
    expect(await screen.findByText('El nombre es requerido')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es requerida')).toBeInTheDocument()
  })

  it('llama createUser con datos válidos', async () => {
    const createUser = vi.fn().mockResolvedValue(true)
    renderForm({ createUser })

    await userEvent.type(screen.getByPlaceholderText('Juan'), 'Carlos')
    await userEvent.type(screen.getByPlaceholderText('Pérez'), 'López')
    await userEvent.type(screen.getByPlaceholderText('12345678'), '16280087')
    await userEvent.type(screen.getByPlaceholderText('juan@correo.com'), 'carlos@test.cl')
    await userEvent.type(screen.getByPlaceholderText('••••••••'), 'Password1!')

    await userEvent.click(screen.getByText('Seleccionar fecha'))
    const today = screen.queryAllByText('19')
    if (today.length > 0) await userEvent.click(today[0])

    await userEvent.click(screen.getByText('Crear usuario'))

    await waitFor(() => expect(createUser).toHaveBeenCalled())
  })

  it('llama onCancel al hacer click en Cancelar', async () => {
    const onCancel = vi.fn()
    renderForm({ onCancel })
    await userEvent.click(screen.getByText('Cancelar'))
    expect(onCancel).toHaveBeenCalled()
  })
})

describe('UserForm — modo edit', () => {
  it('muestra título "Editar usuario"', () => {
    renderForm({ user: mockUser })
    expect(screen.getByText('Editar usuario')).toBeInTheDocument()
  })

  it('precarga los datos del usuario', () => {
    renderForm({ user: mockUser })
    expect(screen.getByDisplayValue('Jacqueline')).toBeInTheDocument()
    expect(screen.getByDisplayValue('jacqueline@test.cl')).toBeInTheDocument()
  })

  it('llama editUser al guardar', async () => {
    const editUser = vi.fn().mockResolvedValue(true)
    renderForm({ user: mockUser, editUser })
    await userEvent.click(screen.getByText('Guardar cambios'))
    await waitFor(() => expect(editUser).toHaveBeenCalledWith(1, expect.any(Object)))
  })
})
