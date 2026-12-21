export function getAdminInitials(fullName: string): string {
  const trimmed = fullName.trim()
  if (!trimmed) {
    return 'נ'
  }

  const parts = trimmed.split(/\s+/).filter(Boolean)
  if (parts.length === 1) {
    return parts[0]!.slice(0, 1)
  }

  const first = parts[0]!.slice(0, 1)
  const last = parts[parts.length - 1]!.slice(0, 1)
  return `${first}${last}`
}