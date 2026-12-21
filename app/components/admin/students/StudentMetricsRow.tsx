import type { AdminStudentMetricsDto } from '../../../../lib/students/queries/admin-student-metrics-query'
import AdminDashboardIcon from '../../admin-overview/AdminDashboardIcon/AdminDashboardIcon'
import styles from './StudentManagement.module.scss'

type StudentMetricsRowProps = {
  metrics: AdminStudentMetricsDto
}

const METRIC_ITEMS = [
  {
    id: 'total',
    label: 'סה״כ סטודנטים',
    key: 'totalStudents' as const,
    icon: 'users' as const,
    tone: styles.metricIconPurple,
  },
  {
    id: 'active',
    label: 'סטודנטים פעילים',
    key: 'activeStudents' as const,
    icon: 'users' as const,
    tone: styles.metricIconGreen,
  },
  {
    id: 'lessons',
    label: 'בשיעורים פרטיים',
    key: 'privateLessonsStudents' as const,
    icon: 'graduationCap' as const,
    tone: styles.metricIconGold,
  },
  {
    id: 'mentoring',
    label: 'בליווי אישי',
    key: 'personalMentoringStudents' as const,
    icon: 'heart' as const,
    tone: styles.metricIconMentoring,
  },
]

export default function StudentMetricsRow({ metrics }: StudentMetricsRowProps) {
  return (
    <section className={styles.metrics} aria-label="מדדי סטודנטים">
      {METRIC_ITEMS.map((item) => (
        <article key={item.id} className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>{item.label}</span>
            <span className={[styles.metricIcon, item.tone].join(' ')}>
              <AdminDashboardIcon name={item.icon} size={18} />
            </span>
          </div>
          <p className={styles.metricValue}>{metrics[item.key]}</p>
        </article>
      ))}
    </section>
  )
}