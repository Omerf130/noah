'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { z } from 'zod'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { MANAGED_STUDENT_STATUSES } from '../constants'
import { StudentNotFoundError } from '../errors'
import { archiveManagedStudent, updateManagedStudentStatus } from '../services/student-service'
import { parseStudentIdParam } from '../validators/student-id'
import { UNAUTHORIZED_STUDENT_MUTATION_ERROR } from './create-student-action-state'
import { INVALID_STUDENT_REQUEST_ERROR } from './update-student-action-state'
import type { UpdateStudentStatusResult } from './update-student-status-action-state'

const statusSchema = z.enum(MANAGED_STUDENT_STATUSES)

export async function updateStudentStatusAction(
  studentId: string,
  nextStatus: string,
  options?: { confirmArchive?: boolean },
): Promise<UpdateStudentStatusResult> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  const parsedStatus = statusSchema.safeParse(nextStatus)
  if (!parsedStatus.success) {
    return { status: 'error', message: 'סטטוס לא תקין.' }
  }

  if (parsedStatus.data === 'archived' && !options?.confirmArchive) {
    return {
      status: 'error',
      message: 'נדרש אישור לפני העברה לארכיון.',
      requiresArchiveConfirmation: true,
    }
  }

  try {
    if (parsedStatus.data === 'archived') {
      await archiveManagedStudent(parsedId.studentId)
    } else {
      await updateManagedStudentStatus(parsedId.studentId, parsedStatus.data)
    }

    revalidateManagedStudentAdminPaths(parsedId.studentId)

    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
    }

    console.error('Update student status failed', {
      error: error instanceof Error ? error.message : 'Unknown status update error',
    })

    return { status: 'error', message: 'לא ניתן לעדכן את הסטטוס כרגע.' }
  }
}