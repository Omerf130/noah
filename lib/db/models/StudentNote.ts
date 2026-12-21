import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose'

const studentNoteSchema = new Schema(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
    content: { type: String, required: true, trim: true, maxlength: 4000 },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: false },
  },
  { timestamps: true },
)

studentNoteSchema.index({ studentId: 1, createdAt: -1 })

export type StudentNoteDocument = InferSchemaType<typeof studentNoteSchema> & {
  _id: mongoose.Types.ObjectId
}

export type StudentNoteModel = Model<StudentNoteDocument>

export const StudentNote =
  (mongoose.models.StudentNote as StudentNoteModel | undefined) ??
  mongoose.model<StudentNoteDocument>('StudentNote', studentNoteSchema)