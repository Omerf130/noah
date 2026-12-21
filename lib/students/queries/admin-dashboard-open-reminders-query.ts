import 'server-only'

import { connectDb } from '../../db/connect'
import { StudentReminder } from '../../db/models'
import { StudentAccessDeniedError } from '../errors'
import {
  buildManagedStudentFullName,
  getPendingStudentReminderTimingState,
  type PendingReminderTimingState,
} from '../formatters/display'
import { assertAdminStudentDataAccess } from '../guards/admin-access'

export type AdminDashboardOpenReminderDto = {
  id: string
  studentId: string
  studentName: string
  title: string
  dueDate: string
  timing: PendingReminderTimingState
}

export type AdminDashboardOpenRemindersResult =
  | { status: 'ok'; items: AdminDashboardOpenReminderDto[] }
  | { status: 'error' }

type DashboardReminderAggregateRow = {
  _id: { toString(): string }
  title: string
  dueDate: Date
  studentId: { toString(): string }
  student: {
    firstName: string
    lastName: string
    status: string
  }
}

export async function listDashboardOpenStudentReminders(): Promise<AdminDashboardOpenRemindersResult> {
  await assertAdminStudentDataAccess()

  try {
    await connectDb()

    const rows = (await StudentReminder.aggregate([
      { $match: { status: 'pending' } },
      { $sort: { dueDate: 1, _id: 1 } },
      {
        $lookup: {
          from: 'students',
          localField: 'studentId',
          foreignField: '_id',
          as: 'student',
        },
      },
      { $unwind: '$student' },
      { $match: { 'student.status': { $ne: 'archived' } } },
      { $limit: 5 },
      {
        $project: {
          title: 1,
          dueDate: 1,
          studentId: 1,
          'student.firstName': 1,
          'student.lastName': 1,
          'student.status': 1,
        },
      },
    ])) as DashboardReminderAggregateRow[]

    const items = rows.map((row) => {
      const dueDateIso = row.dueDate.toISOString()
      return {
        id: row._id.toString(),
        studentId: row.studentId.toString(),
        studentName: buildManagedStudentFullName(row.student.firstName, row.student.lastName),
        title: row.title,
        dueDate: dueDateIso,
        timing: getPendingStudentReminderTimingState(dueDateIso),
      }
    })

    return { status: 'ok', items }
  } catch (error) {
    if (error instanceof StudentAccessDeniedError) {
      throw error
    }

    console.error('Dashboard open reminders query failed', {
      error: error instanceof Error ? error.message : 'Unknown dashboard reminders error',
    })

    return { status: 'error' }
  }
}