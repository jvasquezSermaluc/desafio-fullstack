import React from 'react'
import Toast from '../atoms/Toast'
import { ToastItem } from '../../context/toast.context'

interface ToastContainerProps {
  toasts: ToastItem[]
  onRemove: (id: number) => void
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  if (toasts.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onRemove={onRemove} />
      ))}
    </div>
  )
}

export default ToastContainer
