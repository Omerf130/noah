import type { AdminStudentDetailDto } from '../../../../../lib/students/mappers/to-admin-student-detail-dto'
import type { AdminStudentNoteDto } from '../../../../../lib/students/mappers/to-admin-student-note-dto'
import type { AdminStudentReminderDto } from '../../../../../lib/students/mappers/to-admin-student-reminder-dto'
import {
  formatManagedStudentAcademicYear,
  formatManagedStudentJoinedDate,
  formatManagedStudentSemester,
  getManagedStudentStatusLabel,
} from '../../../../../lib/students/formatters/display'
import AdminButton from '../../AdminButton/AdminButton'
import AdminDashboardIcon from '../../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import StudentNotesPanel from './StudentNotesPanel'
import StudentRemindersPanel from './StudentRemindersPanel'
import styles from './StudentProfile.module.scss'

type StudentProfileOverviewProps = {
  student: AdminStudentDetailDto
  notes: AdminStudentNoteDto[]
  reminders: AdminStudentReminderDto[]
}

export default function StudentProfileOverview({
  student,
  notes,
  reminders,
}: StudentProfileOverviewProps) {
  const academicYear = formatManagedStudentAcademicYear(student.academicYear)
  const semester = formatManagedStudentSemester(student.currentSemester)

  return (
    <div className={styles.overview}>
      <div className={styles.detailsRow}>
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>
            <AdminDashboardIcon name="users" size={16} />
            פרטים אישיים
          </h2>
          <dl className={styles.detailList}>
            <div className={styles.detailItem}>
              <dt>שם מלא</dt>
              <dd dir="auto">{student.fullName}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>טלפון</dt>
              <dd dir="ltr">{student.phone ?? '—'}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>אימייל</dt>
              <dd dir="ltr">{student.email ?? '—'}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>תאריך הצטרפות</dt>
              <dd>{formatManagedStudentJoinedDate(student.joinedAt)}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>סטטוס נוכחי</dt>
              <dd>{getManagedStudentStatusLabel(student.status)}</dd>
            </div>
          </dl>
          {student.phone || student.email ? (
            <div className={styles.contactLinks}>
              {student.phone ? (
                <AdminButton href={`tel:${student.phone}`} variant="outline">
                  התקשרות
                </AdminButton>
              ) : null}
              {student.email ? (
                <AdminButton href={`mailto:${student.email}`} variant="outline">
                  אימייל
                </AdminButton>
              ) : null}
            </div>
          ) : null}
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>
            <AdminDashboardIcon name="graduationCap" size={16} />
            פרטים אקדמיים ושירותים
          </h2>
          <dl className={styles.detailList}>
            <div className={styles.detailItem}>
              <dt>מוסד לימודים</dt>
              <dd>{student.educationalInstitution ?? '—'}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>תואר / מסלול</dt>
              <dd>{student.degreeProgram ?? '—'}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>שנה אקדמית</dt>
              <dd>{academicYear ?? '—'}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt>סמסטר</dt>
              <dd>{semester ?? '—'}</dd>
            </div>
          </dl>
          <div className={styles.servicesBlock}>
            <p className={styles.servicesLabel}>שירותים פעילים</p>
            <div className={styles.serviceRow}>
              {student.privateLessons ? (
                <span className={[styles.servicePill, styles.serviceLessons].join(' ')}>שיעורים פרטיים</span>
              ) : null}
              {student.personalMentoring ? (
                <span className={[styles.servicePill, styles.serviceMentoring].join(' ')}>ליווי אישי</span>
              ) : null}
              {!student.privateLessons && !student.personalMentoring ? (
                <span className={styles.serviceEmpty}>לא שויכו שירותים.</span>
              ) : null}
            </div>
          </div>
        </section>
      </div>

      <div className={styles.workshopRow}>
        <section className={styles.workshopCard}>
          <StudentNotesPanel studentId={student.id} initialNotes={notes} />
        </section>
        <section className={styles.workshopCard}>
          <StudentRemindersPanel studentId={student.id} initialReminders={reminders} />
        </section>
      </div>
    </div>
  )
}