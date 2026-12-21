import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose'
import { MANAGED_STUDENT_STATUSES } from '../../students/constants'
import { normalizeEmail } from '../../auth/normalize-email'

const studentServicesSchema = new Schema(
  {
    privateLessons: { type: Boolean, required: true, default: false },
    personalMentoring: { type: Boolean, required: true, default: false },
  },
  { _id: false },
)

const studentSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    educationalInstitution: { type: String, trim: true },
    degreeProgram: { type: String, trim: true },
    academicYear: { type: String, trim: true },
    currentSemester: { type: String, trim: true },
    services: { type: studentServicesSchema, required: true, default: () => ({}) },
    status: {
      type: String,
      enum: MANAGED_STUDENT_STATUSES,
      required: true,
      default: 'active',
    },
    joinedAt: { type: Date, required: true, default: () => new Date() },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: false },
  },
  { timestamps: true },
)

studentSchema.index({ status: 1, joinedAt: -1 })
studentSchema.index({ joinedAt: -1 })
studentSchema.index({ educationalInstitution: 1 })
studentSchema.index({ 'services.privateLessons': 1, status: 1 })
studentSchema.index({ 'services.personalMentoring': 1, status: 1 })
studentSchema.index(
  { userId: 1 },
  {
    unique: true,
    sparse: true,
    partialFilterExpression: { userId: { $type: 'objectId' } },
  },
)
studentSchema.index({ firstName: 'text', lastName: 'text', email: 'text', phone: 'text' })

studentSchema.pre('save', function normalizeStudentFields() {
  if (this.isModified('firstName') && typeof this.firstName === 'string') {
    this.firstName = this.firstName.trim()
  }

  if (this.isModified('lastName') && typeof this.lastName === 'string') {
    this.lastName = this.lastName.trim()
  }

  if (this.isModified('email') && typeof this.email === 'string' && this.email) {
    this.email = normalizeEmail(this.email)
  }

  if (this.isModified('phone') && typeof this.phone === 'string') {
    this.phone = this.phone.trim()
  }
})

export type StudentDocument = InferSchemaType<typeof studentSchema> & {
  _id: mongoose.Types.ObjectId
}

export type StudentModel = Model<StudentDocument>

export const Student =
  (mongoose.models.Student as StudentModel | undefined) ??
  mongoose.model<StudentDocument>('Student', studentSchema)