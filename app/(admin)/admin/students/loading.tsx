import styles from '../../../components/admin/students/StudentManagement.module.scss'

export default function AdminStudentsLoading() {
  return (
    <div className={styles.page} aria-live="polite" aria-busy="true">
      <p className={styles.summary}>טוען את ניהול הסטודנטים...</p>
    </div>
  )
}