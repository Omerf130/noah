'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentUserLinkError } from '../errors'
import {
  createManagedStudent,
  findPotentialStudentDuplicates,
} from '../services/student-service'
import {
  extractAllowlistedAdminStudentFormFields,
  parseAdminStudentFormInput,
  preserveAdminStudentFormValues,
} from '../validators/admin-student-form'
import { mapZodFieldErrors } from './student-action-utils'
import {
  DUPLICATE_STUDENT_WARNING_MESSAGE,
  GENERIC_CREATE_STUDENT_ERROR,
  UNAUTHORIZED_STUDENT_MUTATION_ERROR,
  type CreateStudentActionState,
} from './create-student-action-state'

export async function createStudentAction(
  _prevState: CreateStudentActionState,
  formData: FormData,
): Promise<CreateStudentActionState> {
  const user = await getCurrentUser()

  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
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

  const duplicates = await findPotentialStudentDuplicates({
    email: parsed.data.email,
    phone: parsed.data.phone,
  })

  if (duplicates.length > 0 && !parsed.data.acknowledgeDuplicates) {
    return {
      status: 'duplicate_confirmation',
      message: DUPLICATE_STUDENT_WARNING_MESSAGE,
      duplicateCandidates: duplicates,
      values: preservedValues,
    }
  }

  try {
    const studentId = await createManagedStudent(parsed.data)
    revalidateManagedStudentAdminPaths()

    return {
      status: 'success',
      studentId,
    }
  } catch (error) {
    if (error instanceof StudentUserLinkError) {
      return {
        status: 'error',
        message: 'קישור משתמש לא תקין לסטודנט.',
        values: preservedValues,
      }
    }

    console.error('Create student failed', {
      error: error instanceof Error ? error.message : 'Unknown create student error',
    })

    return {
      status: 'error',
      message: GENERIC_CREATE_STUDENT_ERROR,
      values: preservedValues,
    }
  }
}