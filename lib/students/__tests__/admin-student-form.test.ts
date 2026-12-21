import { describe, expect, it } from 'vitest'
import { adminStudentFormSchema } from '../validators/admin-student-form'

describe('admin student form schema', () => {
  it('accepts dual services and optional contact fields', () => {
    const parsed = adminStudentFormSchema.parse({
      firstName: 'נועה',
      lastName: 'רכלין',
      privateLessons: true,
      personalMentoring: true,
      status: 'active',
      joinedAt: '2026-12-21',
    })

    expect(parsed.privateLessons).toBe(true)
    expect(parsed.personalMentoring).toBe(true)
  })

  it('rejects missing first name', () => {
    expect(() =>
      adminStudentFormSchema.parse({
        firstName: '',
        lastName: 'Test',
        privateLessons: false,
        personalMentoring: false,
        status: 'active',
        joinedAt: new Date(),
      }),
    ).toThrow()
  })
})