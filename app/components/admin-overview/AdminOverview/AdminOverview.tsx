import type { SafeUser } from '../../../../lib/auth/types'
import type { OverviewMetricDefinition } from '../../../../lib/admin-dashboard/metrics'
import { overviewSchedule } from '../../../../lib/admin-dashboard/schedule'
import type { AdminDashboardOpenRemindersResult } from '../../../../lib/students/queries/admin-dashboard-open-reminders-query'
import AdminDailySchedule from '../AdminDailySchedule/AdminDailySchedule'
import AdminMetricsGrid from '../AdminMetricsGrid/AdminMetricsGrid'
import AdminOpenStudentReminders from '../AdminOpenStudentReminders/AdminOpenStudentReminders'
import AdminQuickActions from '../AdminQuickActions/AdminQuickActions'
import AdminRevenueOverview from '../AdminRevenueOverview/AdminRevenueOverview'
import AdminWelcomeBanner from '../AdminWelcomeBanner/AdminWelcomeBanner'
import styles from './AdminOverview.module.scss'

type AdminOverviewProps = {
  user: SafeUser
  metrics: OverviewMetricDefinition[]
  reminders: AdminDashboardOpenRemindersResult
}

export default function AdminOverview({ user, metrics, reminders }: AdminOverviewProps) {
  return (
    <div className={styles.overview}>
      <AdminWelcomeBanner fullName={user.fullName} />
      <AdminMetricsGrid metrics={metrics} />
      <div className={styles.middleRow}>
        <div className={styles.scheduleSlot}>
          <AdminDailySchedule schedule={overviewSchedule} />
        </div>
        <div className={styles.revenueSlot}>
          <AdminRevenueOverview />
        </div>
      </div>
      <AdminOpenStudentReminders reminders={reminders} />
      <AdminQuickActions />
    </div>
  )
}