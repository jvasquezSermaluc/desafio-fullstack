import React, { useEffect, useState } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

interface ToastProps {
  id: number
  type: 'success' | 'error'
  message: string
  onRemove: (id: number) => void
}

const Toast: React.FC<ToastProps> = ({ id, type, message, onRemove }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  const isSuccess = type === 'success'

  return (
    <div
      className={[
        'pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg border bg-white',
        'transition-all duration-300 ease-out',
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8',
        isSuccess ? 'border-green-200' : 'border-red-200',
      ].join(' ')}
      style={{ minWidth: 280, maxWidth: 400 }}
    >
      {isSuccess ? (
        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
      ) : (
        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
      )}
      <p className="text-sm text-gray-700 flex-1">{message}</p>
      <button
        onClick={() => onRemove(id)}
        className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export default Toast
