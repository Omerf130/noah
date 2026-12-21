import type { ReactNode } from 'react'
import styles from './AdminBadge.module.scss'

type AdminBadgeProps = {
  children: ReactNode
  variant?: 'default' | 'gold'
}

export default function AdminBadge({ children, variant = 'default' }: AdminBadgeProps) {
  return (
    <span className={[styles.badge, variant === 'gold' ? styles.gold : ''].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}