import type { SchedulePresentation } from '../../../../lib/admin-dashboard/schedule'
import AdminDashboardIcon from '../AdminDashboardIcon/AdminDashboardIcon'
import styles from './AdminDailySchedule.module.scss'

type AdminDailyScheduleProps = {
  schedule: SchedulePresentation
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('he-IL', {
    timeZone: 'Asia/Jerusalem',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

function typeLabel(type: 'private-lesson' | 'personal-guidance'): string {
  return type === 'private-lesson' ? 'שיעור פרטי' : 'ליווי אישי'
}

export default function AdminDailySchedule({ schedule }: AdminDailyScheduleProps) {
  return (
    <section className={styles.card} aria-labelledby="admin-daily-schedule-title">
      <header className={styles.header}>
        <h2 id="admin-daily-schedule-title" className={styles.title}>
          מה מחכה לך היום?
        </h2>
        <span className={styles.titleIcon}>
          <AdminDashboardIcon name="calendar" size={18} />
        </span>
      </header>

      <div className={styles.body}>
        {schedule.status === 'unavailable' ? (
          <p className={styles.unavailable}>היומן טרם חובר</p>
        ) : (
          <ul className={styles.list}>
            {schedule.items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.time}>{formatTime(item.startsAt)}</span>
                <div className={styles.itemMain}>
                  <span className={styles.student}>{item.studentName}</span>
                  <span className={styles.type}>{typeLabel(item.type)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}