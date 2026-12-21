export type StudentReminderMutationState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: Record<string, string[]>
}

export const initialStudentReminderMutationState: StudentReminderMutationState = { status: 'idle' }