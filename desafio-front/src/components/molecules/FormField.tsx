import React from 'react'
import Label from '../atoms/Label'
import Input from '../atoms/Input'
import ErrorMessage from '../atoms/ErrorMessage'

type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'

interface FormFieldProps {
  id: string
  label: string
  type?: InputType
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  required?: boolean
  optional?: boolean
  disabled?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  className?: string
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  optional = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
}) => {
  return (
    <div className={['flex flex-col gap-1.5', className].filter(Boolean).join(' ')}>
      <Label htmlFor={id} required={required} optional={optional}>
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        variant={error ? 'error' : 'default'}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
      />
      <ErrorMessage message={error} />
    </div>
  )
}

export default FormField