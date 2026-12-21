import { getDisplayName } from '../app-shell/navigation'

const LATIN_GIVEN_NAME_HEBREW: Record<string, string> = {
  noa: 'נועה',
  noah: 'נועה',
}

export function getJerusalemHour(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jerusalem',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const hourPart = parts.find((part) => part.type === 'hour')?.value ?? '0'
  return Number.parseInt(hourPart, 10)
}

export function getTimeOfDayGreeting(jerusalemHour: number): string {
  if (jerusalemHour >= 5 && jerusalemHour < 12) {
    return 'בוקר טוב'
  }

  if (jerusalemHour >= 12 && jerusalemHour < 17) {
    return 'צהריים טובים'
  }

  if (jerusalemHour >= 17 && jerusalemHour < 21) {
    return 'ערב טוב'
  }

  return 'לילה טוב'
}

export function getDashboardGreetingName(fullName: string): string {
  const displayName = getDisplayName(fullName)
  if (/[\u0590-\u05FF]/.test(displayName)) {
    return displayName
  }

  const normalizedLatin = displayName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '')

  return LATIN_GIVEN_NAME_HEBREW[normalizedLatin] ?? displayName
}

export function buildPersonalizedGreeting(fullName: string, now: Date = new Date()): string {
  const greeting = getTimeOfDayGreeting(getJerusalemHour(now))
  const name = getDashboardGreetingName(fullName)
  return `${greeting}, ${name}`
}