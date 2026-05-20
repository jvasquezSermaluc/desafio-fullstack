import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import UserAvatar from '../../../components/molecules/UserAvatar'

describe('UserAvatar', () => {
  it('muestra el nombre completo cuando showName es true', () => {
    render(<UserAvatar firstName="Jacqueline" lastName="Vasquez" showName />)
    expect(screen.getByText('Jacqueline Vasquez')).toBeInTheDocument()
  })

  it('no muestra el nombre cuando showName es false', () => {
    render(<UserAvatar firstName="Jacqueline" lastName="Vasquez" />)
    expect(screen.queryByText('Jacqueline Vasquez')).not.toBeInTheDocument()
  })

  it('muestra badge Activo con status active y showName', () => {
    render(<UserAvatar firstName="Juan" lastName="Pérez" status="active" showName />)
    expect(screen.getByText('Activo')).toBeInTheDocument()
  })

  it('muestra badge Inactivo con status inactive y showName', () => {
    render(<UserAvatar firstName="Juan" lastName="Pérez" status="inactive" showName />)
    expect(screen.getByText('Inactivo')).toBeInTheDocument()
  })

  it('muestra indicador de status sin showName', () => {
    const { container } = render(
      <UserAvatar firstName="Juan" lastName="Pérez" status="active" />
    )
    expect(container.querySelector('.bg-green-500')).toBeInTheDocument()
  })

  it('indicador gris para status inactive', () => {
    const { container } = render(
      <UserAvatar firstName="Juan" lastName="Pérez" status="inactive" />
    )
    expect(container.querySelector('.bg-gray-400')).toBeInTheDocument()
  })
})
