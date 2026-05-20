import { useCallback, useState } from 'react'
import { useToast } from '../context/toast.context'
import userService from '../services/userService'
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types'

const PAGE_SIZE = 10

const useUsers = () => {
  const { success, error: toastError } = useToast()

  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)

  const totalPages = Math.ceil(users.length / PAGE_SIZE)

  const fetchUsers = useCallback(async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const data = await userService.getUsers()
      setUsers(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al obtener usuarios'
      toastError(message)
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const createUser = useCallback(async (payload: CreateUserDTO): Promise<boolean> => {
    try {
      const newUser = await userService.createUser(payload)
      setUsers((prev) => [...prev, newUser])
      success('Usuario creado correctamente')
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al crear el usuario'
      toastError(message)
      return false
    }
  }, [])

  const editUser = useCallback(async (id: number, payload: UpdateUserDTO): Promise<boolean> => {
    try {
      const updated = await userService.updateUser(id, payload)
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)))
      success('Usuario actualizado correctamente')
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al actualizar el usuario'
      toastError(message)
      return false
    }
  }, [])

  const deleteUser = useCallback(async (id: number): Promise<boolean> => {
    try {
      await userService.deleteUser(id)
      setUsers((prev) => prev.filter((u) => u.id !== id))
      success('Usuario eliminado correctamente')
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al eliminar el usuario'
      toastError(message)
      return false
    }
  }, [])

  const changePage = useCallback((page: number) => {
    setCurrentPage(page)
  }, [])

  return {
    users,
    loading,
    error,
    currentPage,
    totalPages,
    pageSize: PAGE_SIZE,
    fetchUsers,
    createUser,
    editUser,
    deleteUser,
    changePage,
  }
}

export default useUsers
