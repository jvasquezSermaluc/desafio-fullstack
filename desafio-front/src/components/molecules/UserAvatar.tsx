import React from 'react'
import Avatar from '../atoms/Avatar'
import Badge from '../atoms/Badge'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type UserStatus = 'active' | 'inactive'

interface UserAvatarProps {
  firstName: string
  lastName: string
  src?: string
  status?: UserStatus
  size?: AvatarSize
  showName?: boolean
  className?: string
}

const statusConfig: Record<UserStatus, { label: string; variant: 'success' | 'danger' }> = {
  active: { label: 'Activo', variant: 'success' },
  inactive: { label: 'Inactivo', variant: 'danger' },
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  firstName,
  lastName,
  src,
  status,
  size = 'md',
  showName = false,
  className = '',
}) => {
  const fullName = `${firstName} ${lastName}`

  return (
    <div className={['flex items-center gap-2', className].filter(Boolean).join(' ')}>
      <div className="relative inline-flex">
        <Avatar src={src} name={fullName} size={size} />
        {status && (
          <span
            className={[
              'absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white',
              status === 'active' ? 'bg-green-500' : 'bg-gray-400',
            ].join(' ')}
          />
        )}
      </div>
      {showName && (
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-gray-900 truncate">{fullName}</span>
          {status && (
            <Badge
              label={statusConfig[status].label}
              variant={statusConfig[status].variant}
              size="sm"
              dot
            />
          )}
        </div>
      )}
    </div>
  )
}

export default UserAvatar