import AdminOverview from '../../components/admin-overview/AdminOverview/AdminOverview'
import { requireAdmin } from '../../../lib/auth/current-user'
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

  return <AdminOverview user={user} />
}