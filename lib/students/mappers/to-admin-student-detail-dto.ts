import type { ManagedStudentStatus } from '../constants'
import { buildManagedStudentFullName, buildManagedStudentInitials } from '../formatters/display'

export type AdminStudentDetailLean = {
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

export type AdminStudentDetailDto = {
  id: string
  firstName: string
  lastName: string
  fullName: string
  initials: string
  academicSummary: string | null
  phone: string | null
  email: string | null
  educationalInstitution: string | null
  degreeProgram: string | null
  academicYear: string | null
  currentSemester: string | null
  privateLessons: boolean
  personalMentoring: boolean
  status: ManagedStudentStatus
  joinedAt: string
}

export function mapToAdminStudentDetailDto(student: AdminStudentDetailLean): AdminStudentDetailDto {
  const degree = student.degreeProgram?.trim() || null
  const year = student.academicYear?.trim() || null
  const institution = student.educationalInstitution?.trim() || null

  const summaryParts = [year, degree, institution].filter(Boolean)

  return {
    id: student._id.toString(),
    firstName: student.firstName.trim(),
    lastName: student.lastName.trim(),
    fullName: buildManagedStudentFullName(student.firstName, student.lastName),
    initials: buildManagedStudentInitials(student.firstName, student.lastName),
    academicSummary: summaryParts.length > 0 ? summaryParts.join(' • ') : null,
    phone: student.phone?.trim() || null,
    email: student.email?.trim() || null,
    educationalInstitution: institution,
    degreeProgram: degree,
    academicYear: year,
    currentSemester: student.currentSemester?.trim() || null,
    privateLessons: Boolean(student.services?.privateLessons),
    personalMentoring: Boolean(student.services?.personalMentoring),
    status: student.status,
    joinedAt: student.joinedAt.toISOString(),
  }
}

export function mapDetailDtoToFormValues(student: AdminStudentDetailDto) {
  const joinedDate = new Date(student.joinedAt)
  const year = joinedDate.getFullYear()
  const month = String(joinedDate.getMonth() + 1).padStart(2, '0')
  const day = String(joinedDate.getDate()).padStart(2, '0')

  return {
    firstName: student.firstName,
    lastName: student.lastName,
    phone: student.phone ?? '',
    email: student.email ?? '',
    educationalInstitution: student.educationalInstitution ?? '',
    degreeProgram: student.degreeProgram ?? '',
    academicYear: student.academicYear ?? '',
    currentSemester: student.currentSemester ?? '',
    privateLessons: student.privateLessons,
    personalMentoring: student.personalMentoring,
    status: student.status,
    joinedAt: `${year}-${month}-${day}`,
  }
}