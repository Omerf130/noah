import 'server-only'

import { connectDb } from '../../db/connect'
import { Student } from '../../db/models'
import { ADMIN_STUDENT_LIST_PAGE_SIZE } from '../constants'
import { StudentAccessDeniedError, StudentDataQueryError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'
import {
  mapToAdminStudentListDto,
  type AdminStudentListItemDto,
  type AdminStudentListLeanStudent,
} from '../mappers/to-admin-student-list-dto'
import type { AdminStudentListParams } from '../validators/admin-student-list'
import {
  buildManagedStudentListFilter,
  buildManagedStudentListSort,
} from './student-query-filters'

export type AdminStudentListResult = {
  items: AdminStudentListItemDto[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

const studentListProjection = {
  firstName: 1,
  lastName: 1,
  phone: 1,
  email: 1,
  educationalInstitution: 1,
  degreeProgram: 1,
  academicYear: 1,
  currentSemester: 1,
  services: 1,
  status: 1,
  joinedAt: 1,
} as const

export async function listManagedStudents(
  params: AdminStudentListParams,
): Promise<AdminStudentListResult> {
  await assertAdminStudentDataAccess()

  try {
    await connectDb()

    const filter = buildManagedStudentListFilter(params)
    const sort = buildManagedStudentListSort(params.sort)
    const totalItems = await Student.countDocuments(filter)
    const totalPages = Math.max(1, Math.ceil(totalItems / ADMIN_STUDENT_LIST_PAGE_SIZE))
    const page = Math.min(Math.max(params.page, 1), totalPages)
    const skip = (page - 1) * ADMIN_STUDENT_LIST_PAGE_SIZE

    const students = (await Student.find(filter)
      .select(studentListProjection)
      .sort(sort)
      .skip(skip)
      .limit(ADMIN_STUDENT_LIST_PAGE_SIZE)
      .lean()) as AdminStudentListLeanStudent[]

    return {
      items: mapToAdminStudentListDto(students),
      page,
      pageSize: ADMIN_STUDENT_LIST_PAGE_SIZE,
      totalItems,
      totalPages,
    }
  } catch (error) {
    if (error instanceof StudentAccessDeniedError) {
      throw error
    }

    throw new StudentDataQueryError(error)
  }
}