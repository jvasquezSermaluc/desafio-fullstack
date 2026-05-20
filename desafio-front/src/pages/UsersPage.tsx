import React, { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import UserTable from '../components/organisms/users/UserTable'
import UserForm from '../components/organisms/users/UserForm'
import SearchBar from '../components/molecules/SearchBar'
import Button from '../components/atoms/Button'
import useUsers from '../hooks/useUsers'
import { User } from '../types/user.types'

const UsersPage: React.FC = () => {
  const {
    users,
    loading,
    totalPages,
    currentPage,
    fetchUsers,
    createUser,
    editUser,
    deleteUser,
    changePage,
  } = useUsers()

  const [showForm, setShowForm] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setShowForm(true)
  }

  const handleCreate = () => {
    setSelectedUser(undefined)
    setShowForm(true)
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setSelectedUser(undefined)
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setSelectedUser(undefined)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
              U
            </div>
            <span className="text-sm font-semibold text-gray-800">
              Gestión de usuarios
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold text-gray-900">Usuarios</h1>
          <p className="text-sm text-gray-500">Administra los usuarios del sistema</p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <SearchBar
            placeholder="Buscar por nombre o correo..."
            onSearch={setSearchTerm}
            onClear={() => setSearchTerm('')}
            className="w-full sm:w-80"
          />
          <Button
            variant="primary"
            size="md"
            onClick={handleCreate}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Nuevo usuario
          </Button>
        </div>

        {showForm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={handleFormCancel}
            />
            <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6">
              <button
                onClick={handleFormCancel}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <UserForm
                user={selectedUser}
                createUser={createUser}
                editUser={editUser}
                onSuccess={handleFormSuccess}
                onCancel={handleFormCancel}
              />
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
          <UserTable
            users={users}
            loading={loading}
            totalPages={totalPages}
            currentPage={currentPage}
            searchTerm={searchTerm}
            onEdit={handleEdit}
            onDelete={deleteUser}
            onChangePage={changePage}
          />
        </div>
      </main>
    </div>
  )
}

export default UsersPage
