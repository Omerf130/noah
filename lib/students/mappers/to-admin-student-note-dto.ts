export type AdminStudentNoteLean = {
  _id: { toString(): string }
  content: string
  authorId?: { toString(): string } | null
  createdAt: Date
  updatedAt: Date
}

export type AdminStudentNoteDto = {
  id: string
  content: string
  authorId: string | null
  createdAt: string
  updatedAt: string
}

export function mapToAdminStudentNoteDto(note: AdminStudentNoteLean): AdminStudentNoteDto {
  return {
    id: note._id.toString(),
    content: note.content,
    authorId: note.authorId ? note.authorId.toString() : null,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
  }
}