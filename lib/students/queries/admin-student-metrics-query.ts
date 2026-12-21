import 'server-only'

import { connectDb } from '../../db/connect'
import { Student } from '../../db/models'
import { StudentDataQueryError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'

export type AdminStudentMetricsDto = {
  totalStudents: number
  activeStudents: number
  privateLessonsStudents: number
  personalMentoringStudents: number
}

export async function getManagedStudentMetrics(): Promise<AdminStudentMetricsDto> {
  await assertAdminStudentDataAccess()

  try {
    await connectDb()

    const nonArchivedFilter = { status: { $ne: 'archived' as const } }
    const activeFilter = { status: 'active' as const }

    const [totalStudents, activeStudents, privateLessonsStudents, personalMentoringStudents] =
      await Promise.all([
        Student.countDocuments(nonArchivedFilter),
        Student.countDocuments(activeFilter),
        Student.countDocuments({
          ...activeFilter,
          'services.privateLessons': true,
        }),
        Student.countDocuments({
          ...activeFilter,
          'services.personalMentoring': true,
        }),
      ])

    return {
      totalStudents,
      activeStudents,
      privateLessonsStudents,
      personalMentoringStudents,
    }
  } catch (error) {
    throw new StudentDataQueryError(error)
  }
}