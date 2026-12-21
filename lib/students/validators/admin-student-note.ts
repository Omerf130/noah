import { z } from 'zod'
import { STUDENT_NOTE_MAX_LENGTH } from '../constants'

export const adminStudentNoteSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'יש להזין תוכן להערה')
    .max(STUDENT_NOTE_MAX_LENGTH, `הערה יכולה להכיל עד ${STUDENT_NOTE_MAX_LENGTH} תווים`),
})

export function parseAdminStudentNoteForm(formData: FormData) {
  return adminStudentNoteSchema.safeParse({
    content: String(formData.get('content') ?? ''),
  })
}