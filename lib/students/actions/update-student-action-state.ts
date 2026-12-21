import type { PotentialDuplicateStudent } from '../services/student-service'
import type { AdminStudentFormValues } from '../validators/admin-student-form'

export type UpdateStudentActionState = {
  status: 'idle' | 'error' | 'success' | 'duplicate_confirmation'
  message?: string
  fieldErrors?: Record<string, string[]>
  values?: AdminStudentFormValues
  duplicateCandidates?: PotentialDuplicateStudent[]
}

export const initialUpdateStudentActionState: UpdateStudentActionState = {
  status: 'idle',
}

export const GENERIC_UPDATE_STUDENT_ERROR = 'אירעה שגיאה בעדכון הסטודנט. נסו שוב מאוחר יותר.'
export const INVALID_STUDENT_REQUEST_ERROR = 'הסטודנט המבוקש לא נמצא.'