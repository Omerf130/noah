import { z } from 'zod'
import { MANAGED_STUDENT_STATUSES } from '../constants'

export const managedStudentServicesSchema = z.object({
  privateLessons: z.boolean(),
  personalMentoring: z.boolean(),
})

export const managedStudentRecordSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  phone: z.string().trim().max(40).optional(),
  email: z.string().trim().email().max(160).optional(),
  educationalInstitution: z.string().trim().max(160).optional(),
  degreeProgram: z.string().trim().max(160).optional(),
  academicYear: z.string().trim().max(80).optional(),
  currentSemester: z.string().trim().max(80).optional(),
  services: managedStudentServicesSchema,
  status: z.enum(MANAGED_STUDENT_STATUSES),
  joinedAt: z.coerce.date(),
  userId: z.string().trim().optional(),
})