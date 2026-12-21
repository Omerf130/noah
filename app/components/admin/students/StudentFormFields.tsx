import { MANAGED_STUDENT_STATUSES } from '../../../../lib/students/constants'
import { getManagedStudentStatusLabel } from '../../../../lib/students/formatters/display'
import type { AdminStudentFormValues } from '../../../../lib/students/validators/admin-student-form'
import { formatJoinedAtInputValue } from '../../../../lib/students/validators/admin-student-form'
import AdminDashboardIcon from '../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import formStyles from './StudentForm.module.scss'

type StudentFormFieldsProps = {
  mode?: 'create' | 'edit'
  values?: Partial<AdminStudentFormValues>
  getFieldError?: (field: string) => string | undefined
  isPending?: boolean
  defaultJoinedAt?: string
}

export default function StudentFormFields({
  mode = 'create',
  values,
  getFieldError,
  isPending = false,
  defaultJoinedAt = formatJoinedAtInputValue(new Date()),
}: StudentFormFieldsProps) {
  const resolvedStatus = values?.status ?? 'active'
  return (
    <div className={formStyles.sections}>
      <section className={formStyles.section}>
        <h3 className={formStyles.sectionTitle}>פרטים אישיים</h3>
        <div className={formStyles.grid}>
          <div className={formStyles.field}>
            <label htmlFor="student-firstName">שם פרטי</label>
            <input
              id="student-firstName"
              name="firstName"
              defaultValue={values?.firstName ?? ''}
              className={formStyles.input}
              required
              disabled={isPending}
            />
            {getFieldError?.('firstName') ? (
              <p className={formStyles.error}>{getFieldError('firstName')}</p>
            ) : null}
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-lastName">שם משפחה</label>
            <input
              id="student-lastName"
              name="lastName"
              defaultValue={values?.lastName ?? ''}
              className={formStyles.input}
              required
              disabled={isPending}
            />
            {getFieldError?.('lastName') ? (
              <p className={formStyles.error}>{getFieldError('lastName')}</p>
            ) : null}
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-phone">טלפון</label>
            <input
              id="student-phone"
              name="phone"
              type="tel"
              defaultValue={values?.phone ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-email">אימייל</label>
            <input
              id="student-email"
              name="email"
              type="email"
              autoComplete="off"
              defaultValue={values?.email ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
            {getFieldError?.('email') ? <p className={formStyles.error}>{getFieldError('email')}</p> : null}
          </div>
        </div>
      </section>

      <section className={formStyles.section}>
        <h3 className={formStyles.sectionTitle}>פרטים אקדמיים</h3>
        <div className={formStyles.grid}>
          <div className={formStyles.field}>
            <label htmlFor="student-institution">מוסד לימודים</label>
            <input
              id="student-institution"
              name="educationalInstitution"
              defaultValue={values?.educationalInstitution ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-degree">תואר / מסלול</label>
            <input
              id="student-degree"
              name="degreeProgram"
              defaultValue={values?.degreeProgram ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-year">שנה אקדמית</label>
            <input
              id="student-year"
              name="academicYear"
              defaultValue={values?.academicYear ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
          </div>
          <div className={formStyles.field}>
            <label htmlFor="student-semester">סמסטר נוכחי</label>
            <input
              id="student-semester"
              name="currentSemester"
              defaultValue={values?.currentSemester ?? ''}
              className={formStyles.input}
              disabled={isPending}
            />
          </div>
        </div>
      </section>

      <section className={formStyles.section}>
        <h3 className={formStyles.sectionTitle}>מידע עסקי</h3>
        <div className={formStyles.serviceCards}>
          <label className={formStyles.serviceCard}>
            <input
              type="checkbox"
              name="privateLessons"
              className={formStyles.serviceInput}
              defaultChecked={values?.privateLessons ?? false}
              disabled={isPending}
            />
            <span className={formStyles.serviceIcon}>
              <AdminDashboardIcon name="graduationCap" size={18} />
            </span>
            <span className={formStyles.serviceLabel}>שיעורים פרטיים</span>
            <span className={formStyles.serviceCheck} aria-hidden="true">
              ✓
            </span>
          </label>
          <label className={formStyles.serviceCard}>
            <input
              type="checkbox"
              name="personalMentoring"
              className={formStyles.serviceInput}
              defaultChecked={values?.personalMentoring ?? false}
              disabled={isPending}
            />
            <span className={formStyles.serviceIcon}>
              <AdminDashboardIcon name="heart" size={18} />
            </span>
            <span className={formStyles.serviceLabel}>ליווי אישי</span>
            <span className={formStyles.serviceCheck} aria-hidden="true">
              ✓
            </span>
          </label>
        </div>
        <div className={formStyles.grid}>
          {mode === 'create' ? (
            <div className={formStyles.field}>
              <label htmlFor="student-status">סטטוס התחלתי</label>
              <select
                id="student-status"
                name="status"
                defaultValue={resolvedStatus}
                className={formStyles.input}
                disabled={isPending}
              >
                {MANAGED_STUDENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {getManagedStudentStatusLabel(status)}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <input type="hidden" name="status" value={resolvedStatus} />
          )}
          <div className={formStyles.field}>
            <label htmlFor="student-joinedAt">תאריך הצטרפות</label>
            <input
              id="student-joinedAt"
              name="joinedAt"
              type="date"
              defaultValue={values?.joinedAt || defaultJoinedAt}
              className={formStyles.input}
              required
              disabled={isPending}
            />
            {getFieldError?.('joinedAt') ? (
              <p className={formStyles.error}>{getFieldError('joinedAt')}</p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}