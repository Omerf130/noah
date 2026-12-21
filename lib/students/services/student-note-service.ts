import mongoose from 'mongoose'
import { connectDb } from '../../db/connect'
import { Student, StudentNote } from '../../db/models'
import { StudentNoteNotFoundError, StudentNotFoundError } from '../errors'
import type { z } from 'zod'
import { adminStudentNoteSchema } from '../validators/admin-student-note'

type NoteInput = z.infer<typeof adminStudentNoteSchema>

async function assertStudentExists(studentId: string) {
  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new StudentNotFoundError()
  }

  const exists = await Student.exists({ _id: studentId })
  if (!exists) {
    throw new StudentNotFoundError()
  }
}

export async function createStudentNote(
  studentId: string,
  input: NoteInput,
  authorId: string,
): Promise<string> {
  await connectDb()
  await assertStudentExists(studentId)

  const created = await StudentNote.create({
    studentId: new mongoose.Types.ObjectId(studentId),
    content: input.content,
    authorId: new mongoose.Types.ObjectId(authorId),
  })

  return String(created._id)
}

export async function updateStudentNote(noteId: string, studentId: string, input: NoteInput): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw new StudentNoteNotFoundError()
  }

  await connectDb()

  const updated = await StudentNote.findOneAndUpdate(
    {
      _id: noteId,
      studentId: new mongoose.Types.ObjectId(studentId),
    },
    { content: input.content },
    { runValidators: true, new: true },
  )

  if (!updated) {
    throw new StudentNoteNotFoundError()
  }
}

export async function deleteStudentNote(noteId: string, studentId: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw new StudentNoteNotFoundError()
  }

  await connectDb()

  const deleted = await StudentNote.findOneAndDelete({
    _id: noteId,
    studentId: new mongoose.Types.ObjectId(studentId),
  })

  if (!deleted) {
    throw new StudentNoteNotFoundError()
  }
}