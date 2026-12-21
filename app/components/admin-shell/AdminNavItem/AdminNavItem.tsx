'use client'

import Link from 'next/link'
import type { AdminNavItem as AdminNavItemType } from '../../../../lib/admin-shell/navigation'
import AdminIcon from '../AdminIcon/AdminIcon'
import styles from './AdminNavItem.module.scss'

type AdminNavItemProps = {
  item: AdminNavItemType
  isActive: boolean
  onNavigate?: () => void
}

export default function AdminNavItem({ item, isActive, onNavigate }: AdminNavItemProps) {
  const className = [
    styles.item,
    isActive ? styles.active : '',
    item.disabled ? styles.disabled : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <AdminIcon name={item.icon} size={18} className={styles.icon} />
      <span className={styles.label}>{item.label}</span>
    </>
  )

  if (item.disabled || !item.href) {
    return (
      <span className={className} aria-disabled="true" title="בקרוב">
        {content}
      </span>
    )
  }

  return (
    <Link
      href={item.href}
      className={className}
      aria-current={isActive ? 'page' : undefined}
      onClick={onNavigate}
    >
      {content}
    </Link>
  )
}