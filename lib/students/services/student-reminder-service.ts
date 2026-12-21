import mongoose from 'mongoose'
import { connectDb } from '../../db/connect'
import { Student, StudentReminder } from '../../db/models'
import { StudentNotFoundError, StudentReminderNotFoundError } from '../errors'
import type { z } from 'zod'
import { adminStudentReminderSchema } from '../validators/admin-student-reminder'

type ReminderInput = z.infer<typeof adminStudentReminderSchema>

async function assertStudentExists(studentId: string) {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  const exists = await Student.exists({ _id: studentId })
  if (!exists) {
    throw new StudentNotFoundError()
  }
}

export async function createStudentReminder(studentId: string, input: ReminderInput): Promise<string> {
  await connectDb()
  await assertStudentExists(studentId)

  const created = await StudentReminder.create({
    studentId: new mongoose.Types.ObjectId(studentId),
    title: input.title,
    description: input.description,
    dueDate: input.dueDate,
    status: 'pending',
  })

  return String(created._id)
}

export async function updateStudentReminder(
  reminderId: string,
  studentId: string,
  input: ReminderInput,
): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(reminderId)) {
    throw new StudentReminderNotFoundError()
  }

  await connectDb()

  const update: Record<string, unknown> = {
    title: input.title,
    description: input.description,
    dueDate: input.dueDate,
  }

  if (input.status) {
    update.status = input.status
    update.completedAt = input.status === 'completed' ? new Date() : null
  }

  const updated = await StudentReminder.findOneAndUpdate(
    {
      _id: reminderId,
      studentId: new mongoose.Types.ObjectId(studentId),
    },
    update,
    { runValidators: true, new: true },
  )

  if (!updated) {
    throw new StudentReminderNotFoundError()
  }
}

export async function completeStudentReminder(reminderId: string, studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(reminderId)) {
    throw new StudentReminderNotFoundError()
  }

  await connectDb()

  const updated = await StudentReminder.findOneAndUpdate(
    {
      _id: reminderId,
      studentId: new mongoose.Types.ObjectId(studentId),
    },
    { status: 'completed', completedAt: new Date() },
    { new: true },
  )

  if (!updated) {
    throw new StudentReminderNotFoundError()
  }
}

export async function reopenStudentReminder(reminderId: string, studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(reminderId)) {
    throw new StudentReminderNotFoundError()
  }

  await connectDb()

  const updated = await StudentReminder.findOneAndUpdate(
    {
      _id: reminderId,
      studentId: new mongoose.Types.ObjectId(studentId),
    },
    { status: 'pending', completedAt: null },
    { new: true },
  )

  if (!updated) {
    throw new StudentReminderNotFoundError()
  }
}

export async function deleteStudentReminder(reminderId: string, studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(reminderId)) {
    throw new StudentReminderNotFoundError()
  }

  await connectDb()

  const deleted = await StudentReminder.findOneAndDelete({
    _id: reminderId,
    studentId: new mongoose.Types.ObjectId(studentId),
  })

  if (!deleted) {
    throw new StudentReminderNotFoundError()
  }
}