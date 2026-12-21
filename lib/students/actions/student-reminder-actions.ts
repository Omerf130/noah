'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentNotFoundError, StudentReminderNotFoundError } from '../errors'
import {
  completeStudentReminder,
  createStudentReminder,
  deleteStudentReminder,
  reopenStudentReminder,
  updateStudentReminder,
} from '../services/student-reminder-service'
import { parseAdminStudentReminderForm } from '../validators/admin-student-reminder'
import { objectIdSchema } from '../validators/object-id'
import { parseStudentIdParam } from '../validators/student-id'
import { mapZodFieldErrors } from './student-action-utils'
import { UNAUTHORIZED_STUDENT_MUTATION_ERROR } from './create-student-action-state'
import { INVALID_STUDENT_REQUEST_ERROR } from './update-student-action-state'
import type { StudentReminderMutationState } from './student-reminder-action-state'

export async function createStudentReminderAction(
  studentId: string,
  _prevState: StudentReminderMutationState,
  formData: FormData,
): Promise<StudentReminderMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  if (!parsedStudentId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  const parsed = parseAdminStudentReminderForm(formData)
  if (!parsed.success) {
    return { status: 'error', fieldErrors: mapZodFieldErrors(parsed.error) }
  }

  try {
    await createStudentReminder(parsedStudentId.studentId, parsed.data)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
    }

    return { status: 'error', message: 'לא ניתן לשמור את התזכורת.' }
  }
}

export async function updateStudentReminderAction(
  studentId: string,
  reminderId: string,
  _prevState: StudentReminderMutationState,
  formData: FormData,
): Promise<StudentReminderMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedReminderId = objectIdSchema.safeParse(reminderId)
  if (!parsedStudentId.success || !parsedReminderId.success) {
    return { status: 'error', message: 'התזכורת לא נמצאה.' }
  }

  const parsed = parseAdminStudentReminderForm(formData)
  if (!parsed.success) {
    return { status: 'error', fieldErrors: mapZodFieldErrors(parsed.error) }
  }

  try {
    await updateStudentReminder(parsedReminderId.data, parsedStudentId.studentId, parsed.data)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentReminderNotFoundError) {
      return { status: 'error', message: 'התזכורת לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן לעדכן את התזכורת.' }
  }
}

export async function completeStudentReminderAction(
  studentId: string,
  reminderId: string,
): Promise<StudentReminderMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedReminderId = objectIdSchema.safeParse(reminderId)
  if (!parsedStudentId.success || !parsedReminderId.success) {
    return { status: 'error', message: 'התזכורת לא נמצאה.' }
  }

  try {
    await completeStudentReminder(parsedReminderId.data, parsedStudentId.studentId)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentReminderNotFoundError) {
      return { status: 'error', message: 'התזכורת לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן לעדכן את התזכורת.' }
  }
}

export async function reopenStudentReminderAction(
  studentId: string,
  reminderId: string,
): Promise<StudentReminderMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedReminderId = objectIdSchema.safeParse(reminderId)
  if (!parsedStudentId.success || !parsedReminderId.success) {
    return { status: 'error', message: 'התזכורת לא נמצאה.' }
  }

  try {
    await reopenStudentReminder(parsedReminderId.data, parsedStudentId.studentId)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentReminderNotFoundError) {
      return { status: 'error', message: 'התזכורת לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן לעדכן את התזכורת.' }
  }
}

export async function deleteStudentReminderAction(
  studentId: string,
  reminderId: string,
): Promise<StudentReminderMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedReminderId = objectIdSchema.safeParse(reminderId)
  if (!parsedStudentId.success || !parsedReminderId.success) {
    return { status: 'error', message: 'התזכורת לא נמצאה.' }
  }

  try {
    await deleteStudentReminder(parsedReminderId.data, parsedStudentId.studentId)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentReminderNotFoundError) {
      return { status: 'error', message: 'התזכורת לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן למחוק את התזכורת.' }
  }
}