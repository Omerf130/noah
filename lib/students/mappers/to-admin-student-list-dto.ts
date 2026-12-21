import type { ManagedStudentStatus } from '../constants'
import {
  buildManagedStudentAcademicSubtitle,
  buildManagedStudentFullName,
  buildManagedStudentInitials,
} from '../formatters/display'

export type AdminStudentListLeanStudent = {
  _id: { toString(): string }
  firstName: string
  lastName: string
  phone?: string | null
  email?: string | null
  educationalInstitution?: string | null
  degreeProgram?: string | null
  academicYear?: string | null
  currentSemester?: string | null
  services: {
    privateLessons: boolean
    personalMentoring: boolean
  }
  status: ManagedStudentStatus
  joinedAt: Date
}

export type AdminStudentListItemDto = {
  id: string
  fullName: string
  initials: string
  academicSubtitle: string | null
  educationalInstitution: string | null
  privateLessons: boolean
  personalMentoring: boolean
  status: ManagedStudentStatus
  joinedAt: string
}

export function mapToAdminStudentListDto(
  students: AdminStudentListLeanStudent[],
): AdminStudentListItemDto[] {
  return students.map((student) => ({
    id: student._id.toString(),
    fullName: buildManagedStudentFullName(student.firstName, student.lastName),
    initials: buildManagedStudentInitials(student.firstName, student.lastName),
    academicSubtitle: buildManagedStudentAcademicSubtitle(
      student.academicYear,
      student.degreeProgram,
    ),
    educationalInstitution: student.educationalInstitution?.trim() || null,
    privateLessons: Boolean(student.services?.privateLessons),
    personalMentoring: Boolean(student.services?.personalMentoring),
    status: student.status,
    joinedAt: student.joinedAt.toISOString(),
  }))
}