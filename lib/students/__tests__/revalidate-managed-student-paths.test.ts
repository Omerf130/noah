import { describe, expect, it, vi } from 'vitest'

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))

import { revalidatePath } from 'next/cache'
import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'

describe('revalidateManagedStudentAdminPaths', () => {
  it('revalidates dashboard and student list paths', () => {
    vi.mocked(revalidatePath).mockClear()
    revalidateManagedStudentAdminPaths()

    expect(revalidatePath).toHaveBeenCalledWith('/admin')
    expect(revalidatePath).toHaveBeenCalledWith('/admin/students')
    expect(revalidatePath).toHaveBeenCalledTimes(2)
  })

  it('includes student profile path when student id is provided', () => {
    vi.mocked(revalidatePath).mockClear()
    revalidateManagedStudentAdminPaths('abc123')

    expect(revalidatePath).toHaveBeenCalledWith('/admin/students/abc123')
    expect(revalidatePath).toHaveBeenCalledTimes(3)
  })
})