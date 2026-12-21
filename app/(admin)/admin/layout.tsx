import { requireAdmin } from '../../../lib/auth/current-user'
import AdminShell from '../../components/admin-shell/AdminShell/AdminShell'

export const runtime = 'nodejs'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireAdmin({ returnTo: '/admin' })

  return <AdminShell user={user}>{children}</AdminShell>
}