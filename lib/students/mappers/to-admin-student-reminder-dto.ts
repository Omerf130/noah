import type { StudentReminderStatus } from '../constants'

export type AdminStudentReminderLean = {
  _id: { toString(): string }
  title: string
  description?: string | null
  dueDate: Date
  status: StudentReminderStatus
  completedAt?: Date | null
  createdAt: Date
  updatedAt: Date
}

export type AdminStudentReminderDto = {
  id: string
  title: string
  description: string | null
  dueDate: string
  status: StudentReminderStatus
  completedAt: string | null
  createdAt: string
  updatedAt: string
}

export function mapToAdminStudentReminderDto(
  reminder: AdminStudentReminderLean,
): AdminStudentReminderDto {
  return {
    id: reminder._id.toString(),
    title: reminder.title,
    description: reminder.description?.trim() || null,
    dueDate: reminder.dueDate.toISOString(),
    status: reminder.status,
    completedAt: reminder.completedAt ? reminder.completedAt.toISOString() : null,
    createdAt: reminder.createdAt.toISOString(),
    updatedAt: reminder.updatedAt.toISOString(),
  }
}