import mongoose from 'mongoose'
import { normalizeEmail } from '../../auth/normalize-email'
import { connectDb } from '../../db/connect'
import { Student, User, isDuplicateKeyError } from '../../db/models'
import { normalizePhone } from '../normalize-phone'
import {
  StudentNotFoundError,
  StudentUserLinkError,
  StudentValidationError,
} from '../errors'
import { buildManagedStudentFullName } from '../formatters/display'
import type { z } from 'zod'
import { adminStudentFormSchema } from '../validators/admin-student-form'

type StudentFormInput = z.infer<typeof adminStudentFormSchema>

export type PotentialDuplicateStudent = {
  id: string
  fullName: string
  matchedOn: 'email' | 'phone'
}

function buildStudentWritePayload(input: StudentFormInput) {
  return {
    firstName: input.firstName,
    lastName: input.lastName,
    phone: input.phone ? normalizePhone(input.phone) || undefined : undefined,
    email: input.email ? normalizeEmail(input.email) : undefined,
    educationalInstitution: input.educationalInstitution,
    degreeProgram: input.degreeProgram,
    academicYear: input.academicYear,
    currentSemester: input.currentSemester,
    services: {
      privateLessons: input.privateLessons,
      personalMentoring: input.personalMentoring,
    },
    status: input.status,
    joinedAt: input.joinedAt,
  }
}

export async function findPotentialStudentDuplicates(
  input: Pick<StudentFormInput, 'email' | 'phone'>,
  excludeStudentId?: string,
): Promise<PotentialDuplicateStudent[]> {
  await connectDb()

  const orFilters: Record<string, unknown>[] = []
  const normalizedEmail = input.email ? normalizeEmail(input.email) : ''
  const normalizedPhone = input.phone ? normalizePhone(input.phone) : ''

  if (normalizedEmail) {
    orFilters.push({ email: normalizedEmail })
  }

  if (normalizedPhone) {
    orFilters.push({ phone: normalizedPhone })
  }

  if (orFilters.length === 0) {
    return []
  }

  const filter: Record<string, unknown> = { $or: orFilters }

  if (excludeStudentId && mongoose.Types.ObjectId.isValid(excludeStudentId)) {
    filter._id = { $ne: new mongoose.Types.ObjectId(excludeStudentId) }
  }

  const matches = await Student.find(filter)
    .select({ firstName: 1, lastName: 1, email: 1, phone: 1 })
    .limit(5)
    .lean()

  const duplicates: PotentialDuplicateStudent[] = []

  for (const match of matches) {
    let matchedOn: 'email' | 'phone' | null = null

    if (
      normalizedEmail &&
      match.email &&
      normalizeEmail(String(match.email)) === normalizedEmail
    ) {
      matchedOn = 'email'
    } else if (
      normalizedPhone &&
      match.phone &&
      normalizePhone(String(match.phone)) === normalizedPhone
    ) {
      matchedOn = 'phone'
    }

    if (!matchedOn) {
      continue
    }

    duplicates.push({
      id: String(match._id),
      fullName: buildManagedStudentFullName(match.firstName, match.lastName),
      matchedOn,
    })
  }

  return duplicates
}

async function assertUserLinkIntegrity(userId: mongoose.Types.ObjectId | undefined, studentId?: string) {
  if (!userId) {
    return
  }

  const user = await User.findById(userId).select({ _id: 1 }).lean()
  if (!user) {
    throw new StudentUserLinkError()
  }

  const existing = await Student.findOne({
    userId,
    ...(studentId ? { _id: { $ne: new mongoose.Types.ObjectId(studentId) } } : {}),
  })
    .select({ _id: 1 })
    .lean()

  if (existing) {
    throw new StudentUserLinkError()
  }
}

export async function createManagedStudent(input: StudentFormInput): Promise<string> {
  await connectDb()
  const payload = buildStudentWritePayload(input)

  try {
    const created = await Student.create(payload)
    return String(created._id)
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new StudentUserLinkError()
    }

    throw error
  }
}

export async function updateManagedStudent(
  studentId: string,
  input: StudentFormInput,
): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  await connectDb()

  const existing = await Student.findById(studentId).select({ userId: 1 })
  if (!existing) {
    throw new StudentNotFoundError()
  }

  await assertUserLinkIntegrity(existing.userId ?? undefined, studentId)

  const payload = buildStudentWritePayload(input)

  try {
    const updated = await Student.findByIdAndUpdate(studentId, payload, {
      runValidators: true,
      new: true,
    })

    if (!updated) {
      throw new StudentNotFoundError()
    }
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new StudentUserLinkError()
    }

    if (error instanceof StudentNotFoundError) {
      throw error
    }

    throw new StudentValidationError()
  }
}

export async function archiveManagedStudent(studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  await connectDb()

  const updated = await Student.findByIdAndUpdate(
    studentId,
    { status: 'archived' },
    { runValidators: true },
  )

  if (!updated) {
    throw new StudentNotFoundError()
  }
}

export async function updateManagedStudentStatus(
  studentId: string,
  status: StudentFormInput['status'],
): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  await connectDb()

  const student = await Student.findById(studentId)
  if (!student) {
    throw new StudentNotFoundError()
  }

  student.status = status
  await student.save()
}

export async function restoreManagedStudent(studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  await connectDb()

  const student = await Student.findById(studentId).select({ status: 1 })
  if (!student) {
    throw new StudentNotFoundError()
  }

  if (student.status !== 'archived') {
    throw new StudentValidationError()
  }

  student.status = 'active'
  await student.save()
}