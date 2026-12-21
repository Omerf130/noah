import AdminDashboardIcon from '../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import CreateStudentModal from './CreateStudentModal'
import styles from './StudentManagement.module.scss'

export default function StudentPageHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerDecor} aria-hidden="true" />
      <div className={styles.headerMain}>
        <span className={styles.headerIcon}>
          <AdminDashboardIcon name="users" size={20} />
        </span>
        <div className={styles.headerCopy}>
          <h1 className={styles.title}>ניהול סטודנטים</h1>
          <p className={styles.subtitle}>כל הסטודנטים שלך, במקום אחד.</p>
        </div>
      </div>
      <CreateStudentModal />
    </header>
  )
}