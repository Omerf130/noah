export type UpdateStudentStatusResult = {
  status: 'success' | 'error'
  message?: string
  requiresArchiveConfirmation?: boolean
}