import { describe, expect, it } from 'vitest'
import { getStudentReminderTimingState } from '../formatters/display'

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
})