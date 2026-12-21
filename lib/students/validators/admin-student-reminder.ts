import { z } from 'zod'
import { STUDENT_REMINDER_STATUSES } from '../constants'

export const adminStudentReminderSchema = z.object({
  title: z.string().trim().min(1, 'יש להזין כותרת לתזכורת').max(160),
  description: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  dueDate: z.coerce.date({ message: 'תאריך יעד לא תקין' }),
  status: z.enum(STUDENT_REMINDER_STATUSES).optional(),
})

export function parseAdminStudentReminderForm(formData: FormData) {
  const statusValue = formData.get('status')
  return adminStudentReminderSchema.safeParse({
    title: String(formData.get('title') ?? ''),
    description: String(formData.get('description') ?? ''),
    dueDate: String(formData.get('dueDate') ?? ''),
    status: statusValue ? String(statusValue) : undefined,
  })
}