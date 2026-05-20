import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ToastProvider } from '../../context/toast.context'
import useUsers from '../../hooks/useUsers'
import userService from '../../services/userService'
import { User } from '../../types/user.types'

vi.mock('../../services/userService')

const mockUser: User = {
  id: 1,
  firstName: 'Jacqueline',
  lastName: 'Vasquez',
  rut: 16280087,
  dv: '6',
  birthDate: '2000-01-01',
  email: 'jacqueline@test.cl',
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ToastProvider>{children}</ToastProvider>
)

describe('useUsers', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetchUsers populates users array', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([mockUser])

    const { result } = renderHook(() => useUsers(), { wrapper })

    expect(result.current.users).toHaveLength(0)

    await act(async () => {
      await result.current.fetchUsers()
    })

    expect(result.current.users).toHaveLength(1)
    expect(result.current.users[0].email).toBe('jacqueline@test.cl')
  })

  it('fetchUsers sets loading correctly', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([])

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    expect(result.current.loading).toBe(false)
  })

  it('createUser adds user to list', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([])
    vi.mocked(userService.createUser).mockResolvedValue(mockUser)

    const { result } = renderHook(() => useUsers(), { wrapper })

    let success: boolean
    await act(async () => {
      success = await result.current.createUser({
        firstName: 'Jacqueline',
        lastName: 'Vasquez',
        rut: 16280087,
        dv: '6',
        birthDate: '2000-01-01',
        email: 'jacqueline@test.cl',
        password: 'Pass123!',
      })
    })

    expect(success!).toBe(true)
    expect(result.current.users).toHaveLength(1)
  })

  it('deleteUser removes user from list', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([mockUser])
    vi.mocked(userService.deleteUser).mockResolvedValue()

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    expect(result.current.users).toHaveLength(1)

    await act(async () => {
      await result.current.deleteUser(1)
    })

    expect(result.current.users).toHaveLength(0)
  })

  it('editUser updates user in list', async () => {
    const updated = { ...mockUser, firstName: 'Jackie' }
    vi.mocked(userService.getUsers).mockResolvedValue([mockUser])
    vi.mocked(userService.updateUser).mockResolvedValue(updated)

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    await act(async () => {
      await result.current.editUser(1, { firstName: 'Jackie' })
    })

    expect(result.current.users[0].firstName).toBe('Jackie')
  })

  it('createUser returns false on API error', async () => {
    vi.mocked(userService.createUser).mockRejectedValue(new Error('RUT duplicado'))

    const { result } = renderHook(() => useUsers(), { wrapper })

    let success: boolean
    await act(async () => {
      success = await result.current.createUser({
        firstName: 'Test',
        lastName: 'User',
        rut: 123,
        dv: '1',
        birthDate: '2000-01-01',
        email: 'test@test.cl',
        password: 'Pass123!',
      })
    })

    expect(success!).toBe(false)
    expect(result.current.users).toHaveLength(0)
  })

  it('fetchUsers sets error on API failure', async () => {
    vi.mocked(userService.getUsers).mockRejectedValue(new Error('Sin conexión'))

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    expect(result.current.error).toBe('Sin conexión')
    expect(result.current.loading).toBe(false)
    expect(result.current.users).toHaveLength(0)
  })

  it('editUser returns false on API error', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([mockUser])
    vi.mocked(userService.updateUser).mockRejectedValue(new Error('Conflicto'))

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    let success: boolean
    await act(async () => {
      success = await result.current.editUser(1, { firstName: 'Fail' })
    })

    expect(success!).toBe(false)
    expect(result.current.users[0].firstName).toBe('Jacqueline')
  })

  it('deleteUser returns false on API error', async () => {
    vi.mocked(userService.getUsers).mockResolvedValue([mockUser])
    vi.mocked(userService.deleteUser).mockRejectedValue(new Error('No encontrado'))

    const { result } = renderHook(() => useUsers(), { wrapper })

    await act(async () => {
      await result.current.fetchUsers()
    })

    let success: boolean
    await act(async () => {
      success = await result.current.deleteUser(1)
    })

    expect(success!).toBe(false)
    expect(result.current.users).toHaveLength(1)
  })
})
