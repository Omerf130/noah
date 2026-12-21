import { revalidatePath } from 'next/cache'

export function revalidateManagedStudentAdminPaths(studentId?: string): void {
  revalidatePath('/admin')
  revalidatePath('/admin/students')

  if (studentId) {
    revalidatePath(`/admin/students/${studentId}`)
  }
}