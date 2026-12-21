export class StudentAccessDeniedError extends Error {
  readonly code = 'student_access_denied' as const

  constructor() {
    super('Student data access denied')
    this.name = 'StudentAccessDeniedError'
  }
}

export class StudentDataQueryError extends Error {
  readonly code = 'student_data_query_failed' as const

  constructor(cause?: unknown) {
    super('Student data query failed')
    this.name = 'StudentDataQueryError'
    if (cause instanceof Error) {
      this.cause = cause
    }
  }
}

export class StudentNotFoundError extends Error {
  readonly code = 'student_not_found' as const

  constructor() {
    super('Student not found')
    this.name = 'StudentNotFoundError'
  }
}

export class StudentNoteNotFoundError extends Error {
  readonly code = 'student_note_not_found' as const

  constructor() {
    super('Student note not found')
    this.name = 'StudentNoteNotFoundError'
  }
}

export class StudentReminderNotFoundError extends Error {
  readonly code = 'student_reminder_not_found' as const

  constructor() {
    super('Student reminder not found')
    this.name = 'StudentReminderNotFoundError'
  }
}

export class StudentValidationError extends Error {
  readonly code = 'student_validation_failed' as const

  constructor(message = 'Student validation failed') {
    super(message)
    this.name = 'StudentValidationError'
  }
}

export class StudentUserLinkError extends Error {
  readonly code = 'student_user_link_invalid' as const

  constructor() {
    super('Student user link invalid')
    this.name = 'StudentUserLinkError'
  }
}