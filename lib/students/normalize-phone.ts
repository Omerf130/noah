export function normalizePhone(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) {
    return ''
  }

  return trimmed.replace(/\s+/g, '').replace(/-/g, '')
}