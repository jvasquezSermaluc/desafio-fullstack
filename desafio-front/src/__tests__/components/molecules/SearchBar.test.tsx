import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '../../../components/molecules/SearchBar'

describe('SearchBar', () => {
  it('renders with placeholder', () => {
    render(<SearchBar placeholder="Buscar..." onSearch={vi.fn()} onClear={vi.fn()} />)
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument()
  })

  it('calls onSearch when typing', async () => {
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} onClear={vi.fn()} />)
    await userEvent.type(screen.getByRole('searchbox'), 'Juan')
    expect(onSearch).toHaveBeenCalledWith('Juan')
  })

  it('calls onClear and resets value when X is clicked', async () => {
    const onSearch = vi.fn()
    const onClear = vi.fn()
    render(<SearchBar onSearch={onSearch} onClear={onClear} />)
    const input = screen.getByRole('searchbox')
    await userEvent.type(input, 'Juan')
    await userEvent.click(screen.getByRole('button', { name: 'Limpiar búsqueda' }))
    expect(onClear).toHaveBeenCalled()
    expect(input).toHaveValue('')
  })
})
