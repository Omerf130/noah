import type { SafeUser } from '../../../../lib/auth/types'
import { overviewSchedule } from '../../../../lib/admin-dashboard/schedule'
import AdminDailySchedule from '../AdminDailySchedule/AdminDailySchedule'
import AdminMetricsGrid from '../AdminMetricsGrid/AdminMetricsGrid'
import AdminQuickActions from '../AdminQuickActions/AdminQuickActions'
import AdminRevenueOverview from '../AdminRevenueOverview/AdminRevenueOverview'
import AdminWelcomeBanner from '../AdminWelcomeBanner/AdminWelcomeBanner'
import styles from './AdminOverview.module.scss'

type AdminOverviewProps = {
  user: SafeUser
}

export default function AdminOverview({ user }: AdminOverviewProps) {
  return (
    <div className={styles.overview}>
      <AdminWelcomeBanner fullName={user.fullName} />
      <AdminMetricsGrid />
      <div className={styles.middleRow}>
        <div className={styles.scheduleSlot}>
          <AdminDailySchedule schedule={overviewSchedule} />
        </div>
        <div className={styles.revenueSlot}>
          <AdminRevenueOverview />
        </div>
      </div>
      <AdminQuickActions />
    </div>
  )
}