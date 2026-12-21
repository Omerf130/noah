'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  adminShellNavGroups,
  flattenAdminNavItems,
  getAdminActiveNavItemId,
} from '../../../../lib/admin-shell/navigation'
import AdminNavItem from '../AdminNavItem/AdminNavItem'
import styles from './AdminSidebar.module.scss'

type AdminSidebarProps = {
  onNavigate?: () => void
  className?: string
  variant?: 'desktop' | 'drawer'
}

export default function AdminSidebar({
  onNavigate,
  className = '',
  variant = 'desktop',
}: AdminSidebarProps) {
  const pathname = usePathname()
  const flatItems = flattenAdminNavItems()
  const activeItemId = getAdminActiveNavItemId(pathname, flatItems)

  return (
    <aside
      className={[
        styles.sidebar,
        variant === 'drawer' ? styles.drawerVariant : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="ניווט אזור ניהול"
    >
      <div className={styles.brand}>
        <Link href="/admin" className={styles.brandLink} onClick={onNavigate}>
          <Image
            src="/pics/logo.jpeg"
            alt="נוח"
            width={56}
            height={56}
            className={styles.logo}
          />
        </Link>
        <p className={styles.brandSubtitle}>NOAH — Studio Workspace</p>
      </div>

      <div className={styles.navScroll}>
        {adminShellNavGroups.map((group, groupIndex) => (
          <div key={group.id} className={styles.group}>
            {group.label ? <p className={styles.groupLabel}>{group.label}</p> : null}
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.id}>
                  <AdminNavItem
                    item={item}
                    isActive={activeItemId === item.id}
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ul>
            {groupIndex < adminShellNavGroups.length - 1 ? (
              <div className={styles.groupSeparator} aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
    </aside>
  )
}