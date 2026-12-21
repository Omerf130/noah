import styles from '../../../../components/admin/students/profile/StudentProfile.module.scss'

export default function AdminStudentProfileLoading() {
  return (
    <div className={styles.page} aria-live="polite" aria-busy="true">
      <p className={styles.summary}>טוען פרופיל סטודנט...</p>
    </div>
  )
}