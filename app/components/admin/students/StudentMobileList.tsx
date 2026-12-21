import Link from 'next/link'
import type { AdminStudentListItemDto } from '../../../../lib/students/mappers/to-admin-student-list-dto'
import { formatManagedStudentJoinedDate } from '../../../../lib/students/formatters/display'
import StudentStatusControl from './StudentStatusControl/StudentStatusControl'
import styles from './StudentManagement.module.scss'

type StudentMobileListProps = {
  items: AdminStudentListItemDto[]
}

export default function StudentMobileList({ items }: StudentMobileListProps) {
  return (
    <div className={styles.mobileList}>
      {items.map((student) => (
        <article key={student.id} className={styles.mobileCard}>
          <div className={styles.mobileCardHeader}>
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
            <StudentStatusControl
              studentId={student.id}
              status={student.status}
              className={styles.mobileStatus}
            />
          </div>
          <Link href={`/admin/students/${student.id}`} className={styles.mobileCardLink}>
            <div className={styles.badgeRow}>
              {student.privateLessons ? <span className={styles.badge}>שיעורים פרטיים</span> : null}
              {student.personalMentoring ? (
                <span className={[styles.badge, styles.badgeMentoring].join(' ')}>ליווי אישי</span>
              ) : null}
            </div>
            <p className={styles.mobileMeta}>
              {student.educationalInstitution ? `מוסד: ${student.educationalInstitution}` : 'מוסד: —'}
              <br />
              הצטרפות: {formatManagedStudentJoinedDate(student.joinedAt)}
            </p>
          </Link>
        </article>
      ))}
    </div>
  )
}