import React, { useState } from 'react'
import { Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import UserAvatar from '../../molecules/UserAvatar'
import Button from '../../atoms/Button'
import Badge from '../../atoms/Badge'
import Spinner from '../../atoms/Spinner'
import ConfirmDialog from '../../molecules/ConfirmDialog'
import { User } from '../../../types/user.types'

interface UserTableProps {
  users: User[]
  loading: boolean
  totalPages: number
  currentPage: number
  searchTerm?: string
  onEdit: (user: User) => void
  onDelete: (id: number) => Promise<boolean>
  onChangePage: (page: number) => void
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  loading,
  totalPages,
  currentPage,
  searchTerm = '',
  onEdit,
  onDelete,
  onChangePage,
}) => {
  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = searchTerm.trim()
    ? users.filter((u) => {
        const term = searchTerm.toLowerCase()
        return (
          u.firstName.toLowerCase().includes(term) ||
          u.lastName.toLowerCase().includes(term) ||
          u.email.toLowerCase().includes(term) ||
          String(u.rut).includes(term)
        )
      })
    : users

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return
    setDeleting(true)
    await onDelete(userToDelete.id)
    setDeleting(false)
    setUserToDelete(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" color="blue" />
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2">
        <p className="text-sm font-medium text-gray-500">No hay usuarios registrados</p>
        <p className="text-xs text-gray-400">Crea el primero usando el botón de arriba</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-gray-500">Usuario</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">RUT</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Correo</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Nacimiento</th>
              <th className="text-right px-4 py-3 font-medium text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((user) => (
              <tr key={user.id} className="bg-white hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <UserAvatar firstName={user.firstName} lastName={user.lastName} showName />
                </td>
                <td className="px-4 py-3">
                  <Badge label={`${user.rut}-${user.dv}`} variant="default" size="sm" />
                </td>
                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                <td className="px-4 py-3 text-gray-600">
                  {new Date(user.birthDate).toLocaleDateString('es-CL')}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(user)}
                      leftIcon={<Pencil className="h-4 w-4" />}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setUserToDelete(user)}
                      leftIcon={<Trash2 className="h-4 w-4 text-red-500" />}
                      className="text-red-500 hover:bg-red-50"
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-xs text-gray-500">
            Página {currentPage + 1} de {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onChangePage(currentPage - 1)}
              disabled={currentPage === 0}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
            >
              Anterior
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onChangePage(currentPage + 1)}
              disabled={currentPage + 1 >= totalPages}
              rightIcon={<ChevronRight className="h-4 w-4" />}
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!userToDelete}
        title="Eliminar usuario"
        description={
          userToDelete
            ? `¿Estás seguro de eliminar a ${userToDelete.firstName} ${userToDelete.lastName}? Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel="Eliminar"
        variant="danger"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setUserToDelete(null)}
      />
    </div>
  )
}

export default UserTable
