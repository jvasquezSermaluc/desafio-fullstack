import React from 'react'

type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg'
type SpinnerColor = 'blue' | 'white' | 'gray' | 'current'

interface SpinnerProps {
  size?: SpinnerSize
  color?: SpinnerColor
  className?: string
}

const sizeClasses: Record<SpinnerSize, string> = {
  xs: 'h-3 w-3 border',
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-8 w-8 border-[3px]',
}

const colorClasses: Record<SpinnerColor, string> = {
  blue: 'border-blue-200 border-t-blue-600',
  white: 'border-white/30 border-t-white',
  gray: 'border-gray-200 border-t-gray-600',
  current: 'border-current/20 border-t-current',
}

const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'blue',
  className = '',
}) => {
  return (
    <span
      role="status"
      aria-label="Cargando"
      className={[
        'inline-block rounded-full animate-spin',
        sizeClasses[size],
        colorClasses[color],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export default Spinner