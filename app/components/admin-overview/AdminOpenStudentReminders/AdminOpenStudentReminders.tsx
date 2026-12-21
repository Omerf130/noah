import Link from 'next/link'
import type { AdminDashboardOpenRemindersResult } from '../../../../lib/students/queries/admin-dashboard-open-reminders-query'
import { formatManagedStudentJoinedDate } from '../../../../lib/students/formatters/display'
import AdminDashboardIcon from '../AdminDashboardIcon/AdminDashboardIcon'
import styles from './AdminOpenStudentReminders.module.scss'

type AdminOpenStudentRemindersProps = {
  reminders: AdminDashboardOpenRemindersResult
}

function getTimingLabel(timing: 'overdue' | 'today' | 'upcoming'): string {
  switch (timing) {
    case 'overdue':
      return 'באיחור'
    case 'today':
      return 'היום'
    case 'upcoming':
      return 'קרובה'
    default:
      return ''
  }
}

export default function AdminOpenStudentReminders({ reminders }: AdminOpenStudentRemindersProps) {
  return (
    <section className={styles.section} aria-labelledby="admin-open-reminders-title">
      <header className={styles.header}>
        <span className={styles.bell} aria-hidden="true">
          <AdminDashboardIcon name="bell" size={16} />
        </span>
        <h2 id="admin-open-reminders-title" className={styles.title}>
          תזכורות פתוחות
        </h2>
        <Link href="/admin/students" className={styles.manageLink}>
          ניהול סטודנטים
        </Link>
      </header>

      {reminders.status === 'error' ? (
        <p className={styles.unavailable} role="status">
          לא ניתן לטעון תזכורות כרגע.
        </p>
      ) : reminders.items.length === 0 ? (
        <p className={styles.empty} role="status">
          אין תזכורות פתוחות כרגע
        </p>
      ) : (
        <ul className={styles.list}>
          {reminders.items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/admin/students/${item.studentId}`}
                className={[styles.item, styles[`timing_${item.timing}`]].join(' ')}
              >
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemMeta}>
                  <span>{item.studentName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatManagedStudentJoinedDate(item.dueDate)}</span>
                  <span className={styles.timingBadge}>{getTimingLabel(item.timing)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}