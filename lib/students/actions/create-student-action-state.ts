import type { PotentialDuplicateStudent } from '../services/student-service'
import type { AdminStudentFormValues } from '../validators/admin-student-form'

export type CreateStudentActionState = {
  status: 'idle' | 'error' | 'success' | 'duplicate_confirmation'
  message?: string
  fieldErrors?: Record<string, string[]>
  values?: AdminStudentFormValues
  studentId?: string
  duplicateCandidates?: PotentialDuplicateStudent[]
}

export const initialCreateStudentActionState: CreateStudentActionState = {
  status: 'idle',
}

export const UNAUTHORIZED_STUDENT_MUTATION_ERROR = 'אין לכם הרשאה לפעולה זו'
export const GENERIC_CREATE_STUDENT_ERROR = 'אירעה שגיאה ביצירת הסטודנט. נסו שוב מאוחר יותר.'
export const DUPLICATE_STUDENT_WARNING_MESSAGE =
  'נמצאו סטודנטים קיימים עם אימייל או טלפון דומים. האם להמשיך בכל זאת?'