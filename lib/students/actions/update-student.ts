'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentNotFoundError, StudentUserLinkError } from '../errors'
import {
  findPotentialStudentDuplicates,
  updateManagedStudent,
} from '../services/student-service'
import {
  extractAllowlistedAdminStudentFormFields,
  parseAdminStudentFormInput,
  preserveAdminStudentFormValues,
} from '../validators/admin-student-form'
import { parseStudentIdParam } from '../validators/student-id'
import { mapZodFieldErrors } from './student-action-utils'
import {
  DUPLICATE_STUDENT_WARNING_MESSAGE,
  UNAUTHORIZED_STUDENT_MUTATION_ERROR,
} from './create-student-action-state'
import {
  GENERIC_UPDATE_STUDENT_ERROR,
  INVALID_STUDENT_REQUEST_ERROR,
  type UpdateStudentActionState,
} from './update-student-action-state'

export async function updateStudentAction(
  studentId: string,
  _prevState: UpdateStudentActionState,
  formData: FormData,
): Promise<UpdateStudentActionState> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  const raw = extractAllowlistedAdminStudentFormFields(formData)
  const preservedValues = preserveAdminStudentFormValues(raw)
  const parsed = parseAdminStudentFormInput(raw)

  if (!parsed.success) {
    return {
      status: 'error',
      fieldErrors: mapZodFieldErrors(parsed.error),
      values: preservedValues,
    }
  }

  const duplicates = await findPotentialStudentDuplicates(
    {
      email: parsed.data.email,
      phone: parsed.data.phone,
    },
    parsedId.studentId,
  )

  if (duplicates.length > 0 && !parsed.data.acknowledgeDuplicates) {
    return {
      status: 'duplicate_confirmation',
      message: DUPLICATE_STUDENT_WARNING_MESSAGE,
      duplicateCandidates: duplicates,
      values: preservedValues,
    }
  }

  try {
    await updateManagedStudent(parsedId.studentId, parsed.data)
    revalidateManagedStudentAdminPaths(parsedId.studentId)

    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR, values: preservedValues }
    }

    if (error instanceof StudentUserLinkError) {
      return {
        status: 'error',
        message: 'קישור משתמש לא תקין לסטודנט.',
        values: preservedValues,
      }
    }

    console.error('Update student failed', {
      error: error instanceof Error ? error.message : 'Unknown update student error',
    })

    return {
      status: 'error',
      message: GENERIC_UPDATE_STUDENT_ERROR,
      values: preservedValues,
    }
  }
}