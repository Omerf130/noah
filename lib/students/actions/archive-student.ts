'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentNotFoundError } from '../errors'
import { archiveManagedStudent } from '../services/student-service'
import { parseStudentIdParam } from '../validators/student-id'
import { UNAUTHORIZED_STUDENT_MUTATION_ERROR } from './create-student-action-state'
import { INVALID_STUDENT_REQUEST_ERROR } from './update-student-action-state'

import type { ArchiveStudentActionResult } from './archive-student-action-state'

export async function archiveStudentAction(studentId: string): Promise<ArchiveStudentActionResult> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  try {
    await archiveManagedStudent(parsedId.studentId)
    revalidateManagedStudentAdminPaths(parsedId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
    }

    console.error('Archive student failed', {
      error: error instanceof Error ? error.message : 'Unknown archive student error',
    })

    return { status: 'error', message: 'לא ניתן להעביר לסטודנט לארכיון כרגע.' }
  }
}