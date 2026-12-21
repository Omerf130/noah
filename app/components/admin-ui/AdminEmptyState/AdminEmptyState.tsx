import type { ReactNode } from 'react'
import styles from './AdminEmptyState.module.scss'

type AdminEmptyStateProps = {
  children: ReactNode
}

export default function AdminEmptyState({ children }: AdminEmptyStateProps) {
  return <div className={styles.empty}>{children}</div>
}