import type { ReactNode } from 'react'
import type { SafeUser } from '../../../../lib/auth/types'
import AdminSidebar from '../AdminSidebar/AdminSidebar'
import AdminTopbar from '../AdminTopbar/AdminTopbar'
import styles from './AdminShell.module.scss'

type AdminShellProps = {
  user: SafeUser
  children: ReactNode
}

export default function AdminShell({ user, children }: AdminShellProps) {
  return (
    <div className={styles.shell} dir="rtl">
      <AdminTopbar user={user} />

      <div className={styles.body}>
        <AdminSidebar />
        <main id="main-content" className={styles.workspace}>
          {children}
        </main>
      </div>
    </div>
  )
}