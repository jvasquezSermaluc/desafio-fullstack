import React from 'react'
import { AlertCircle } from 'lucide-react'

interface ErrorMessageProps {
  message?: string
  className?: string
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  className = '',
}) => {
  if (!message) return null

  return (
    <p
      role="alert"
      className={[
        'flex items-center gap-1.5 text-xs text-red-500 mt-1',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

export default ErrorMessage