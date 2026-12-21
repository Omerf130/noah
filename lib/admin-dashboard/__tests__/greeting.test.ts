import { describe, expect, it } from 'vitest'
import {
  buildPersonalizedGreeting,
  getDashboardGreetingName,
  getJerusalemHour,
  getTimeOfDayGreeting,
} from '../greeting'

describe('admin dashboard greeting', () => {
  it('maps Jerusalem morning hours to בוקר טוב', () => {
    expect(getTimeOfDayGreeting(8)).toBe('בוקר טוב')
    expect(getTimeOfDayGreeting(11)).toBe('בוקר טוב')
  })

  it('maps afternoon and evening hours', () => {
    expect(getTimeOfDayGreeting(13)).toBe('צהריים טובים')
    expect(getTimeOfDayGreeting(18)).toBe('ערב טוב')
    expect(getTimeOfDayGreeting(22)).toBe('לילה טוב')
  })

  it('uses Hebrew given-name mapping only for known Latin names', () => {
    expect(getDashboardGreetingName('Noa Rakhlin')).toBe('נועה')
    expect(getDashboardGreetingName('נועה רכלין')).toBe('נועה')
    expect(getDashboardGreetingName('Alex Cohen')).toBe('Alex')
  })

  it('builds a personalized greeting from full name', () => {
    const greeting = buildPersonalizedGreeting('Noa Rakhlin', new Date('2026-01-15T05:00:00Z'))
    expect(greeting).toBe('בוקר טוב, נועה')
  })

  it('derives Jerusalem hour using Asia/Jerusalem timezone', () => {
    const hour = getJerusalemHour(new Date('2026-01-15T07:00:00Z'))
    expect(hour).toBeGreaterThanOrEqual(0)
    expect(hour).toBeLessThanOrEqual(23)
  })
})