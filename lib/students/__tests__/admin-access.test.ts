import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StudentAccessDeniedError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'

vi.mock('../../auth/current-user', () => ({
  getCurrentUser: vi.fn(),
}))

import { getCurrentUser } from '../../auth/current-user'

describe('assertAdminStudentDataAccess', () => {
  beforeEach(() => {
    vi.mocked(getCurrentUser).mockReset()
  })

  it('rejects unauthenticated access', async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    await expect(assertAdminStudentDataAccess()).rejects.toBeInstanceOf(StudentAccessDeniedError)
  })

  it('rejects non-admin users', async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: '1',
      fullName: 'Student User',
      email: 'student@example.com',
      role: 'student',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await expect(assertAdminStudentDataAccess()).rejects.toBeInstanceOf(StudentAccessDeniedError)
  })

  it('allows admin users', async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: '2',
      fullName: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    const user = await assertAdminStudentDataAccess()
    expect(user.role).toBe('admin')
  })
})