import 'server-only'

import mongoose from 'mongoose'
import { connectDb } from '../../db/connect'
import { StudentReminder } from '../../db/models'
import { StudentDataQueryError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'
import {
  mapToAdminStudentReminderDto,
  type AdminStudentReminderDto,
  type AdminStudentReminderLean,
} from '../mappers/to-admin-student-reminder-dto'
import { parseStudentIdParam } from '../validators/student-id'

export async function listManagedStudentReminders(
  studentId: string,
): Promise<AdminStudentReminderDto[]> {
  await assertAdminStudentDataAccess()

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success || !mongoose.Types.ObjectId.isValid(parsedId.studentId)) {
    return []
  }

  try {
    await connectDb()

    const reminders = (await StudentReminder.find({
      studentId: new mongoose.Types.ObjectId(parsedId.studentId),
    })
      .select({
        title: 1,
        description: 1,
        dueDate: 1,
        status: 1,
        completedAt: 1,
        createdAt: 1,
        updatedAt: 1,
      })
      .sort({ dueDate: 1, createdAt: -1 })
      .lean()) as AdminStudentReminderLean[]

    return reminders.map(mapToAdminStudentReminderDto)
  } catch (error) {
    throw new StudentDataQueryError(error)
  }
}