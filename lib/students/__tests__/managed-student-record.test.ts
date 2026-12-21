import { describe, expect, it } from 'vitest'
import { managedStudentRecordSchema } from '../validators/managed-student-record'

describe('managed student record schema', () => {
  it('accepts multiple services and optional account relationship', () => {
    const parsed = managedStudentRecordSchema.parse({
      firstName: 'נועה',
      lastName: 'רכלין',
      email: 'noa@example.com',
      services: { privateLessons: true, personalMentoring: true },
      status: 'active',
      joinedAt: '2026-01-01',
      userId: '674f1c2d5f5d6f5b6d4b9f01',
    })

    expect(parsed.services.privateLessons).toBe(true)
    expect(parsed.services.personalMentoring).toBe(true)
  })

  it('rejects invalid status values', () => {
    expect(() =>
      managedStudentRecordSchema.parse({
        firstName: 'Test',
        lastName: 'Student',
        services: { privateLessons: false, personalMentoring: false },
        status: 'invalid',
        joinedAt: new Date(),
      }),
    ).toThrow()
  })
})