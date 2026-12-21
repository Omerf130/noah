import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose'
import { STUDENT_REMINDER_STATUSES } from '../../students/constants'

const studentReminderSchema = new Schema(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, trim: true, maxlength: 1000 },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: STUDENT_REMINDER_STATUSES,
      required: true,
      default: 'pending',
    },
    completedAt: { type: Date, required: false },
  },
  { timestamps: true },
)

studentReminderSchema.index({ studentId: 1, dueDate: 1 })
studentReminderSchema.index({ studentId: 1, status: 1, dueDate: 1 })

export type StudentReminderDocument = InferSchemaType<typeof studentReminderSchema> & {
  _id: mongoose.Types.ObjectId
}

export type StudentReminderModel = Model<StudentReminderDocument>

export const StudentReminder =
  (mongoose.models.StudentReminder as StudentReminderModel | undefined) ??
  mongoose.model<StudentReminderDocument>('StudentReminder', studentReminderSchema)