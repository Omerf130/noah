import type { AdminStudentDetailDto } from '../../../../../lib/students/mappers/to-admin-student-detail-dto'
import AdminButton from '../../AdminButton/AdminButton'
import EditStudentModal from './EditStudentModal'
import StudentStatusControl from '../StudentStatusControl/StudentStatusControl'
import styles from './StudentProfile.module.scss'

type StudentProfileHeaderProps = {
  student: AdminStudentDetailDto
}

export default function StudentProfileHeader({ student }: StudentProfileHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerMain}>
        <span className={styles.avatar} aria-hidden="true">
          {student.initials}
        </span>
        <div className={styles.titleBlock}>
          <h1 className={styles.name}>{student.fullName}</h1>
          {student.academicSummary ? <p className={styles.summary}>{student.academicSummary}</p> : null}
          <div className={styles.headerMeta}>
            <StudentStatusControl studentId={student.id} status={student.status} />
            {student.privateLessons ? (
              <span className={[styles.servicePill, styles.serviceLessons].join(' ')}>שיעורים פרטיים</span>
            ) : null}
            {student.personalMentoring ? (
              <span className={[styles.servicePill, styles.serviceMentoring].join(' ')}>ליווי אישי</span>
            ) : null}
          </div>
        </div>
      </div>
      <div className={styles.headerActions}>
        <AdminButton href="/admin/students" variant="outline">
          חזרה לניהול סטודנטים
        </AdminButton>
        <EditStudentModal student={student} />
      </div>
    </header>
  )
}