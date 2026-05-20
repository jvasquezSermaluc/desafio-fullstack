import React, { useState } from 'react'
import Input from '../atoms/Input'
import Button from '../atoms/Button'
import { Search, X } from 'lucide-react'

interface SearchBarProps {
  placeholder?: string
  onSearch: (value: string) => void
  onClear?: () => void
  disabled?: boolean
  className?: string
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Buscar...',
  onSearch,
  onClear,
  disabled = false,
  className = '',
}) => {
  const [value, setValue] = useState('')

  const handleSearch = () => {
    if (value.trim()) onSearch(value.trim())
  }

  const handleClear = () => {
    setValue('')
    onSearch('')
    onClear?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className={['flex items-center gap-2', className].filter(Boolean).join(' ')}>
      <Input
        type="search"
        value={value}
        onChange={(e) => { setValue(e.target.value); onSearch(e.target.value) }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        leftIcon={<Search className="h-4 w-4" />}
        rightIcon={
          value ? (
            <button
              type="button"
              aria-label="Limpiar búsqueda"
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null
        }
      />
      <Button
        variant="primary"
        size="md"
        onClick={handleSearch}
        disabled={disabled || !value.trim()}
      >
        Buscar
      </Button>
    </div>
  )
}

export default SearchBar