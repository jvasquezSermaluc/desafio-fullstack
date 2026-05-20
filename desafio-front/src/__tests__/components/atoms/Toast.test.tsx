import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Toast from '../../../components/atoms/Toast'

describe('Toast', () => {
  it('renders the message', () => {
    render(<Toast id={1} type="success" message="Operación exitosa" onRemove={vi.fn()} />)
    expect(screen.getByText('Operación exitosa')).toBeInTheDocument()
  })

  it('calls onRemove when close button is clicked', async () => {
    const onRemove = vi.fn()
    render(<Toast id={42} type="error" message="Error" onRemove={onRemove} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onRemove).toHaveBeenCalledWith(42)
  })

  it('renders success and error variants without crashing', () => {
    const { rerender } = render(
      <Toast id={1} type="success" message="OK" onRemove={vi.fn()} />
    )
    expect(screen.getByText('OK')).toBeInTheDocument()

    rerender(<Toast id={1} type="error" message="Fallo" onRemove={vi.fn()} />)
    expect(screen.getByText('Fallo')).toBeInTheDocument()
  })
})
