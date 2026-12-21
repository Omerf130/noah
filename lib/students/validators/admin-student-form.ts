import { z } from 'zod'
import { MANAGED_STUDENT_STATUSES } from '../constants'
import { parseFormBoolean } from './parse-form-boolean'

const formBooleanSchema = z.preprocess((value) => parseFormBoolean(value), z.boolean())

const optionalTrimmedString = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined))

const optionalEmail = z
  .string()
  .trim()
  .max(160)
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined))
  .refine((value) => !value || z.string().email().safeParse(value).success, {
    message: 'כתובת אימייל לא תקינה',
  })

export const adminStudentFormSchema = z.object({
  firstName: z.string().trim().min(1, 'שם פרטי הוא שדה חובה').max(80),
  lastName: z.string().trim().min(1, 'שם משפחה הוא שדה חובה').max(80),
  phone: optionalTrimmedString(40),
  email: optionalEmail,
  educationalInstitution: optionalTrimmedString(160),
  degreeProgram: optionalTrimmedString(160),
  academicYear: optionalTrimmedString(80),
  currentSemester: optionalTrimmedString(80),
  privateLessons: formBooleanSchema,
  personalMentoring: formBooleanSchema,
  status: z.enum(MANAGED_STUDENT_STATUSES, { message: 'סטטוס לא תקין' }),
  joinedAt: z.coerce.date({ message: 'תאריך הצטרפות לא תקין' }),
  acknowledgeDuplicates: z.preprocess((value) => parseFormBoolean(value), z.boolean()).optional(),
})

export type AdminStudentFormValues = {
  firstName: string
  lastName: string
  phone?: string
  email?: string
  educationalInstitution?: string
  degreeProgram?: string
  academicYear?: string
  currentSemester?: string
  privateLessons: boolean
  personalMentoring: boolean
  status: (typeof MANAGED_STUDENT_STATUSES)[number]
  joinedAt: string
}

const ADMIN_STUDENT_FORM_KEYS = [
  'firstName',
  'lastName',
  'phone',
  'email',
  'educationalInstitution',
  'degreeProgram',
  'academicYear',
  'currentSemester',
  'privateLessons',
  'personalMentoring',
  'status',
  'joinedAt',
  'acknowledgeDuplicates',
] as const

export function extractAllowlistedAdminStudentFormFields(formData: FormData): Record<string, FormDataEntryValue> {
  const raw: Record<string, FormDataEntryValue> = {}

  for (const key of ADMIN_STUDENT_FORM_KEYS) {
    if (formData.has(key)) {
      raw[key] = formData.get(key) ?? ''
    }
  }

  raw.privateLessons = formData.get('privateLessons') === 'on' ? 'true' : 'false'
  raw.personalMentoring = formData.get('personalMentoring') === 'on' ? 'true' : 'false'
  raw.acknowledgeDuplicates = formData.get('acknowledgeDuplicates') === 'true' ? 'true' : 'false'

  return raw
}

export function parseAdminStudentFormInput(raw: Record<string, FormDataEntryValue>) {
  return adminStudentFormSchema.safeParse({
    firstName: String(raw.firstName ?? ''),
    lastName: String(raw.lastName ?? ''),
    phone: String(raw.phone ?? ''),
    email: String(raw.email ?? ''),
    educationalInstitution: String(raw.educationalInstitution ?? ''),
    degreeProgram: String(raw.degreeProgram ?? ''),
    academicYear: String(raw.academicYear ?? ''),
    currentSemester: String(raw.currentSemester ?? ''),
    privateLessons: raw.privateLessons,
    personalMentoring: raw.personalMentoring,
    status: String(raw.status ?? 'active'),
    joinedAt: String(raw.joinedAt ?? ''),
    acknowledgeDuplicates: raw.acknowledgeDuplicates,
  })
}

export function preserveAdminStudentFormValues(
  raw: Record<string, FormDataEntryValue>,
): AdminStudentFormValues {
  return {
    firstName: String(raw.firstName ?? ''),
    lastName: String(raw.lastName ?? ''),
    phone: String(raw.phone ?? '') || undefined,
    email: String(raw.email ?? '') || undefined,
    educationalInstitution: String(raw.educationalInstitution ?? '') || undefined,
    degreeProgram: String(raw.degreeProgram ?? '') || undefined,
    academicYear: String(raw.academicYear ?? '') || undefined,
    currentSemester: String(raw.currentSemester ?? '') || undefined,
    privateLessons: parseFormBoolean(raw.privateLessons),
    personalMentoring: parseFormBoolean(raw.personalMentoring),
    status: (String(raw.status ?? 'active') as AdminStudentFormValues['status']) || 'active',
    joinedAt: String(raw.joinedAt ?? ''),
  }
}

export function formatJoinedAtInputValue(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}