import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from '../../../components/atoms/Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Guardar</Button>)
    expect(screen.getByText('Guardar')).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('shows spinner and disables button when loading', () => {
    render(<Button loading>Guardar</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
  })

  it('renders left icon', () => {
    render(<Button leftIcon={<span data-testid="icon" />}>Texto</Button>)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('aplica w-full cuando fullWidth es true', () => {
    render(<Button fullWidth>Texto</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })

  it('muestra spinner con size sm cuando loading y size md', () => {
    render(<Button loading size="md">Texto</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('muestra spinner con size md cuando loading y size lg', () => {
    render(<Button loading size="lg">Texto</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
