import 'server-only'

import { connectDb } from '../../db/connect'
import { Student } from '../../db/models'
import { StudentDataQueryError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'

export async function listManagedStudentInstitutions(): Promise<string[]> {
  await assertAdminStudentDataAccess()

  try {
    await connectDb()

    const institutions = await Student.distinct('educationalInstitution', {
      educationalInstitution: { $exists: true, $nin: [null, ''] },
      status: { $ne: 'archived' },
    })

    return institutions
      .map((value) => String(value).trim())
      .filter(Boolean)
      .sort((left, right) => left.localeCompare(right, 'he'))
  } catch (error) {
    throw new StudentDataQueryError(error)
  }
}