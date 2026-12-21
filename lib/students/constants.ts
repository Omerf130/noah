export const MANAGED_STUDENT_STATUSES = ['active', 'paused', 'completed', 'archived'] as const

export type ManagedStudentStatus = (typeof MANAGED_STUDENT_STATUSES)[number]

export const MANAGED_STUDENT_SERVICE_FILTERS = [
  'private-lessons',
  'personal-mentoring',
  'none',
] as const

export type ManagedStudentServiceFilter = (typeof MANAGED_STUDENT_SERVICE_FILTERS)[number]

export const ADMIN_STUDENT_LIST_SORTS = [
  'joined-desc',
  'joined-asc',
  'name-asc',
  'name-desc',
] as const

export type AdminStudentListSort = (typeof ADMIN_STUDENT_LIST_SORTS)[number]

export const ADMIN_STUDENT_LIST_PAGE_SIZE = 10

export const DEFAULT_MANAGED_STUDENT_STATUS: ManagedStudentStatus = 'active'

export const STUDENT_REMINDER_STATUSES = ['pending', 'completed'] as const

export type StudentReminderStatus = (typeof STUDENT_REMINDER_STATUSES)[number]

export const ADMIN_STUDENT_PROFILE_TABS = ['overview', 'activity', 'payments'] as const

export type AdminStudentProfileTab = (typeof ADMIN_STUDENT_PROFILE_TABS)[number]

export const STUDENT_NOTE_MAX_LENGTH = 4000