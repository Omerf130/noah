import { describe, expect, it } from 'vitest'
import { adminStudentFormSchema } from '../validators/admin-student-form'
import { extractAllowlistedAdminStudentFormFields, parseAdminStudentFormInput } from '../validators/admin-student-form'
import { parseFormBoolean } from '../validators/parse-form-boolean'

describe('parseFormBoolean', () => {
  it('treats string false as false (unlike z.coerce.boolean)', () => {
    expect(parseFormBoolean('false')).toBe(false)
    expect(parseFormBoolean('true')).toBe(true)
    expect(parseFormBoolean('on')).toBe(true)
    expect(parseFormBoolean(undefined)).toBe(false)
  })
})

describe('admin student form service flags', () => {
  const base = {
    firstName: 'Test',
    lastName: 'Student',
    status: 'active',
    joinedAt: '2026-12-21',
  }

  it('parses neither service', () => {
    const raw = extractAllowlistedAdminStudentFormFields(new FormData())
    Object.assign(raw, {
      firstName: base.firstName,
      lastName: base.lastName,
      status: base.status,
      joinedAt: base.joinedAt,
    })

    const parsed = parseAdminStudentFormInput(raw)
    expect(parsed.success).toBe(true)
    if (!parsed.success) {
      return
    }

    expect(parsed.data.privateLessons).toBe(false)
    expect(parsed.data.personalMentoring).toBe(false)
  })

  it('parses all four service combinations from serialized form values', () => {
    const combinations = [
      { privateLessons: 'false', personalMentoring: 'false' },
      { privateLessons: 'true', personalMentoring: 'false' },
      { privateLessons: 'false', personalMentoring: 'true' },
      { privateLessons: 'true', personalMentoring: 'true' },
    ]

    for (const combo of combinations) {
      const parsed = adminStudentFormSchema.safeParse({
        ...base,
        privateLessons: combo.privateLessons,
        personalMentoring: combo.personalMentoring,
      })

      expect(parsed.success).toBe(true)
      if (!parsed.success) {
        continue
      }

      expect(parsed.data.privateLessons).toBe(combo.privateLessons === 'true')
      expect(parsed.data.personalMentoring).toBe(combo.personalMentoring === 'true')
    }
  })

  it('parses true to false transition from form extraction', () => {
    const formData = new FormData()
    formData.set('firstName', 'A')
    formData.set('lastName', 'B')
    formData.set('status', 'active')
    formData.set('joinedAt', '2026-01-01')
    formData.set('personalMentoring', 'on')

    const raw = extractAllowlistedAdminStudentFormFields(formData)
    const parsed = parseAdminStudentFormInput(raw)

    expect(parsed.success).toBe(true)
    if (!parsed.success) {
      return
    }

    expect(parsed.data.privateLessons).toBe(false)
    expect(parsed.data.personalMentoring).toBe(true)
  })
})