import type { ManagedStudentStatus } from '../constants'

export function getManagedStudentStatusLabel(status: ManagedStudentStatus): string {
  switch (status) {
    case 'active':
      return 'פעיל'
    case 'paused':
      return 'בהפסקה'
    case 'completed':
      return 'סיום'
    case 'archived':
      return 'בארכיון'
    default:
      return status
  }
}

export function getManagedStudentSortLabel(sort: string): string {
  switch (sort) {
    case 'joined-asc':
      return 'תאריך הצטרפות — מהישן לחדש'
    case 'name-asc':
      return 'שם — א׳ עד ת׳'
    case 'name-desc':
      return 'שם — ת׳ עד א׳'
    case 'joined-desc':
    default:
      return 'תאריך הצטרפות — מהחדש לישן'
  }
}

export function formatManagedStudentJoinedDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat('he-IL', {
    timeZone: 'Asia/Jerusalem',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export function buildManagedStudentInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().slice(0, 1)
  const last = lastName.trim().slice(0, 1)
  return `${first}${last}` || 'ס'
}

export function buildManagedStudentFullName(firstName: string, lastName: string): string {
  return `${firstName.trim()} ${lastName.trim()}`.trim()
}

export function getAdminStudentProfileTabLabel(tab: string): string {
  switch (tab) {
    case 'activity':
      return 'פעילות ומפגשים'
    case 'payments':
      return 'תשלומים'
    case 'overview':
    default:
      return 'סקירה אישית'
  }
}

export type ReminderTimingState = 'completed' | 'overdue' | 'upcoming'

export type PendingReminderTimingState = 'overdue' | 'today' | 'upcoming'

function formatJerusalemDateKey(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

/** Calendar-day timing for pending reminders (Asia/Jerusalem). */
export function getPendingStudentReminderTimingState(
  dueDateIso: string,
  now = new Date(),
): PendingReminderTimingState {
  const dueKey = formatJerusalemDateKey(new Date(dueDateIso))
  const nowKey = formatJerusalemDateKey(now)

  if (dueKey < nowKey) {
    return 'overdue'
  }

  if (dueKey === nowKey) {
    return 'today'
  }

  return 'upcoming'
}

export function getStudentReminderTimingState(
  status: string,
  dueDateIso: string,
  now = new Date(),
): ReminderTimingState {
  if (status === 'completed') {
    return 'completed'
  }

  const dueDate = new Date(dueDateIso)
  const endOfDueDay = new Date(dueDate)
  endOfDueDay.setHours(23, 59, 59, 999)

  return endOfDueDay.getTime() < now.getTime() ? 'overdue' : 'upcoming'
}

export function formatManagedStudentDateTime(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat('he-IL', {
    timeZone: 'Asia/Jerusalem',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function formatManagedStudentAcademicYear(value?: string | null): string | null {
  const trimmed = value?.trim()
  if (!trimmed) {
    return null
  }

  if (/^\d+$/.test(trimmed)) {
    return `שנה ${trimmed}`
  }

  return trimmed
}

export function formatManagedStudentSemester(value?: string | null): string | null {
  const trimmed = value?.trim()
  if (!trimmed) {
    return null
  }

  if (/^\d+$/.test(trimmed)) {
    return `סמסטר ${trimmed}`
  }

  return trimmed
}

export function buildManagedStudentAcademicSubtitle(
  academicYear?: string | null,
  degreeProgram?: string | null,
): string | null {
  const year = academicYear?.trim()
  const degree = degreeProgram?.trim()

  if (year && degree) {
    return `${year} • ${degree}`
  }

  if (year) {
    return year
  }

  if (degree) {
    return degree
  }

  return null
}