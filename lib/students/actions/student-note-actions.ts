'use server'

import { revalidateManagedStudentAdminPaths } from '../revalidate-managed-student-paths'
import { requireAdminRole } from '../../auth/authorization'
import { getCurrentUser } from '../../auth/current-user'
import { StudentNoteNotFoundError, StudentNotFoundError } from '../errors'
import {
  createStudentNote,
  deleteStudentNote,
  updateStudentNote,
} from '../services/student-note-service'
import { parseAdminStudentNoteForm } from '../validators/admin-student-note'
import { objectIdSchema } from '../validators/object-id'
import { parseStudentIdParam } from '../validators/student-id'
import { mapZodFieldErrors } from './student-action-utils'
import { UNAUTHORIZED_STUDENT_MUTATION_ERROR } from './create-student-action-state'
import { INVALID_STUDENT_REQUEST_ERROR } from './update-student-action-state'
import type { StudentNoteMutationState } from './student-note-action-state'

export async function createStudentNoteAction(
  studentId: string,
  _prevState: StudentNoteMutationState,
  formData: FormData,
): Promise<StudentNoteMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  if (!parsedStudentId.success) {
    return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
  }

  const parsed = parseAdminStudentNoteForm(formData)
  if (!parsed.success) {
    return { status: 'error', fieldErrors: mapZodFieldErrors(parsed.error) }
  }

  try {
    await createStudentNote(parsedStudentId.studentId, parsed.data, user.id)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return { status: 'error', message: INVALID_STUDENT_REQUEST_ERROR }
    }

    return { status: 'error', message: 'לא ניתן לשמור את ההערה.' }
  }
}

export async function updateStudentNoteAction(
  studentId: string,
  noteId: string,
  _prevState: StudentNoteMutationState,
  formData: FormData,
): Promise<StudentNoteMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedNoteId = objectIdSchema.safeParse(noteId)
  if (!parsedStudentId.success || !parsedNoteId.success) {
    return { status: 'error', message: 'ההערה לא נמצאה.' }
  }

  const parsed = parseAdminStudentNoteForm(formData)
  if (!parsed.success) {
    return { status: 'error', fieldErrors: mapZodFieldErrors(parsed.error) }
  }

  try {
    await updateStudentNote(parsedNoteId.data, parsedStudentId.studentId, parsed.data)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNoteNotFoundError) {
      return { status: 'error', message: 'ההערה לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן לעדכן את ההערה.' }
  }
}

export async function deleteStudentNoteAction(
  studentId: string,
  noteId: string,
): Promise<StudentNoteMutationState> {
  const user = await getCurrentUser()
  if (!user || !requireAdminRole(user.role)) {
    return { status: 'error', message: UNAUTHORIZED_STUDENT_MUTATION_ERROR }
  }

  const parsedStudentId = parseStudentIdParam(studentId)
  const parsedNoteId = objectIdSchema.safeParse(noteId)
  if (!parsedStudentId.success || !parsedNoteId.success) {
    return { status: 'error', message: 'ההערה לא נמצאה.' }
  }

  try {
    await deleteStudentNote(parsedNoteId.data, parsedStudentId.studentId)
    revalidateManagedStudentAdminPaths(parsedStudentId.studentId)
    return { status: 'success' }
  } catch (error) {
    if (error instanceof StudentNoteNotFoundError) {
      return { status: 'error', message: 'ההערה לא נמצאה.' }
    }

    return { status: 'error', message: 'לא ניתן למחוק את ההערה.' }
  }
}