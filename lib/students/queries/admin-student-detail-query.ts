import 'server-only'

import mongoose from 'mongoose'
import { connectDb } from '../../db/connect'
import { Student } from '../../db/models'
import { StudentDataQueryError, StudentNotFoundError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'
import {
  mapToAdminStudentDetailDto,
  type AdminStudentDetailDto,
  type AdminStudentDetailLean,
} from '../mappers/to-admin-student-detail-dto'
import { parseStudentIdParam } from '../validators/student-id'

const detailProjection = {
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

export async function getManagedStudentDetail(studentId: string): Promise<AdminStudentDetailDto | null> {
  await assertAdminStudentDataAccess()

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success) {
    return null
  }

  try {
    await connectDb()

    if (!mongoose.Types.ObjectId.isValid(parsedId.studentId)) {
      return null
    }

    const student = (await Student.findById(parsedId.studentId)
      .select(detailProjection)
      .lean()) as AdminStudentDetailLean | null

    if (!student) {
      return null
    }

    return mapToAdminStudentDetailDto(student)
  } catch (error) {
    if (error instanceof StudentNotFoundError) {
      return null
    }

    throw new StudentDataQueryError(error)
  }
}