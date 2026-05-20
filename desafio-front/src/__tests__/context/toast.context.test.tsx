import { describe, it, expect } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ToastProvider, useToast } from '../../context/toast.context'

const SuccessButton = () => {
  const { success } = useToast()
  return <button onClick={() => success('Creado correctamente')}>ok</button>
}

const ErrorButton = () => {
  const { error } = useToast()
  return <button onClick={() => error('Algo salió mal')}>fail</button>
}

describe('ToastContext', () => {
  it('shows success toast on success()', async () => {
    render(
      <ToastProvider>
        <SuccessButton />
      </ToastProvider>
    )
    await userEvent.click(screen.getByText('ok'))
    expect(screen.getByText('Creado correctamente')).toBeInTheDocument()
  })

  it('shows error toast on error()', async () => {
    render(
      <ToastProvider>
        <ErrorButton />
      </ToastProvider>
    )
    await userEvent.click(screen.getByText('fail'))
    expect(screen.getByText('Algo salió mal')).toBeInTheDocument()
  })

  it('removes toast when close button is clicked', async () => {
    render(
      <ToastProvider>
        <SuccessButton />
      </ToastProvider>
    )
    await userEvent.click(screen.getByText('ok'))
    expect(screen.getByText('Creado correctamente')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '' }))
    expect(screen.queryByText('Creado correctamente')).not.toBeInTheDocument()
  })
})
