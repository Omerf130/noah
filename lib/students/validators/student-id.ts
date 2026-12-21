import { objectIdSchema } from './object-id'

export function parseStudentIdParam(studentId: string) {
  const parsed = objectIdSchema.safeParse(studentId)

  if (!parsed.success) {
    return { success: false as const }
  }

  return { success: true as const, studentId: parsed.data }
}