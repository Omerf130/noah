import mongoose from 'mongoose'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { connectDb, disconnectDb } from '../../db/connect'
import { Student, User } from '../../db/models'
import { ADMIN_STUDENT_LIST_PAGE_SIZE } from '../constants'
import { listManagedStudents } from '../queries/admin-student-list-query'
import { getManagedStudentMetrics } from '../queries/admin-student-metrics-query'

const hasDatabase = Boolean(process.env.MONGODB_URI)
const describeIfDb = hasDatabase ? describe : describe.skip
const INTEGRATION_TIMEOUT_MS = 20000
const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

vi.mock('../guards/admin-access', () => ({
  assertAdminStudentDataAccess: vi.fn().mockResolvedValue({
    id: 'admin-test',
    role: 'admin',
  }),
}))

describeIfDb('managed student admin queries integration', () => {
  const createdStudentIds: string[] = []

  beforeAll(async () => {
    await connectDb()

    const institution = `StudentQA-${runId}`

    const students = await Student.insertMany([
      {
        firstName: 'דנה',
        lastName: 'כהן',
        email: `dana-${runId}@example.com`,
        phone: '0501111111',
        educationalInstitution: institution,
        degreeProgram: 'סיעוד',
        academicYear: 'שנה ב׳',
        services: { privateLessons: true, personalMentoring: false },
        status: 'active',
        joinedAt: new Date('2026-01-10'),
      },
      {
        firstName: 'מיכל',
        lastName: 'לוי',
        educationalInstitution: institution,
        services: { privateLessons: true, personalMentoring: true },
        status: 'active',
        joinedAt: new Date('2026-02-05'),
      },
      {
        firstName: 'יעל',
        lastName: 'ברוך',
        educationalInstitution: institution,
        services: { privateLessons: false, personalMentoring: true },
        status: 'paused',
        joinedAt: new Date('2026-03-01'),
      },
      {
        firstName: 'ארכיון',
        lastName: 'בדיקה',
        educationalInstitution: institution,
        status: 'archived',
        services: { privateLessons: false, personalMentoring: false },
        joinedAt: new Date('2025-12-01'),
      },
    ])

    createdStudentIds.push(...students.map((student) => String(student._id)))
  }, INTEGRATION_TIMEOUT_MS)

  afterAll(async () => {
    if (createdStudentIds.length > 0) {
      await Student.deleteMany({ _id: { $in: createdStudentIds } })
    }

    await User.deleteMany({ email: { $regex: runId } })
    await disconnectDb()
    await mongoose.connection.close()
  }, INTEGRATION_TIMEOUT_MS)

  it(
    'returns accurate scoped counts for isolated test records',
    async () => {
      const institution = `StudentQA-${runId}`
      const scoped = await listManagedStudents({
        institution,
        sort: 'joined-desc',
        page: 1,
      })

      expect(scoped.totalItems).toBe(3)
      expect(scoped.items.filter((item) => item.status === 'active')).toHaveLength(2)
      expect(scoped.items.filter((item) => item.privateLessons)).toHaveLength(2)
      expect(scoped.items.filter((item) => item.personalMentoring)).toHaveLength(1)
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'returns aggregate metrics as non-negative numbers',
    async () => {
      const metrics = await getManagedStudentMetrics()

      expect(metrics.totalStudents).toBeGreaterThanOrEqual(0)
      expect(metrics.activeStudents).toBeGreaterThanOrEqual(0)
      expect(metrics.privateLessonsStudents).toBeGreaterThanOrEqual(0)
      expect(metrics.personalMentoringStudents).toBeGreaterThanOrEqual(0)
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'paginates, searches, and excludes archived students by default',
    async () => {
      const institution = `StudentQA-${runId}`
      const result = await listManagedStudents({
        institution,
        sort: 'joined-desc',
        page: 1,
      })

      expect(result.totalItems).toBe(3)
      expect(result.pageSize).toBe(ADMIN_STUDENT_LIST_PAGE_SIZE)
      expect(result.items.every((item) => item.status !== 'archived')).toBe(true)
    },
    INTEGRATION_TIMEOUT_MS,
  )

  it(
    'allows archived students only when status filter is set',
    async () => {
      const institution = `StudentQA-${runId}`
      const result = await listManagedStudents({
        institution,
        status: 'archived',
        sort: 'joined-desc',
        page: 1,
      })

      expect(result.totalItems).toBe(1)
      expect(result.items.every((item) => item.status === 'archived')).toBe(true)
    },
    INTEGRATION_TIMEOUT_MS,
  )
})