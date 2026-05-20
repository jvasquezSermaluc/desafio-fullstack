import React from 'react'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
  optional?: boolean
}

const Label: React.FC<LabelProps> = ({
  children,
  required = false,
  optional = false,
  className = '',
  ...props
}) => {
  return (
    <label
      className={[
        'inline-flex items-center gap-1 text-sm font-medium text-gray-700',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
      {required && (
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
      )}
      {optional && (
        <span className="text-xs font-normal text-gray-400">(opcional)</span>
      )}
    </label>
  )
}

export default Label