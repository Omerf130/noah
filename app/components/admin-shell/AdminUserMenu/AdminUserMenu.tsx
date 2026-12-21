'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { getRoleLabel } from '../../../../lib/app-shell/navigation'
import { getAdminInitials } from '../../../../lib/admin-shell/user-display'
import type { SafeUser } from '../../../../lib/auth/types'
import { logoutAction } from '../../../../lib/auth/actions/logout'
import styles from './AdminUserMenu.module.scss'

type AdminUserMenuProps = {
  user: SafeUser
}

export default function AdminUserMenu({ user }: AdminUserMenuProps) {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const initials = getAdminInitials(user.fullName)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setIsOpen((value) => !value)}
      >
        <span className={styles.avatar} aria-hidden="true">
          {initials}
        </span>
        <span className={styles.triggerText}>
          <span className={styles.name}>{user.fullName}</span>
          <span className={styles.role}>{getRoleLabel(user.role)}</span>
        </span>
        <span className={styles.chevron} aria-hidden="true">
          ▾
        </span>
      </button>

      {isOpen ? (
        <div id={menuId} className={styles.menu} role="menu">
          <div className={styles.menuMeta}>
            <span className={styles.menuName}>{user.fullName}</span>
            <span className={styles.menuEmail}>{user.email}</span>
          </div>

          <Link href="/dashboard" className={styles.menuItem} role="menuitem" onClick={() => setIsOpen(false)}>
            לאזור האישי
          </Link>
          <Link href="/" className={styles.menuItem} role="menuitem" onClick={() => setIsOpen(false)}>
            לאתר הציבורי
          </Link>

          <form action={logoutAction} className={styles.logoutForm}>
            <button type="submit" className={styles.menuItemButton} role="menuitem">
              התנתקות
            </button>
          </form>
        </div>
      ) : null}
    </div>
  )
}