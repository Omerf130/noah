import type { SafeUser } from '../../../../lib/auth/types'
import AdminMobileNav from '../AdminMobileNav/AdminMobileNav'
import AdminUserMenu from '../AdminUserMenu/AdminUserMenu'
import styles from './AdminTopbar.module.scss'

type AdminTopbarProps = {
  user: SafeUser
}

export default function AdminTopbar({ user }: AdminTopbarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.start}>
        <AdminMobileNav />
      </div>

      <div className={styles.end}>
        <AdminUserMenu user={user} />
      </div>
    </header>
  )
}