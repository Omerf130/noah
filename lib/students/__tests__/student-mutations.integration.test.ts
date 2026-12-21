import mongoose from 'mongoose'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { connectDb, disconnectDb } from '../../db/connect'
import { Student, StudentNote, StudentReminder } from '../../db/models'
import { StudentNoteNotFoundError } from '../errors'
import { archiveManagedStudent, createManagedStudent, restoreManagedStudent } from '../services/student-service'
import { createStudentNote, deleteStudentNote } from '../services/student-note-service'
import {
  completeStudentReminder,
  createStudentReminder,
} from '../services/student-reminder-service'
import { findPotentialStudentDuplicates } from '../services/student-service'

const hasDatabase = Boolean(process.env.MONGODB_URI)
const describeIfDb = hasDatabase ? describe : describe.skip
const INTEGRATION_TIMEOUT_MS = 25000
const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

vi.mock('../guards/admin-access', () => ({
  assertAdminStudentDataAccess: vi.fn().mockResolvedValue({ id: 'admin-test', role: 'admin' }),
}))

describeIfDb('managed student mutations integration', () => {
  const createdStudentIds: string[] = []
  const createdNoteIds: string[] = []
  const createdReminderIds: string[] = []

  beforeAll(async () => {
    await connectDb()
  }, INTEGRATION_TIMEOUT_MS)

  afterAll(async () => {
    if (createdReminderIds.length > 0) {
      await StudentReminder.deleteMany({ _id: { $in: createdReminderIds } })
    }

    if (createdNoteIds.length > 0) {
      await StudentNote.deleteMany({ _id: { $in: createdNoteIds } })
    }

    if (createdStudentIds.length > 0) {
      await Student.deleteMany({ _id: { $in: createdStudentIds } })
    }

    await disconnectDb()
    await mongoose.connection.close()
  }, INTEGRATION_TIMEOUT_MS)

  it(
    'persists independent service flags including both false',
    async () => {
      const studentId = await createManagedStudent({
        firstName: 'שירות',
        lastName: 'בדיקה',
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      createdStudentIds.push(studentId)

      const stored = await Student.findById(studentId).lean()
      expect(stored?.services?.privateLessons).toBe(false)
      expect(stored?.services?.personalMentoring).toBe(false)
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'updates service flags from true to false',
    async () => {
      const studentId = await createManagedStudent({
        firstName: 'מעבר',
        lastName: 'שירות',
        privateLessons: true,
        personalMentoring: true,
        status: 'active',
        joinedAt: new Date(),
      })

      createdStudentIds.push(studentId)

      const { updateManagedStudent } = await import('../services/student-service')
      await updateManagedStudent(studentId, {
        firstName: 'מעבר',
        lastName: 'שירות',
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      const stored = await Student.findById(studentId).lean()
      expect(stored?.services?.privateLessons).toBe(false)
      expect(stored?.services?.personalMentoring).toBe(false)
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'creates, archives, restores, and finds duplicate candidates',
    async () => {
      const email = `student-${runId}@example.com`

      const firstId = await createManagedStudent({
        firstName: 'א',
        lastName: 'בדיקה',
        email,
        phone: '0502222222',
        privateLessons: true,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      createdStudentIds.push(firstId)

      const duplicates = await findPotentialStudentDuplicates({
        email,
        phone: '050-222-2222',
      })

      expect(duplicates.some((entry) => entry.id === firstId)).toBe(true)

      await archiveManagedStudent(firstId)
      const archived = await Student.findById(firstId).lean()
      expect(archived?.status).toBe('archived')

      await restoreManagedStudent(firstId)
      const restored = await Student.findById(firstId).lean()
      expect(restored?.status).toBe('active')
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'creates notes/reminders scoped to student and blocks cross-student note deletion',
    async () => {
      const studentA = await createManagedStudent({
        firstName: 'סטודנט',
        lastName: 'א',
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      const studentB = await createManagedStudent({
        firstName: 'סטודנט',
        lastName: 'ב',
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      })

      createdStudentIds.push(studentA, studentB)

      const noteId = await createStudentNote(studentA, { content: 'הערת בדיקה' }, 'admin-test')
      createdNoteIds.push(noteId)

      const reminderId = await createStudentReminder(studentA, {
        title: 'לתאם שיחה',
        dueDate: new Date('2026-12-30'),
      })
      createdReminderIds.push(reminderId)

      await completeStudentReminder(reminderId, studentA)
      const reminder = await StudentReminder.findById(reminderId).lean()
      expect(reminder?.status).toBe('completed')

      await expect(deleteStudentNote(noteId, studentB)).rejects.toBeInstanceOf(StudentNoteNotFoundError)
    },
    INTEGRATION_TIMEOUT_MS,
  )
})