export type StudentNoteMutationState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: Record<string, string[]>
}

export const initialStudentNoteMutationState: StudentNoteMutationState = { status: 'idle' }