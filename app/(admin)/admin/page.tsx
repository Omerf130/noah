import AdminOverview from '../../components/admin-overview/AdminOverview/AdminOverview'
import { loadOverviewMetricsForAdmin } from '../../../lib/admin-dashboard/load-overview-metrics'
import { requireAdmin } from '../../../lib/auth/current-user'
import { listDashboardOpenStudentReminders } from '../../../lib/students/queries/admin-dashboard-open-reminders-query'
import { buildPageMetadata } from '../../../lib/seo'

export const runtime = 'nodejs'

export const metadata = buildPageMetadata({
  title: 'ניהול',
  description: 'אזור הניהול של נוח.',
  path: '/admin',
  noIndex: true,
})

export default async function AdminPage() {
  const user = await requireAdmin({ returnTo: '/admin' })

  const { metrics } = await loadOverviewMetricsForAdmin()
  const reminders = await listDashboardOpenStudentReminders()

  return <AdminOverview user={user} metrics={metrics} reminders={reminders} />
}