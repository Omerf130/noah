'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentNotFoundError, StudentValidationError } from '../errors'
import { restoreManagedStudent } from '../services/student-service'
import { parseStudentIdParam } from '../validators/student-id'
import { UNAUTHORIZED_STUDENT_MUTATION_ERROR } from './create-student-action-state'
import { INVALID_STUDENT_REQUEST_ERROR } from './update-student-action-state'

import type { RestoreStudentActionResult } from './restore-student-action-state'

export async function restoreStudentAction(studentId: string): Promise<RestoreStudentActionResult> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  try {
    await restoreManagedStudent(parsedId.studentId)
    revalidateManagedStudentAdminPaths(parsedId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
    }

    if (error instanceof StudentValidationError) {
      return { status: 'error', message: 'ניתן לשחזר רק סטודנטים בארכיון.' }
    }

    console.error('Restore student failed', {
      error: error instanceof Error ? error.message : 'Unknown restore student error',
    })

    return { status: 'error', message: 'לא ניתן לשחזר את הסטודנט כרגע.' }
  }
}