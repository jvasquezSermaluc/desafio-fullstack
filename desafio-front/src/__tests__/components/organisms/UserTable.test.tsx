import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UserTable from '../../../components/organisms/users/UserTable'
import { User } from '../../../types/user.types'

const mockUsers: User[] = [
  {
    id: 1,
    firstName: 'Jacqueline',
    lastName: 'Vasquez',
    rut: 16280087,
    dv: '6',
    birthDate: '2000-05-18',
    email: 'jacqueline@test.cl',
  },
  {
    id: 2,
    firstName: 'Carlos',
    lastName: 'Pérez',
    rut: 12345678,
    dv: '9',
    birthDate: '1990-03-10',
    email: 'carlos@test.cl',
  },
]

const defaultProps = {
  users: mockUsers,
  loading: false,
  totalPages: 1,
  currentPage: 0,
  onEdit: vi.fn(),
  onDelete: vi.fn().mockResolvedValue(true),
  onChangePage: vi.fn(),
}

describe('UserTable', () => {
  it('renderiza los usuarios de la lista', () => {
    render(<UserTable {...defaultProps} />)
    expect(screen.getByText('Jacqueline Vasquez')).toBeInTheDocument()
    expect(screen.getByText('Carlos Pérez')).toBeInTheDocument()
  })

  it('muestra spinner cuando loading es true', () => {
    render(<UserTable {...defaultProps} users={[]} loading={true} />)
    expect(screen.queryByText('No hay usuarios registrados')).not.toBeInTheDocument()
  })

  it('muestra estado vacío cuando no hay usuarios', () => {
    render(<UserTable {...defaultProps} users={[]} />)
    expect(screen.getByText('No hay usuarios registrados')).toBeInTheDocument()
  })

  it('filtra por searchTerm', () => {
    render(<UserTable {...defaultProps} searchTerm="Carlos" />)
    expect(screen.getByText('Carlos Pérez')).toBeInTheDocument()
    expect(screen.queryByText('Jacqueline Vasquez')).not.toBeInTheDocument()
  })

  it('llama onEdit al hacer click en Editar', async () => {
    const onEdit = vi.fn()
    render(<UserTable {...defaultProps} onEdit={onEdit} />)
    const editBtns = screen.getAllByText('Editar')
    await userEvent.click(editBtns[0])
    expect(onEdit).toHaveBeenCalledWith(mockUsers[0])
  })

  it('abre confirm dialog al hacer click en Eliminar', async () => {
    render(<UserTable {...defaultProps} />)
    const deleteBtns = screen.getAllByText('Eliminar')
    await userEvent.click(deleteBtns[0])
    expect(screen.getByText(/¿Estás seguro de eliminar/)).toBeInTheDocument()
  })

  it('llama onDelete al confirmar eliminación', async () => {
    const onDelete = vi.fn().mockResolvedValue(true)
    render(<UserTable {...defaultProps} onDelete={onDelete} />)
    await userEvent.click(screen.getAllByText('Eliminar')[0])
    const dialog = screen.getByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Eliminar' }))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('muestra paginación cuando totalPages > 1', () => {
    render(<UserTable {...defaultProps} totalPages={3} currentPage={1} />)
    expect(screen.getByText('Página 2 de 3')).toBeInTheDocument()
  })

  it('botón Anterior deshabilitado en página 0', () => {
    render(<UserTable {...defaultProps} totalPages={3} currentPage={0} />)
    expect(screen.getByText('Anterior').closest('button')).toBeDisabled()
  })
})
