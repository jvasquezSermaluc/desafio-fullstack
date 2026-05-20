import React from 'react'
import { User } from 'lucide-react'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type AvatarColor =
  | 'blue'
  | 'green'
  | 'purple'
  | 'orange'
  | 'pink'
  | 'teal'
  | 'gray'

interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: AvatarSize
  color?: AvatarColor
  className?: string
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

const colorClasses: Record<AvatarColor, string> = {
  blue: 'bg-blue-100 text-blue-700',
  green: 'bg-green-100 text-green-700',
  purple: 'bg-purple-100 text-purple-700',
  orange: 'bg-orange-100 text-orange-700',
  pink: 'bg-pink-100 text-pink-700',
  teal: 'bg-teal-100 text-teal-700',
  gray: 'bg-gray-100 text-gray-600',
}

const colorList: AvatarColor[] = [
  'blue', 'green', 'purple', 'orange', 'pink', 'teal',
]

const getInitials = (name: string): string => {
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (
    parts[0].charAt(0).toUpperCase() +
    parts[parts.length - 1].charAt(0).toUpperCase()
  )
}

const getColorFromName = (name: string): AvatarColor => {
  const index =
    name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colorList.length
  return colorList[index]
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  name,
  size = 'md',
  color,
  className = '',
}) => {
  const resolvedColor =
    color ?? (name ? getColorFromName(name) : 'gray')

  return (
    <span
      className={[
        'inline-flex items-center justify-center rounded-full font-semibold shrink-0 overflow-hidden',
        sizeClasses[size],
        !src ? colorClasses[resolvedColor] : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={name ?? alt}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      ) : name ? (
        getInitials(name)
      ) : (
        <User className="h-1/2 w-1/2" aria-hidden="true" />
      )}
    </span>
  )
}

export default Avatar