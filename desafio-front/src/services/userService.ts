import http from './http'
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types'

const userService = {
  getUsers: async (): Promise<User[]> => {
    const { data } = await http.get<User[]>('/users')
    return data
  },

  getUserById: async (id: number): Promise<User> => {
    const { data } = await http.get<User>(`/users/${id}`)
    return data
  },

  createUser: async (payload: CreateUserDTO): Promise<User> => {
    const { data } = await http.post<User>('/users', payload)
    return data
  },

  updateUser: async (id: number, payload: UpdateUserDTO): Promise<User> => {
    const { data } = await http.put<User>(`/users/${id}`, payload)
    return data
  },

  deleteUser: async (id: number): Promise<void> => {
    await http.delete(`/users/${id}`)
  },
}

export default userService
