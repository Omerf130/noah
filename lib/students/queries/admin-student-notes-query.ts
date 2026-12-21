import 'server-only'

import mongoose from 'mongoose'
import { connectDb } from '../../db/connect'
import { StudentNote } from '../../db/models'
import { StudentDataQueryError } from '../errors'
import { assertAdminStudentDataAccess } from '../guards/admin-access'
import {
  mapToAdminStudentNoteDto,
  type AdminStudentNoteDto,
  type AdminStudentNoteLean,
} from '../mappers/to-admin-student-note-dto'
import { parseStudentIdParam } from '../validators/student-id'

export async function listManagedStudentNotes(studentId: string): Promise<AdminStudentNoteDto[]> {
  await assertAdminStudentDataAccess()

  const parsedId = parseStudentIdParam(studentId)
  if (!parsedId.success || !mongoose.Types.ObjectId.isValid(parsedId.studentId)) {
    return []
  }

  try {
    await connectDb()

    const notes = (await StudentNote.find({
      studentId: new mongoose.Types.ObjectId(parsedId.studentId),
    })
      .select({ content: 1, authorId: 1, createdAt: 1, updatedAt: 1 })
      .sort({ createdAt: -1 })
      .lean()) as AdminStudentNoteLean[]

    return notes.map(mapToAdminStudentNoteDto)
  } catch (error) {
    throw new StudentDataQueryError(error)
  }
}