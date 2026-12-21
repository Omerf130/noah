import Link from 'next/link'
import type { AdminStudentListItemDto } from '../../../../lib/students/mappers/to-admin-student-list-dto'
import { formatManagedStudentJoinedDate } from '../../../../lib/students/formatters/display'
import StudentStatusControl from './StudentStatusControl/StudentStatusControl'
import styles from './StudentManagement.module.scss'

type StudentTableProps = {
  items: AdminStudentListItemDto[]
}

export default function StudentTable({ items }: StudentTableProps) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">סטודנט</th>
            <th scope="col">מוסד לימודים</th>
            <th scope="col">שירותים</th>
            <th scope="col">סטטוס</th>
            <th scope="col">תאריך הצטרפות</th>
            <th scope="col">
              <span className={styles['sr-only']}>פעולות</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((student) => (
            <tr key={student.id}>
              <td>
                <Link href={`/admin/students/${student.id}`} className={styles.rowLink}>
                  <div className={styles.studentCell}>
                    <span className={styles.avatar} aria-hidden="true">
                      {student.initials}
                    </span>
                    <span>
                      <span className={styles.studentName}>{student.fullName}</span>
                      {student.academicSubtitle ? (
                        <span className={styles.studentMeta}>{student.academicSubtitle}</span>
                      ) : null}
                    </span>
                  </div>
                </Link>
              </td>
              <td>{student.educationalInstitution ?? '—'}</td>
              <td>
                <div className={styles.badgeRow}>
                  {student.privateLessons ? <span className={styles.badge}>שיעורים פרטיים</span> : null}
                  {student.personalMentoring ? (
                    <span className={[styles.badge, styles.badgeMentoring].join(' ')}>ליווי אישי</span>
                  ) : null}
                  {!student.privateLessons && !student.personalMentoring ? (
                    <span className={styles.studentMeta}>—</span>
                  ) : null}
                </div>
              </td>
              <td>
                <StudentStatusControl
                  studentId={student.id}
                  status={student.status}
                  className={styles.statusCell}
                />
              </td>
              <td>{formatManagedStudentJoinedDate(student.joinedAt)}</td>
              <td>
                <Link
                  href={`/admin/students/${student.id}`}
                  className={styles.rowActionLink}
                  aria-label={`פרופיל של ${student.fullName}`}
                >
                  ←
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}