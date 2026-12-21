import { describe, expect, it } from 'vitest'
import {
  getPendingStudentReminderTimingState,
  getStudentReminderTimingState,
} from '../formatters/display'

describe('reminder timing state', () => {
  it('marks completed reminders separately', () => {
    expect(
      getStudentReminderTimingState('completed', '2020-01-01T00:00:00.000Z', new Date('2026-01-01')),
    ).toBe('completed')
  })

  it('detects overdue pending reminders', () => {
    expect(
      getStudentReminderTimingState('pending', '2020-01-01T00:00:00.000Z', new Date('2026-01-02')),
    ).toBe('overdue')
  })

  it('classifies dashboard pending reminder calendar days in Jerusalem', () => {
    expect(
      getPendingStudentReminderTimingState('2020-01-01T10:00:00.000Z', new Date('2026-06-01T12:00:00.000Z')),
    ).toBe('overdue')
    expect(
      getPendingStudentReminderTimingState('2026-06-01T08:00:00.000Z', new Date('2026-06-01T20:00:00.000Z')),
    ).toBe('today')
    expect(
      getPendingStudentReminderTimingState('2026-06-10T08:00:00.000Z', new Date('2026-06-01T20:00:00.000Z')),
    ).toBe('upcoming')
  })
})