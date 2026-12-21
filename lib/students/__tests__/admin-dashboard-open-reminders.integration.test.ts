import mongoose from 'mongoose'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { connectDb, disconnectDb } from '../../db/connect'
import { Student, StudentReminder } from '../../db/models'
import { assertAdminStudentDataAccess } from '../guards/admin-access'
import {
  completeStudentReminder,
  createStudentReminder,
} from '../services/student-reminder-service'
import { archiveManagedStudent, createManagedStudent } from '../services/student-service'
import { listDashboardOpenStudentReminders } from '../queries/admin-dashboard-open-reminders-query'

const hasDatabase = Boolean(process.env.MONGODB_URI)
const describeIfDb = hasDatabase ? describe : describe.skip
const INTEGRATION_TIMEOUT_MS = 25000
const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

vi.mock('../guards/admin-access', () => ({
  assertAdminStudentDataAccess: vi.fn().mockResolvedValue({ id: 'admin-test', role: 'admin' }),
}))

describeIfDb('dashboard open reminders integration', () => {
  const createdStudentIds: string[] = []
  const createdReminderIds: string[] = []

  beforeAll(async () => {
    await connectDb()
  }, INTEGRATION_TIMEOUT_MS)

  afterAll(async () => {
    if (createdReminderIds.length > 0) {
      await StudentReminder.deleteMany({ _id: { $in: createdReminderIds } })
    }

    if (createdStudentIds.length > 0) {
      await Student.deleteMany({ _id: { $in: createdStudentIds } })
    }

    await disconnectDb()
    await mongoose.connection.close()
  }, INTEGRATION_TIMEOUT_MS)

  it(
    'returns pending reminders ordered by due date and excludes completed/archived students',
    async () => {
      const activeId = await createManagedStudent({
        firstName: 'דש',
        lastName: runId,
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      const archivedId = await createManagedStudent({
        firstName: 'ארכיון',
        lastName: runId,
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      createdStudentIds.push(activeId, archivedId)

      const laterReminderId = await createStudentReminder(activeId, {
        title: 'מאוחר',
        dueDate: new Date('2030-06-02'),
      })
      const earlierReminderId = await createStudentReminder(activeId, {
        title: 'מוקדם',
        dueDate: new Date('2030-06-01'),
      })
      const archivedStudentReminderId = await createStudentReminder(archivedId, {
        title: 'מוסתר',
        dueDate: new Date('2030-05-01'),
      })

      createdReminderIds.push(laterReminderId, earlierReminderId, archivedStudentReminderId)

      await archiveManagedStudent(archivedId)

      let result = await listDashboardOpenStudentReminders()
      expect(result.status).toBe('ok')
      if (result.status !== 'ok') {
        return
      }

      const titles = result.items.map((item) => item.title)
      expect(titles).toContain('מוקדם')
      expect(titles).toContain('מאוחר')
      expect(titles).not.toContain('מוסתר')
      expect(titles.indexOf('מוקדם')).toBeLessThan(titles.indexOf('מאוחר'))

      await completeStudentReminder(earlierReminderId, activeId)
      result = await listDashboardOpenStudentReminders()
      if (result.status === 'ok') {
        expect(result.items.some((item) => item.id === earlierReminderId)).toBe(false)
      }

      expect(assertAdminStudentDataAccess).toHaveBeenCalled()
    },
    INTEGRATION_TIMEOUT_MS,
  )
})