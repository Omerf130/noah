/**
 * HTML forms and JSON often send "false" as a string.
 * z.coerce.boolean() treats any non-empty string (including "false") as true.
 */
export function parseFormBoolean(value: unknown): boolean {
  if (value === true || value === 'true' || value === 'on') {
    return true
  }

  if (value === false || value === 'false' || value === 'off' || value == null || value === '') {
    return false
  }

  return false
}