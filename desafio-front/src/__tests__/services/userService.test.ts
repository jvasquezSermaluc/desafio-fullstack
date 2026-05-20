import { describe, it, expect, vi, beforeEach } from 'vitest'
import userService from '../../services/userService'
import http from '../../services/http'
import { User } from '../../types/user.types'

vi.mock('../../services/http', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}))

const mockUser: User = {
  id: 1,
  firstName: 'Jacqueline',
  lastName: 'Vasquez',
  rut: 16280087,
  dv: '6',
  birthDate: '2000-01-01',
  email: 'jacqueline@test.cl',
}

describe('userService', () => {
  beforeEach(() => vi.clearAllMocks())

  it('getUsers llama GET /users y retorna el array', async () => {
    vi.mocked(http.get).mockResolvedValue({ data: [mockUser] })
    const result = await userService.getUsers()
    expect(http.get).toHaveBeenCalledWith('/users')
    expect(result).toEqual([mockUser])
  })

  it('getUserById llama GET /users/:id y retorna el usuario', async () => {
    vi.mocked(http.get).mockResolvedValue({ data: mockUser })
    const result = await userService.getUserById(1)
    expect(http.get).toHaveBeenCalledWith('/users/1')
    expect(result).toEqual(mockUser)
  })

  it('createUser llama POST /users con el payload y retorna el usuario', async () => {
    const payload = {
      firstName: 'Jacqueline',
      lastName: 'Vasquez',
      rut: 16280087,
      dv: '6',
      birthDate: '2000-01-01',
      email: 'jacqueline@test.cl',
      password: 'Pass123!',
    }
    vi.mocked(http.post).mockResolvedValue({ data: mockUser })
    const result = await userService.createUser(payload)
    expect(http.post).toHaveBeenCalledWith('/users', payload)
    expect(result).toEqual(mockUser)
  })

  it('updateUser llama PUT /users/:id con el payload y retorna el usuario', async () => {
    const payload = { firstName: 'Jackie' }
    const updated = { ...mockUser, firstName: 'Jackie' }
    vi.mocked(http.put).mockResolvedValue({ data: updated })
    const result = await userService.updateUser(1, payload)
    expect(http.put).toHaveBeenCalledWith('/users/1', payload)
    expect(result).toEqual(updated)
  })

  it('deleteUser llama DELETE /users/:id', async () => {
    vi.mocked(http.delete).mockResolvedValue({})
    await userService.deleteUser(1)
    expect(http.delete).toHaveBeenCalledWith('/users/1')
  })

  it('getUsers lanza error si la API falla', async () => {
    vi.mocked(http.get).mockRejectedValue(new Error('Sin conexión'))
    await expect(userService.getUsers()).rejects.toThrow('Sin conexión')
  })
})
